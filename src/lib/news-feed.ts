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

function invalid(): never {
  throw new Error("news_feed_invalid");
}

function record(value: unknown, keys: readonly string[]): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) invalid();
  const found = Object.keys(value);
  if (found.length !== keys.length || !keys.every((key) => found.includes(key))) invalid();
  return value as Record<string, unknown>;
}

function text(value: unknown, min: number, max: number): string {
  if (typeof value !== "string" || value.length < min || value.length > max) invalid();
  for (const char of value) {
    const code = char.codePointAt(0) ?? 0;
    if (code < 32 || code === 127) invalid();
  }
  return value;
}

function textList(value: unknown, minItems: number, maxItems: number, maxLength: number): string[] {
  if (!Array.isArray(value) || value.length < minItems || value.length > maxItems) invalid();
  return value.map((entry) => text(entry, 1, maxLength));
}

function isoUtc(value: unknown): string {
  if (typeof value !== "string" || !ISO_UTC.test(value) || Number.isNaN(Date.parse(value))) invalid();
  return value;
}

function image(value: unknown): PublicNewsItem["image"] {
  if (value === null) return null;
  const raw = record(value, ["url", "alt"]);
  const url = text(raw.url, 1, 2048);
  if (!URL.canParse(url) || new URL(url).protocol !== "https:") invalid();
  return { url, alt: text(raw.alt, 1, 160) };
}

function item(value: unknown): PublicNewsItem {
  const raw = record(value, [
    "slug", "category", "title", "summary", "highlights", "paragraphs", "image", "publishedAt",
  ]);
  const slug = text(raw.slug, 3, 96);
  if (!SLUG.test(slug)) invalid();
  const category = raw.category;
  if (typeof category !== "string" || !Object.hasOwn(CATEGORY_BADGE, category)) invalid();
  return {
    slug,
    category: category as NewsCategory,
    title: text(raw.title, 8, 140),
    summary: text(raw.summary, 40, 300),
    highlights: textList(raw.highlights, 0, 5, 200),
    paragraphs: textList(raw.paragraphs, 1, 20, 1500),
    image: image(raw.image),
    publishedAt: isoUtc(raw.publishedAt),
  };
}

/** Throws Error("news_feed_invalid") on any violation; never returns a partial list. */
export function parsePublicNewsFeed(value: unknown): PublicNewsItem[] {
  const raw = record(value, ["schemaVersion", "generatedAt", "items"]);
  if (raw.schemaVersion !== 1) invalid();
  isoUtc(raw.generatedAt);
  if (!Array.isArray(raw.items) || raw.items.length > 50) invalid();
  return raw.items.map(item);
}

export function toMelindaNewsItem(news: PublicNewsItem): MelindaNewsItem {
  const words = news.paragraphs.join(" ").trim().split(/\s+/).length;
  return {
    slug: news.slug,
    badge: CATEGORY_BADGE[news.category],
    publishedDate: DATE_WIB.format(new Date(news.publishedAt)),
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
