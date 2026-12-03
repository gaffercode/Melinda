import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import * as newsFeed from "../src/lib/news-feed.ts";

const { mergeNews, parsePublicNewsFeed, toMelindaNewsItem } = newsFeed;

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

test("parsePublicNewsFeed rejects a slug that appears twice and names the failing field", () => {
  const failsAt = (where, patch) =>
    assert.throws(() => parsePublicNewsFeed(patch(structuredClone(fixture))), { message: `news_feed_invalid: ${where}` });
  failsAt("items[1].slug", (d) => { d.items[1].slug = d.items[0].slug; return d; });
  failsAt("items[0].summary", (d) => { d.items[0].summary = "Terlalu pendek"; return d; });
  failsAt("items[1].image", (d) => { d.items[1].image.width = 10; return d; });
  failsAt("items[0].paragraphs[1]", (d) => { d.items[0].paragraphs = ["Isi contoh.", ""]; return d; });
  failsAt("feed", () => []);
});

const answers = (status, body) => async () => ({ status, json: async () => body });
const failure = (promise) => promise.then(() => assert.fail("expected a rejection"), (error) => error);

test("readNewsFeed returns the validated feed items, in the contract's own shape, for a valid 200", async () => {
  // The result is what gets cached, so it must not depend on how the site displays an item.
  assert.deepEqual(await newsFeed.readNewsFeed(answers(200, fixture)), fixture.items);
});

test("readNewsFeed fails as news_feed_unavailable and keeps the reason as its cause", async () => {
  const refused = await failure(newsFeed.readNewsFeed(answers(503, fixture)));
  assert.equal(refused.message, "news_feed_unavailable");
  assert.equal(refused.cause.message, "status 503");
  const wrongShape = await failure(newsFeed.readNewsFeed(answers(200, { schemaVersion: 1 })));
  assert.equal(wrongShape.message, "news_feed_unavailable");
  assert.equal(wrongShape.cause.message, "news_feed_invalid: feed");
  const notJson = await failure(
    newsFeed.readNewsFeed(async () => ({ status: 200, json: async () => { throw new SyntaxError("Unexpected token <"); } })),
  );
  assert.equal(notJson.cause.name, "SyntaxError");
  const down = await failure(newsFeed.readNewsFeed(async () => { throw new TypeError("fetch failed"); }));
  assert.equal(down.message, "news_feed_unavailable");
  assert.equal(down.cause.message, "fetch failed");
});

test("readNewsFeed gives up after the timeout when the request or its body never answers", async () => {
  let signal;
  const started = Date.now();
  const hung = await failure(newsFeed.readNewsFeed((given) => { signal = given; return new Promise(() => {}); }, 40));
  assert.equal(hung.message, "news_feed_unavailable");
  assert.equal(hung.cause.message, "timeout after 40 ms");
  assert.equal(signal.aborted, true);
  const stalledBody = await failure(
    newsFeed.readNewsFeed(async () => ({ status: 200, json: () => new Promise(() => {}) }), 40),
  );
  assert.equal(stalledBody.cause.message, "timeout after 40 ms");
  assert.ok(Date.now() - started < 2000);
});

test("News wiring: strict feed on /berita, local fallback on the homepage", () => {
  const news = read("src/lib/news.ts");
  assert.ok(news.includes("MELINDAOS_NEWS_FEED_URL") && news.includes("revalidate: 300") && news.includes("readNewsFeed("));
  assert.ok(news.includes("console.error") && news.includes("export async function getNewsOrLocal"));
  // The last good feed is kept by unstable_cache; the HTTP answer itself is never cached.
  assert.ok(news.includes("unstable_cache(") && news.includes('cache: "no-store"') && news.includes(".map(toMelindaNewsItem)"));
  assert.ok(read("src/app/page.tsx").includes("getNewsOrLocal") && !read("src/app/berita/page.tsx").includes("getNewsOrLocal"));
  const detail = read("src/app/berita/[slug]/page.tsx");
  assert.ok(detail.includes("export const revalidate = 300") && detail.includes("notFound()"));
  assert.match(detail, /export async function generateStaticParams\(\)[^}]*await getNews\(\)/);
  assert.ok(read("src/app/berita/page.tsx").includes("export const revalidate = 300"));
  assert.equal(/import \{[^}]*MELINDA_NEWS[^}]*\} from "@\/data\/news"/.test(read("src/components/home/MelindaHomepageExact.tsx")), false);
});
