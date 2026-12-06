import { timingSafeEqual } from "node:crypto";
import { HOSPITAL_INFO } from "@/data/hospitals";

export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
export const INDEXNOW_MAX_URLS = 10_000;

const INDEXNOW_KEY_PATTERN = /^[A-Za-z0-9-]{8,128}$/;

export function isValidIndexNowKey(raw: string | undefined | null): raw is string {
  const trimmed = raw?.trim() ?? "";
  return INDEXNOW_KEY_PATTERN.test(trimmed);
}

export function getIndexNowKeyPath(key: string): string {
  return `/${key.trim()}.txt`;
}

export function matchesIndexNowKeyPath(
  pathname: string,
  configuredKey: string | undefined | null,
): boolean {
  if (!isValidIndexNowKey(configuredKey)) return false;
  const expectedPath = getIndexNowKeyPath(configuredKey);
  const a = Buffer.from(pathname, "utf8");
  const b = Buffer.from(expectedPath, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function verifyBearerToken(
  authHeader: string | null | undefined,
  expectedToken: string | undefined | null,
): boolean {
  const expected = expectedToken?.trim() ?? "";
  if (!expected || !authHeader) return false;

  const match = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
  if (!match) return false;

  const provided = match[1].trim();
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function sanitizeIndexNowUrls(
  rawUrls: readonly unknown[],
  siteOrigin = HOSPITAL_INFO.websiteUrl,
): string[] {
  const expectedOrigin = new URL(siteOrigin).origin;
  const seen = new Set<string>();
  const clean: string[] = [];

  for (const item of rawUrls) {
    if (typeof item !== "string") continue;
    const trimmed = item.trim();
    if (!trimmed) continue;

    let parsed: URL;
    try {
      parsed = trimmed.startsWith("/") ? new URL(trimmed, expectedOrigin) : new URL(trimmed);
    } catch {
      continue;
    }

    if (parsed.origin !== expectedOrigin) continue;
    if (parsed.pathname.startsWith("/api/")) continue;

    // Strip hashes; IndexNow indexes canonical URLs without fragments.
    parsed.hash = "";
    const normalized = parsed.pathname === "/" && !parsed.search
      ? expectedOrigin
      : parsed.toString();

    if (!seen.has(normalized)) {
      seen.add(normalized);
      clean.push(normalized);
      if (clean.length >= INDEXNOW_MAX_URLS) break;
    }
  }

  return clean;
}

export interface IndexNowPayload {
  host: string;
  key: string;
  keyLocation: string;
  urlList: string[];
}

export function buildIndexNowPayload(
  key: string,
  urls: readonly string[],
  siteOrigin = HOSPITAL_INFO.websiteUrl,
): IndexNowPayload {
  const parsedOrigin = new URL(siteOrigin);
  return {
    host: parsedOrigin.host,
    key: key.trim(),
    keyLocation: `${parsedOrigin.origin}${getIndexNowKeyPath(key)}`,
    urlList: sanitizeIndexNowUrls(urls, siteOrigin),
  };
}
