/**
 * Zero-dependency server-side HTTP JSON-RPC 2.0 MCP client for MelindaOS (`/api/mcp`).
 * Keeps melindasite 100% SAFRS-sovereign (zero shared code with MelindaOS) while pulling
 * live, approved public-safe RSIA Melinda operational knowledge for Melinda AI.
 */

import { HOSPITAL_INFO } from "@/data/hospitals";

export const DEFAULT_MELINDAOS_MCP_URL = `${HOSPITAL_INFO.staffPortalUrl}/api/mcp`;
const DEFAULT_TIMEOUT_MS = 3_200;
const CACHE_TTL_MS = 60_000;
const MAX_CACHE_ENTRIES = 80;
const MAX_CHUNKS = 3;
const MAX_CHUNK_CHARS = 850;
const MAX_TOTAL_CHARS = 2_600;

export interface MelindaOsMcpChunk {
  id: string;
  docId: string;
  path: string;
  title: string;
  headingPath: string[];
  score: number;
  text: string;
}

export interface MelindaOsMcpContext {
  contextText: string;
  sourceTitles: string[];
  chunkCount: number;
  fromCache: boolean;
}

export type McpFetchFn = (
  input: string,
  init: {
    method: "POST";
    headers: Record<string, string>;
    body: string;
    signal: AbortSignal;
  },
) => Promise<{
  ok: boolean;
  status: number;
  json(): Promise<unknown>;
}>;

/**
 * Exact public-safe MelindaOS knowledge prefixes & files safe for anonymous website visitors.
 * Everything outside this allowlist (or matching PUBLIC_DENY_PATTERNS) is dropped before
 * reaching Gemini so internal HR, financial, governance, and doctor-only clinical SOPs never leak.
 */
const PUBLIC_EXACT_PATHS: ReadonlySet<string> = new Set([
  "knowledge/01_hospital/reference/kb-operasional-katalog-layanan-dan-fasilitas-rsia-melinda-2026.md",
  "knowledge/01_hospital/reference/kb-operasional-approved-static.md",
  "knowledge/01_hospital/reference/kb-operasional-website-knowledge-base-2026-07-10.md",
  "knowledge/01_hospital/hospital_sop/kb-operasional-pedoman-hpk.md",
]);

const PUBLIC_ALLOWED_PREFIXES: readonly string[] = [
  "knowledge/01_hospital/schedules/",
  "knowledge/02_patient_access/",
  "knowledge/03_insurance/",
  "knowledge/04_bpjs/",
  "knowledge/05_referral/",
];

const PUBLIC_DENY_PATTERNS: readonly RegExp[] = [
  /^knowledge\/06_clinical_safety\//i,
  /^knowledge\/07_legal_regulatory\//i,
  /^knowledge\/08_agent_policy\//i,
  /^knowledge\/09_agent_architecture\//i,
  /^knowledge\/10_tool_contracts\//i,
  /^knowledge\/11_machine_readable\//i,
  /^knowledge\/12_governance\//i,
  /^knowledge\/99_archive\//i,
  /\/tariff\//i,
  /\/pengadaan\//i,
  /\/governance\//i,
  /\/organization\//i,
  /\/formularium\//i,
  /\b(karyawan|remunerasi|cashflow|unit-cost|cost-containment|revenue-cycle|pola-tarif|daftar-tarif|perkiraan-biaya|paket-persalinan-vip-vvip|master-kamar-dan-bed|hbl-msbl|risk-management|audit-medis|claim-defense|dispute-prevention|excess-claim-negotiation|commercial-insurance-formulary|insurance-governing-spec|rekredensialing|tkmkb|permohonan-penambahan|koding|fornas|icd10)\b/i,
];

const PURE_GREETING_PATTERN =
  /^(halo|hai|hi|hello|assalamualaikum|selamat\s+(pagi|siang|sore|malam)|terima\s+kasih|makasih|thanks|ok|oke|siap)[\s!.,?]*$/i;

