// Contract public-news v1: the feed MelindaOS serves at GET /api/public/news.
// Pure functions with type-only imports, so `node --test` can load this file.
import type { MelindaNewsItem } from "@/data/news";

export type NewsCategory = "kesehatan" | "sdm" | "layanan" | "fasilitas" | "pengumuman";

export interface PublicNewsItem {
  slug: string;
  category: NewsCategory;
  title: string;
  summary: string;
  highlights: string[];
  paragraphs: string[];
  image: null | { url: string; alt: string };
  publishedAt: string;
}

const CATEGORY_BADGE: Record<NewsCategory, string> = {
  kesehatan: "Info Kesehatan",
  sdm: "SDM & Dokter",
  layanan: "Layanan",
  fasilitas: "Fasilitas",
  pengumuman: "Pengumuman",
};

const CATEGORY_COVER: Record<NewsCategory, string> = {
  kesehatan: "/media/blog/blog-imunisasi.webp",
  sdm: "/media/facilities/resepsionis.webp",
  layanan: "/media/facilities/coe-persalinan-konsultasi.webp",
  fasilitas: "/media/facilities/hospital-galeri-1.webp",
  pengumuman: "/media/facilities/hospital-galeri-2.webp",
};

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO_UTC = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/;
const DATE_WIB = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

// `at` names the place in the document, never its content, so the message is safe to log.
function invalid(at: string): never {
  throw new Error(`news_feed_invalid: ${at}`);
}

function record(value: unknown, keys: readonly string[], at: string): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) invalid(at);
  const found = Object.keys(value);
  if (found.length !== keys.length || !keys.every((key) => found.includes(key))) invalid(at);
  return value as Record<string, unknown>;
}

function text(value: unknown, min: number, max: number, at: string): string {
  if (typeof value !== "string" || value.length < min || value.length > max) invalid(at);
  for (const char of value) {
    const code = char.codePointAt(0) ?? 0;
    if (code < 32 || code === 127) invalid(at);
  }
  return value;
}

function textList(value: unknown, minItems: number, maxItems: number, maxLength: number, at: string): string[] {
  if (!Array.isArray(value) || value.length < minItems || value.length > maxItems) invalid(at);
  return value.map((entry, index) => text(entry, 1, maxLength, `${at}[${index}]`));
}

function isoUtc(value: unknown, at: string): string {
  if (typeof value !== "string" || !ISO_UTC.test(value) || Number.isNaN(Date.parse(value))) invalid(at);
  return value;
}

function image(value: unknown, at: string): PublicNewsItem["image"] {
  if (value === null) return null;
  const raw = record(value, ["url", "alt"], at);
  const url = text(raw.url, 1, 2048, `${at}.url`);
  if (!URL.canParse(url) || new URL(url).protocol !== "https:") invalid(`${at}.url`);
  return { url, alt: text(raw.alt, 1, 160, `${at}.alt`) };
}

function item(value: unknown, at: string): PublicNewsItem {
  const raw = record(
    value,
    ["slug", "category", "title", "summary", "highlights", "paragraphs", "image", "publishedAt"],
    at,
  );
  const slug = text(raw.slug, 3, 96, `${at}.slug`);
  if (!SLUG.test(slug)) invalid(`${at}.slug`);
  const category = raw.category;
  if (typeof category !== "string" || !Object.hasOwn(CATEGORY_BADGE, category)) invalid(`${at}.category`);
  return {
    slug,
    category: category as NewsCategory,
    title: text(raw.title, 8, 140, `${at}.title`),
    summary: text(raw.summary, 40, 300, `${at}.summary`),
    highlights: textList(raw.highlights, 0, 5, 200, `${at}.highlights`),
    paragraphs: textList(raw.paragraphs, 1, 20, 1500, `${at}.paragraphs`),
    image: image(raw.image, `${at}.image`),
    publishedAt: isoUtc(raw.publishedAt, `${at}.publishedAt`),
  };
}

/**
 * Throws Error("news_feed_invalid: <place>") on any violation, a repeated slug included;
 * never returns a partial list.
 */
export function parsePublicNewsFeed(value: unknown): PublicNewsItem[] {
  const raw = record(value, ["schemaVersion", "generatedAt", "items"], "feed");
  if (raw.schemaVersion !== 1) invalid("schemaVersion");
  isoUtc(raw.generatedAt, "generatedAt");
  if (!Array.isArray(raw.items) || raw.items.length > 50) invalid("items");
  const seen = new Set<string>();
  return raw.items.map((entry, index) => {
    const parsed = item(entry, `items[${index}]`);
    if (seen.has(parsed.slug)) invalid(`items[${index}].slug`);
    seen.add(parsed.slug);
    return parsed;
  });
}

export interface NewsFeedResponse {
  status: number;
  json(): Promise<unknown>;
}

/**
 * Runs `request`, checks the status, reads and validates the body, all inside `timeoutMs`.
 * The limit is a timer of its own because Next.js drops a fetch `signal` while it revalidates.
 * Every failure becomes Error("news_feed_unavailable") with the reason as `cause`.
 */
export async function readNewsFeed(
  request: (signal: AbortSignal) => Promise<NewsFeedResponse>,
  timeoutMs = 4000,
): Promise<PublicNewsItem[]> {
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_resolve, reject) => {
    timer = setTimeout(() => {
      controller.abort();
      reject(new Error(`timeout after ${timeoutMs} ms`));
    }, timeoutMs);
  });
  const body = async () => {
    const response = await request(controller.signal);
    if (response.status !== 200) throw new Error(`status ${response.status}`);
    return response.json();
  };
  try {
    return parsePublicNewsFeed(await Promise.race([body(), timeout]));
  } catch (cause) {
    throw new Error("news_feed_unavailable", { cause });
  } finally {
    clearTimeout(timer);
  }
}

export function toMelindaNewsItem(news: PublicNewsItem): MelindaNewsItem {
  const words = news.paragraphs.join(" ").trim().split(/\s+/).length;
  return {
    slug: news.slug,
    badge: CATEGORY_BADGE[news.category],
    publishedDate: DATE_WIB.format(new Date(news.publishedAt)),
    publishedAtIso: news.publishedAt.slice(0, 10),
    readMinutes: Math.max(1, Math.ceil(words / 200)),
    title: news.title,
    cardSubtitle: news.summary,
    excerpt: news.summary,
    image: news.image?.url ?? CATEGORY_COVER[news.category],
    highlights: news.highlights,
    paragraphs: news.paragraphs,
  };
}

/** Feed items in feed order, then every local item whose slug is not in the feed. */
export function mergeNews(
  feed: readonly MelindaNewsItem[],
  local: readonly MelindaNewsItem[],
): MelindaNewsItem[] {
  const feedSlugs = new Set(feed.map((entry) => entry.slug));
  return [...feed, ...local.filter((entry) => !feedSlugs.has(entry.slug))];
}
