import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { mergeNews, parsePublicNewsFeed, toMelindaNewsItem } from "../src/lib/news-feed.ts";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");
const fixture = JSON.parse(read("tests/fixtures/public-news-feed.v1.json"));

test("parsePublicNewsFeed accepts the v1 fixture and rejects every contract violation", () => {
  assert.equal(parsePublicNewsFeed(fixture).length, 2);
  const bad = (patch) =>
    assert.throws(() => parsePublicNewsFeed(patch(structuredClone(fixture))), /news_feed_invalid/);
  bad((d) => { d.schemaVersion = 2; return d; });
  bad((d) => { d.items[0].extra = true; return d; });
  bad((d) => { d.items[0].slug = "Bad Slug"; return d; });
  bad((d) => { d.items[0].category = "promo"; return d; });
  bad((d) => { d.items[0].title = "Pendek"; return d; });
  bad((d) => { d.items[0].paragraphs = []; return d; });
  bad((d) => { d.items[1].image.url = "http://contoh.example/a.webp"; return d; });
  bad((d) => { d.items[0].publishedAt = "kemarin"; return d; });
  bad((d) => { d.items[0].summary = `${d.items[0].summary}\u0007`; return d; });
  bad((d) => { d.items = Array.from({ length: 51 }, (_, i) => ({ ...d.items[0], slug: `contoh-${i}` })); return d; });
  bad(() => null);
});

test("toMelindaNewsItem maps badge, WIB date, cover image and reading time", () => {
  const [staff, health] = parsePublicNewsFeed(fixture).map(toMelindaNewsItem);
  assert.equal(staff.badge, "SDM & Dokter");
  assert.equal(staff.publishedDate, "30 November 2026");
  assert.equal(health.publishedDate, "29 November 2026"); // 18:30 UTC is the next day in WIB
  assert.equal(staff.image, "/media/facilities/resepsionis.webp"); // image: null -> category cover
  assert.ok(health.image.startsWith("https://"));
  assert.equal(staff.readMinutes, 1);
});

test("mergeNews puts feed items first and lets the feed win on a shared slug", () => {
  const local = [{ slug: "a" }, { slug: "b" }];
  assert.deepEqual(mergeNews([], local).map((n) => n.slug), ["a", "b"]);
  assert.deepEqual(
    mergeNews([{ slug: "x" }, { slug: "a", title: "feed" }], local).map((n) => n.slug),
    ["x", "a", "b"],
  );
  assert.equal(mergeNews([{ slug: "a", title: "feed" }], local)[0].title, "feed");
});

test("News wiring: strict feed on /berita, local fallback on the homepage", () => {
  const news = read("src/lib/news.ts");
  assert.ok(news.includes("MELINDAOS_NEWS_FEED_URL") && news.includes("revalidate: 300") && news.includes("AbortSignal.timeout(4000)"));
  assert.ok(news.includes('"news_feed_unavailable"') && news.includes("export async function getNewsOrLocal"));
  assert.ok(read("src/app/page.tsx").includes("getNewsOrLocal") && !read("src/app/berita/page.tsx").includes("getNewsOrLocal"));
  const detail = read("src/app/berita/[slug]/page.tsx");
  assert.ok(detail.includes("export const revalidate = 300") && detail.includes("notFound()"));
  assert.ok(read("src/app/berita/page.tsx").includes("export const revalidate = 300"));
  assert.equal(/import \{[^}]*MELINDA_NEWS[^}]*\} from "@\/data\/news"/.test(read("src/components/home/SiloamHomepageExact.tsx")), false);
});