const SEARCH_STOP_WORDS: ReadonlySet<string> = new Set([
  "bagaimana",
  "gimana",
  "apakah",
  "apa",
  "kapan",
  "dimana",
  "mana",
  "siapa",
  "berapa",
  "saya",
  "aku",
  "kami",
  "anda",
  "mau",
  "ingin",
  "bisa",
  "boleh",
  "untuk",
  "buat",
  "yang",
  "dari",
  "saat",
  "ketika",
  "jika",
  "kalau",
  "bila",
  "atau",
  "dan",
  "dengan",
  "di",
  "ke",
  "pada",
  "tentang",
  "ada",
  "tidak",
  "ya",
  "dong",
  "kak",
  "min",
  "rsia",
  "melinda",
  "dhai",
  "kediri",
  "rumah",
  "sakit",
]);

function compactKeywords(raw: string): string {
  const tokens = raw
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .map((token) => token.trim())
    .filter((token) => token.length >= 2 && !SEARCH_STOP_WORDS.has(token.toLowerCase()));
  if (tokens.length >= 2) {
    return tokens.slice(0, 12).join(" ");
  }
  return raw;
}

const OFFICIAL_PHONES = new Set(["0354691016", "62354691016", "08113650101", "628113650101"]);

export function normalizeMcpPath(rawPath: string): string {
  const cleaned = rawPath.trim().replace(/\\/g, "/").replace(/^\/+/, "");
  const lower = cleaned.toLowerCase();
  if (lower.startsWith("knowledge/")) return lower;
  return `knowledge/${lower}`;
}

export function isPublicSafeMcpPath(rawPath: unknown): boolean {
  if (typeof rawPath !== "string" || !rawPath.trim()) return false;
  if (rawPath.includes("..")) return false;
  const normalized = normalizeMcpPath(rawPath);

  if (PUBLIC_DENY_PATTERNS.some((pattern) => pattern.test(normalized))) {
    return false;
  }

  if (PUBLIC_EXACT_PATHS.has(normalized)) {
    return true;
  }

  return PUBLIC_ALLOWED_PREFIXES.some((prefix) => normalized.startsWith(prefix));
}

export function resolveSafeMcpUrl(rawUrl?: string): string | null {
  const candidate = (rawUrl?.trim() || DEFAULT_MELINDAOS_MCP_URL).trim();
  if (!URL.canParse(candidate)) return null;
  const parsed = new URL(candidate);
  if (parsed.protocol === "https:") return parsed.toString();
  if (
    parsed.protocol === "http:" &&
    (parsed.hostname === "127.0.0.1" || parsed.hostname === "localhost")
  ) {
    return parsed.toString();
  }
  return null;
}

export function sanitizeMcpChunkText(rawText: string): string {
  const cleaned = rawText
    // Drop internal placeholder tags and governance agent codenames
    .replace(/\[(?:TBD|PERLU_KONFIRMASI|TODO|DRAFT|INTERNAL)[^\]]*\]/gi, "")
    .replace(/\{\{[^}]{1,80}\}\}/g, "")
    .replace(/\(\s*(?:ATLAS|FLOW|OPS|MEDIS|KATT|MERIDIAN)(?:[\s,*/]+(?:ATLAS|FLOW|OPS|MEDIS|KATT|MERIDIAN))*\s*\)/gi, "")
    // Redact any non-official phone numbers that may appear in internal notes
    .replace(/(?:\+?62|0)[\s.-]?\d{2,4}(?:[\s.-]?\d{3,4}){2,3}/g, (match) => {
      const digits = match.replace(/\D/g, "");
      return OFFICIAL_PHONES.has(digits) ? match : "[kontak internal]";
    })
    // Redact any personal emails outside official rsiamelinda.co.id / melinda.co.id
    .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, (match) => {
      const lower = match.toLowerCase();
      return lower.endsWith("@rsiamelinda.co.id") || lower.endsWith("@melinda.co.id")
        ? match
        : "[email internal]";
    })
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return cleaned.slice(0, MAX_CHUNK_CHARS);
}

