import { type NextRequest, NextResponse } from "next/server";
import { generateMelindaReply } from "@/lib/melinda-chat-ai";
import {
  buildEmergencyReply,
  buildPiiGuardReply,
  checkRateLimit,
  detectEmergencyRedFlag,
  detectSensitivePii,
  sanitizeHistory,
} from "@/lib/melinda-chat-guard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function extractClientKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "local";
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const record = body as { message?: unknown; history?: unknown };
  if (typeof record.message !== "string") {
    return NextResponse.json(
      { error: "Pertanyaan harus berupa teks." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const message = record.message.trim();
  if (!message || message.length > 300) {
    return NextResponse.json(
      { error: "Mohon tulis pertanyaan antara 1 hingga 300 karakter." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  // Emergency triage must stay available regardless of IP rate limits or accidental PII,
  // because the canned IGD reply never forwards visitor text to upstream AI models.
  if (detectEmergencyRedFlag(message).isEmergency) {
    return NextResponse.json(buildEmergencyReply(), {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const rate = checkRateLimit(extractClientKey(request));
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error:
          "Terlalu banyak pertanyaan dalam waktu singkat. Mohon tunggu sebentar sebelum mengirim pesan lagi.",
      },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store",
          "Retry-After": String(rate.retryAfterSeconds),
        },
      },
    );
  }

  if (detectSensitivePii(message).hasPii) {
    return NextResponse.json(buildPiiGuardReply(), {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const history = sanitizeHistory(record.history);
  const reply = await generateMelindaReply({ message, history });

  return NextResponse.json(reply, {
    status: 200,
    headers: { "Cache-Control": "no-store" },
  });
}
