import { GoogleGenAI } from "@google/genai";
import type { ChatTurn } from "@/lib/melinda-chat-guard";
import { buildLocalTopicFallback, type ChatLink } from "@/lib/melinda-chat-topics";
import {
  buildMelindaSystemInstruction,
  resolveVerifiedRoute,
  retrieveScopedUnitKnowledge,
} from "@/lib/melinda-knowledge";
import {
  type MelindaOsMcpContext,
  retrieveMelindaOsMcpContext,
} from "@/lib/melinda-mcp-client";

export const DEFAULT_GEMINI_MODEL = "gemini-3.5-flash-lite";

export const ALLOWED_GEMINI_MODELS: ReadonlySet<string> = new Set([
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-4-hydrogen",
]);

export interface GeminiInteractionStep {
  type: "user_input" | "model_output";
  content: Array<{ type: "text"; text: string }>;
}

export interface GeminiInteractionCreateParams {
  model: string;
  store: boolean;
  system_instruction: string;
  input: GeminiInteractionStep[];
  generation_config: {
    max_output_tokens: number;
    thinking_level: "minimal" | "low" | "medium" | "high";
  };
  response_format: {
    type: "text";
    mime_type: "application/json";
    schema: {
      type: "object";
      properties: Record<string, { type: "string" | "boolean" }>;
      required: string[];
    };
  };
}

export interface GeminiInteractionCreateOptions {
  timeout_ms?: number;
}

export interface GeminiInteractionResult {
  output_text?: string | undefined;
}

export type CreateInteractionFn = (
  params: GeminiInteractionCreateParams,
  options?: GeminiInteractionCreateOptions,
) => Promise<GeminiInteractionResult>;

export interface MelindaChatResponse {
  answer: string;
  mode: "gemini" | "fallback" | "emergency" | "privacy-guard";
  isEmergency: boolean;
  link?: ChatLink;
  emergencyTelHref?: string;
  showWhatsAppCta: boolean;
  mcpGrounded?: boolean;
}

export interface ParsedGeminiPayload {
  answer: string;
  suggestedPath: string;
  suggestedLabel: string;
  showWhatsAppCta: boolean;
}

export function resolveGeminiModel(rawModel?: string): string {
  const candidate = rawModel?.trim();
  if (!candidate) return DEFAULT_GEMINI_MODEL;
  if (ALLOWED_GEMINI_MODELS.has(candidate)) return candidate;
  console.warn(
    `[melinda-chat] unsupported or deprecated GEMINI_MODEL "${candidate}"; falling back to ${DEFAULT_GEMINI_MODEL}`,
  );
  return DEFAULT_GEMINI_MODEL;
}

function cleanAnswerText(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\r\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, 1200);
}

export function parseModelJsonPayload(rawText: string): ParsedGeminiPayload | null {
  const stripped = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  if (!stripped) return null;

  try {
    const parsed = JSON.parse(stripped) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object") return null;
    if (typeof parsed.answer !== "string") return null;

    const cleanAnswer = cleanAnswerText(parsed.answer);
    if (!cleanAnswer) return null;

    return {
      answer: cleanAnswer,
      suggestedPath: typeof parsed.suggestedPath === "string" ? parsed.suggestedPath.trim() : "",
      suggestedLabel: typeof parsed.suggestedLabel === "string" ? parsed.suggestedLabel.trim() : "",
      showWhatsAppCta: Boolean(parsed.showWhatsAppCta),
    };
  } catch {
    if (stripped.startsWith("{") || stripped.startsWith("[")) {
      return null;
    }
    const cleanAnswer = cleanAnswerText(stripped);
    if (!cleanAnswer) return null;
    return {
      answer: cleanAnswer,
      suggestedPath: "",
      suggestedLabel: "",
      showWhatsAppCta: false,
    };
  }
}