export function buildMcpSearchQuery(
  message: string,
  recentUserTurns: readonly string[] = [],
): string {
  const cleanMsg = message.replace(/\s+/g, " ").trim();
  if (!cleanMsg || cleanMsg.length < 4 || PURE_GREETING_PATTERN.test(cleanMsg)) {
    return "";
  }
  // If the current follow-up message is very short (e.g. "kalau BPJS bagaimana?"),
  // append the immediately preceding user turn to give MelindaOS retriever better context.
  let combined = cleanMsg;
  if (cleanMsg.length < 36 && recentUserTurns.length > 0) {
    const prev = recentUserTurns[recentUserTurns.length - 1]?.replace(/\s+/g, " ").trim() ?? "";
    if (prev && !PURE_GREETING_PATTERN.test(prev)) {
      combined = `${prev} ${cleanMsg}`;
    }
  }
  return compactKeywords(combined).slice(0, 180);
}

function parseCariDokumenPayload(rpcResponse: unknown): MelindaOsMcpChunk[] {
  if (!rpcResponse || typeof rpcResponse !== "object") return [];
  const envelope = rpcResponse as {
    error?: unknown;
    result?: {
      isError?: unknown;
      content?: Array<{ type?: unknown; text?: unknown }>;
    };
  };
  if (envelope.error || !envelope.result || envelope.result.isError === true) {
    return [];
  }
  const textEntry = Array.isArray(envelope.result.content)
    ? envelope.result.content.find((item) => item?.type === "text" && typeof item.text === "string")
    : undefined;
  if (!textEntry || typeof textEntry.text !== "string") return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(textEntry.text);
  } catch {
    return [];
  }
  if (!parsed || typeof parsed !== "object") return [];
  const rawChunks = (parsed as { chunks?: unknown }).chunks;
  if (!Array.isArray(rawChunks)) return [];

  const chunks: MelindaOsMcpChunk[] = [];
  for (const item of rawChunks) {
    if (!item || typeof item !== "object") continue;
    const candidate = item as Record<string, unknown>;
    const path = typeof candidate.path === "string" ? candidate.path : "";
    const text = typeof candidate.text === "string" ? candidate.text : "";
    if (!path || !text || !isPublicSafeMcpPath(path)) continue;

    chunks.push({
      id: typeof candidate.id === "string" ? candidate.id : path,
      docId: typeof candidate.docId === "string" ? candidate.docId : "",
      path,
      title: typeof candidate.title === "string" && candidate.title.trim() ? candidate.title.trim() : path,
      headingPath: Array.isArray(candidate.headingPath)
        ? candidate.headingPath.filter((h): h is string => typeof h === "string" && h.trim().length > 0)
        : [],
      score: typeof candidate.score === "number" && Number.isFinite(candidate.score) ? candidate.score : 0,
      text,
    });
  }

  return chunks;
}

export function formatMcpContext(chunks: readonly MelindaOsMcpChunk[]): {
  contextText: string;
  sourceTitles: string[];
  chunkCount: number;
} {
  const seenKey = new Set<string>();
  const titles: string[] = [];
  const blocks: string[] = [];
  let totalChars = 0;

  for (const chunk of chunks) {
    if (blocks.length >= MAX_CHUNKS) break;
    const dedupeKey = `${chunk.path}#${chunk.headingPath.join(">")}`;
    if (seenKey.has(dedupeKey)) continue;

    const cleanText = sanitizeMcpChunkText(chunk.text);
    if (cleanText.length < 24) continue;

    const section = chunk.headingPath.length > 0 ? ` — ${chunk.headingPath.slice(-2).join(" > ")}` : "";
    const block = `### Sumber MelindaOS: ${chunk.title}${section}\n${cleanText}`;

    if (totalChars + block.length > MAX_TOTAL_CHARS && blocks.length > 0) break;

    seenKey.add(dedupeKey);
    blocks.push(block);
    totalChars += block.length;
    if (!titles.includes(chunk.title)) {
      titles.push(chunk.title);
    }
  }

  return {
    contextText: blocks.join("\n\n"),
    sourceTitles: titles,
    chunkCount: blocks.length,
  };
}