function buildInteractionSteps(history: readonly ChatTurn[], message: string): GeminiInteractionStep[] {
  const steps: GeminiInteractionStep[] = history.map((turn) => ({
    type: turn.role === "assistant" ? "model_output" : "user_input",
    content: [{ type: "text", text: turn.text }],
  }));
  steps.push({
    type: "user_input",
    content: [{ type: "text", text: message }],
  });
  return steps;
}

const PRICING_OR_AVAILABILITY_PATTERN =
  /\b(tarif|biaya|harga|estimasi|ketersediaan|kosong|tersedia|slot|kuota)\b/i;

export async function generateMelindaReply(
  input: { message: string; history: readonly ChatTurn[] },
  deps?: {
    apiKey?: string;
    model?: string;
    createInteraction?: CreateInteractionFn;
    retrieveMcpContext?: (
      message: string,
      recentUserTurns: readonly string[],
    ) => Promise<MelindaOsMcpContext | null>;
  },
): Promise<MelindaChatResponse> {
  const apiKey = (deps?.apiKey ?? process.env.GEMINI_API_KEY ?? "").trim();
  const hasCustomCreate = typeof deps?.createInteraction === "function";

  if (!apiKey && !hasCustomCreate) {
    const fallback = buildLocalTopicFallback(input.message);
    return {
      answer: fallback.answer,
      mode: "fallback",
      isEmergency: false,
      link: fallback.link,
      showWhatsAppCta: fallback.showWhatsAppCta,
    };
  }

  const model = resolveGeminiModel(deps?.model ?? process.env.GEMINI_MODEL);
  const recentUserTurns = input.history
    .filter((turn) => turn.role === "user")
    .map((turn) => turn.text);
  const scopedContext = retrieveScopedUnitKnowledge(input.message, recentUserTurns);
  const mcpLookup = deps?.retrieveMcpContext ?? retrieveMelindaOsMcpContext;
  const mcpResult = await mcpLookup(input.message, recentUserTurns).catch(() => null);
  const systemInstruction = buildMelindaSystemInstruction(
    scopedContext,
    mcpResult?.contextText ?? "",
  );
  const steps = buildInteractionSteps(input.history, input.message);

  try {
    const createInteraction: CreateInteractionFn =
      deps?.createInteraction ??
      ((params, options) => {
        const client = new GoogleGenAI({ apiKey });
        return client.interactions.create(params, options);
      });

    const interaction = await createInteraction(
      {
        model,
        store: false,
        system_instruction: systemInstruction,
        input: steps,
        generation_config: {
          max_output_tokens: 450,
          thinking_level: "minimal",
        },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: {
            type: "object",
            properties: {
              answer: { type: "string" },
              suggestedPath: { type: "string" },
              suggestedLabel: { type: "string" },
              showWhatsAppCta: { type: "boolean" },
            },
            required: ["answer", "showWhatsAppCta"],
          },
        },
      },
      { timeout_ms: 12_000 },
    );

    const parsed = parseModelJsonPayload(interaction.output_text ?? "");
    if (!parsed) {
      throw new Error("Empty or unparseable model output");
    }

    const verifiedLink = resolveVerifiedRoute(parsed.suggestedPath, parsed.suggestedLabel);
    const needsWaCta =
      parsed.showWhatsAppCta || PRICING_OR_AVAILABILITY_PATTERN.test(input.message);

    return {
      answer: parsed.answer,
      mode: "gemini",
      isEmergency: false,
      ...(verifiedLink ? { link: verifiedLink } : {}),
      showWhatsAppCta: needsWaCta,
      ...(mcpResult && mcpResult.chunkCount > 0 ? { mcpGrounded: true } : {}),
    };
  } catch (error) {
    const reason = error instanceof Error ? error.message : "unknown error";
    console.error(`[melinda-chat] gemini unavailable: ${reason}`);
    const fallback = buildLocalTopicFallback(input.message);
    return {
      answer: fallback.answer,
      mode: "fallback",
      isEmergency: false,
      link: fallback.link,
      showWhatsAppCta: fallback.showWhatsAppCta,
    };
  }
}