interface CacheEntry {
  expiresAt: number;
  value: Omit<MelindaOsMcpContext, "fromCache">;
}

const queryCache = new Map<string, CacheEntry>();

export function clearMelindaOsMcpCache(): void {
  queryCache.clear();
}

function readCache(key: string, now: number): Omit<MelindaOsMcpContext, "fromCache"> | null {
  const hit = queryCache.get(key);
  if (!hit) return null;
  if (hit.expiresAt <= now) {
    queryCache.delete(key);
    return null;
  }
  return hit.value;
}

function writeCache(key: string, value: Omit<MelindaOsMcpContext, "fromCache">, now: number): void {
  if (queryCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = queryCache.keys().next().value;
    if (oldestKey !== undefined) queryCache.delete(oldestKey);
  }
  queryCache.set(key, { expiresAt: now + CACHE_TTL_MS, value });
}

export async function retrieveMelindaOsMcpContext(
  message: string,
  recentUserTurns: readonly string[] = [],
  deps?: {
    url?: string;
    token?: string;
    fetchImpl?: McpFetchFn;
    timeoutMs?: number;
    bypassCache?: boolean;
    now?: () => number;
  },
): Promise<MelindaOsMcpContext | null> {
  const token = (deps?.token ?? process.env.MELINDAOS_MCP_TOKEN ?? "").trim();
  const rawUrl = deps?.url ?? process.env.MELINDAOS_MCP_URL;
  const endpoint = resolveSafeMcpUrl(rawUrl);

  // Require an explicit token for remote HTTPS calls; loopback local MelindaOS file-mode may run tokenless.
  const isLoopbackHttp = endpoint ? endpoint.startsWith("http://127.0.0.1") || endpoint.startsWith("http://localhost") : false;
  if (!endpoint || (!token && !isLoopbackHttp)) {
    return null;
  }
  if (!token && !rawUrl?.trim()) {
    return null;
  }

  const searchQuery = buildMcpSearchQuery(message, recentUserTurns);
  if (!searchQuery) return null;

  const now = (deps?.now ?? Date.now)();
  const cacheKey = `${endpoint}::${searchQuery.toLowerCase()}`;
  if (!deps?.bypassCache) {
    const cached = readCache(cacheKey, now);
    if (cached) {
      return cached.chunkCount > 0 ? { ...cached, fromCache: true } : null;
    }
  }

  const controller = new AbortController();
  const timeoutMs = deps?.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const fetchFn: McpFetchFn = deps?.fetchImpl ?? ((url, init) => fetch(url, init));
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetchFn(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: `melindasite-${now}`,
        method: "tools/call",
        params: {
          name: "cari_dokumen",
          arguments: {
            query: searchQuery,
            limit: 24,
          },
        },
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      console.warn(`[melinda-mcp] upstream returned HTTP ${response.status}`);
      return null;
    }

    const rpcBody = await response.json().catch(() => null);
    const filteredChunks = parseCariDokumenPayload(rpcBody);
    const formatted = formatMcpContext(filteredChunks);

    if (!deps?.bypassCache) {
      writeCache(cacheKey, formatted, now);
    }

    if (formatted.chunkCount === 0) return null;
    return { ...formatted, fromCache: false };
  } catch (error) {
    const reason = error instanceof Error ? error.message : "unknown error";
    console.warn(`[melinda-mcp] skipped live knowledge lookup: ${reason}`);
    return null;
  } finally {
    clearTimeout(timer);
  }
}
