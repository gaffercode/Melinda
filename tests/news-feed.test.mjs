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

const { runNewsFeedPreflight } = await import("../scripts/preflight-news-feed.mjs");
const { createServer } = await import("node:http");
const { spawn } = await import("node:child_process");

function runPreflightCli(args, envOverrides = {}) {
  return new Promise((resolvePromise, rejectPromise) => {
    const env = { ...process.env };
    delete env.MELINDAOS_NEWS_FEED_URL;
    Object.assign(env, envOverrides);
    const child = spawn(process.execPath, [join(ROOT, "scripts/preflight-news-feed.mjs"), ...args], {
      cwd: ROOT,
      env,
      stdio: ["ignore", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (chunk) => {
      stdout += chunk.toString("utf8");
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString("utf8");
    });
    child.on("error", rejectPromise);
    child.on("close", (code) => {
      resolvePromise({ code, stdout, stderr });
    });
  });
}

test("runNewsFeedPreflight handles unset, whitespace, invalid URL, userinfo, and protocol validation", async () => {
  assert.deepEqual(await runNewsFeedPreflight({ url: undefined }), {
    ok: true,
    status: "skip",
    category: "unset",
    itemsCount: 0,
    elapsedMs: 0,
    warnings: [],
  });

  assert.deepEqual(await runNewsFeedPreflight({ url: undefined, requireUrl: true }), {
    ok: false,
    status: "fail",
    category: "missing_required_url",
    itemsCount: 0,
    elapsedMs: 0,
    warnings: [],
  });

  assert.equal((await runNewsFeedPreflight({ url: "   \t\n  " })).category, "unset");
  assert.equal(
    (await runNewsFeedPreflight({ url: "   \t\n  ", requireUrl: true })).category,
    "missing_required_url",
  );

  const badUrl = await runNewsFeedPreflight({ url: "not a valid url" });
  assert.equal(badUrl.ok, false);
  assert.equal(badUrl.category, "invalid_url");

  const withUserinfo = await runNewsFeedPreflight({
    url: "https://user:TOP_SECRET_LEAK_CANARY@contoh.example/api/public/news",
  });
  assert.equal(withUserinfo.ok, false);
  assert.equal(withUserinfo.category, "userinfo_not_allowed");
  assert.equal(JSON.stringify(withUserinfo).includes("TOP_SECRET_LEAK_CANARY"), false);

  const httpRemote = await runNewsFeedPreflight({ url: "http://contoh.example/api/public/news" });
  assert.equal(httpRemote.ok, false);
  assert.equal(httpRemote.category, "insecure_protocol");

  const httpLocalDisallowed = await runNewsFeedPreflight({
    url: "http://127.0.0.1:4350/api/public/news",
    allowInsecureLocal: false,
  });
  assert.equal(httpLocalDisallowed.ok, false);
  assert.equal(httpLocalDisallowed.category, "insecure_protocol");
});

test("runNewsFeedPreflight rejects 302 and opaque redirects with redirect: manual", async () => {
  let receivedInit;
  const redirect302 = await runNewsFeedPreflight({
    url: "https://contoh.example/api/public/news",
    fetchImpl: async (_url, init) => {
      receivedInit = init;
      return { status: 302, type: "basic", json: async () => fixture };
    },
  });
  assert.equal(receivedInit.redirect, "manual");
  assert.equal(receivedInit.cache, "no-store");
  assert.equal(redirect302.ok, false);
  assert.equal(redirect302.status, "fail");
  assert.equal(redirect302.category, "redirect_not_allowed");

  const opaque = await runNewsFeedPreflight({
    url: "https://contoh.example/api/public/news",
    fetchImpl: async () => ({ status: 0, type: "opaqueredirect", json: async () => fixture }),
  });
  assert.equal(opaque.ok, false);
  assert.equal(opaque.category, "redirect_not_allowed");
});

test("runNewsFeedPreflight passes valid v1 feed and emits latency and empty-items warnings", async () => {
  let tick = 0;
  const fastTimes = [100, 350];
  const pass = await runNewsFeedPreflight({
    url: "https://contoh.example/api/public/news",
    fetchImpl: async () => ({ status: 200, type: "basic", json: async () => fixture }),
    nowMs: () => fastTimes[tick++] ?? 350,
  });
  assert.deepEqual(pass, {
    ok: true,
    status: "pass",
    category: "ok",
    itemsCount: 2,
    elapsedMs: 250,
    warnings: [],
  });

  let slowTick = 0;
  const slowTimes = [100, 2750];
  const slow = await runNewsFeedPreflight({
    url: "https://contoh.example/api/public/news",
    fetchImpl: async () => ({ status: 200, type: "basic", json: async () => fixture }),
    nowMs: () => slowTimes[slowTick++] ?? 2750,
  });
  assert.equal(slow.ok, true);
  assert.equal(slow.elapsedMs, 2650);
  assert.deepEqual(slow.warnings, ["latency_near_timeout"]);

  let emptyTick = 0;
  const emptyTimes = [100, 200];
  const emptyFeed = await runNewsFeedPreflight({
    url: "https://contoh.example/api/public/news",
    fetchImpl: async () => ({
      status: 200,
      type: "basic",
      json: async () => ({ schemaVersion: 1, generatedAt: "2026-11-30T04:00:00Z", items: [] }),
    }),
    nowMs: () => emptyTimes[emptyTick++] ?? 200,
  });
  assert.equal(emptyFeed.ok, true);
  assert.equal(emptyFeed.itemsCount, 0);
  assert.deepEqual(emptyFeed.warnings, ["empty_feed_items_verify_canary"]);
});

test("runNewsFeedPreflight strictly redacts HTTP 503, malformed JSON with secret canary, contract violations, and timeouts", async () => {
  const secretUrl = "https://contoh.example/TOP_SECRET_LEAK_CANARY/news";

  const http503 = await runNewsFeedPreflight({
    url: secretUrl,
    fetchImpl: async () => ({ status: 503, type: "basic", json: async () => ({ secret: "TOP_SECRET_LEAK_CANARY" }) }),
  });
  assert.equal(http503.ok, false);
  assert.equal(http503.category, "http_status_503");
  assert.equal(JSON.stringify(http503).includes("TOP_SECRET_LEAK_CANARY"), false);

  const malformed = await runNewsFeedPreflight({
    url: secretUrl,
    fetchImpl: async () => ({
      status: 200,
      type: "basic",
      json: async () => JSON.parse("TOP_SECRET_LEAK_CANARY"),
    }),
  });
  assert.equal(malformed.ok, false);
  assert.equal(malformed.category, "invalid_json");
  assert.equal(JSON.stringify(malformed).includes("TOP_SECRET_LEAK_CANARY"), false);

  const badContract = await runNewsFeedPreflight({
    url: secretUrl,
    fetchImpl: async () => ({
      status: 200,
      type: "basic",
      json: async () => ({ schemaVersion: 99, generatedAt: "2026-11-30T04:00:00Z", items: [] }),
    }),
  });
  assert.equal(badContract.ok, false);
  assert.equal(badContract.category, "invalid_contract:schemaVersion");
  assert.equal(JSON.stringify(badContract).includes("TOP_SECRET_LEAK_CANARY"), false);

  const timedOut = await runNewsFeedPreflight({
    url: secretUrl,
    timeoutMs: 40,
    fetchImpl: async () => new Promise(() => {}),
  });
  assert.equal(timedOut.ok, false);
  assert.equal(timedOut.category, "timeout");
  assert.equal(JSON.stringify(timedOut).includes("TOP_SECRET_LEAK_CANARY"), false);

  const networkErr = await runNewsFeedPreflight({
    url: secretUrl,
    fetchImpl: async () => {
      throw new TypeError("fetch failed: TOP_SECRET_LEAK_CANARY");
    },
  });
  assert.equal(networkErr.ok, false);
  assert.equal(networkErr.category, "network_error");
  assert.equal(JSON.stringify(networkErr).includes("TOP_SECRET_LEAK_CANARY"), false);

  const spoofedContractErr = await runNewsFeedPreflight({
    url: secretUrl,
    fetchImpl: async () => {
      throw new Error("news_feed_invalid: items[0].TOP_SECRET_LEAK_CANARY");
    },
  });
  assert.equal(spoofedContractErr.ok, false);
  assert.equal(spoofedContractErr.category, "network_error");
  assert.equal(JSON.stringify(spoofedContractErr).includes("TOP_SECRET_LEAK_CANARY"), false);

  const overflowTimeout = await runNewsFeedPreflight({
    url: secretUrl,
    timeoutMs: 2_147_483_648,
    fetchImpl: async () => ({ status: 200, type: "basic", json: async () => fixture }),
  });
  assert.equal(overflowTimeout.ok, false);
  assert.equal(overflowTimeout.category, "invalid_args");
});

function assertSingleLine(output, pattern, label) {
  assert.equal(output.includes("MODULE_TYPELESS_PACKAGE_JSON"), false, `${label} must not emit Node module warning`);
  assert.equal(output.includes("file://"), false, `${label} must not leak local file URLs`);
  assert.ok(output.endsWith("\n"), `${label} must end with a single newline`);
  const lines = output.slice(0, -1).replace(/\r$/, "").split(/\r?\n/);
  assert.equal(lines.length, 1, `${label} must be strictly one line, got: ${JSON.stringify(output)}`);
  assert.match(lines[0], pattern, `${label} did not match expected one-line contract`);
}

test("preflight-news-feed CLI enforces strict one-line stdout/stderr contract with zero warnings", async () => {
  const skipRun = await runPreflightCli([]);
  assert.equal(skipRun.code, 0);
  assert.equal(skipRun.stderr, "");
  assertSingleLine(
    skipRun.stdout,
    /^preflight:news status=skip category=unset items=0 elapsedMs=0$/,
    "optional skip stdout",
  );

  const missingReleaseRun = await runPreflightCli(["--require-url"]);
  assert.equal(missingReleaseRun.code, 1);
  assert.equal(missingReleaseRun.stdout, "");
  assertSingleLine(
    missingReleaseRun.stderr,
    /^preflight:news status=fail category=missing_required_url items=0 elapsedMs=0 runbook=docs\/news-feed-runbook\.md$/,
    "release missing URL stderr",
  );

  let mode = "ok";
  const server = createServer((_req, res) => {
    if (mode === "redirect") {
      res.writeHead(302, { Location: "https://contoh.example/news" });
      res.end();
      return;
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(fixture));
  });

  await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
  try {
    const address = server.address();
    const feedUrl = `http://127.0.0.1:${address.port}/api/public/news?token=TOP_SECRET_LEAK_CANARY`;

    const passRun = await runPreflightCli(["--require-url", "--allow-insecure-local"], {
      MELINDAOS_NEWS_FEED_URL: feedUrl,
    });
    assert.equal(passRun.code, 0, passRun.stderr);
    assert.equal(passRun.stderr, "");
    assertSingleLine(
      passRun.stdout,
      /^preflight:news status=pass category=ok items=2 elapsedMs=\d+$/,
      "live pass stdout",
    );
    assert.equal(passRun.stdout.includes("TOP_SECRET_LEAK_CANARY"), false);
    assert.equal(passRun.stdout.includes("127.0.0.1"), false);

    mode = "redirect";
    const redirectRun = await runPreflightCli(["--require-url", "--allow-insecure-local"], {
      MELINDAOS_NEWS_FEED_URL: feedUrl,
    });
    assert.equal(redirectRun.code, 1);
    assert.equal(redirectRun.stdout, "");
    assertSingleLine(
      redirectRun.stderr,
      /^preflight:news status=fail category=redirect_not_allowed items=0 elapsedMs=\d+ runbook=docs\/news-feed-runbook\.md$/,
      "redirect failure stderr",
    );
    assert.equal(redirectRun.stderr.includes("TOP_SECRET_LEAK_CANARY"), false);
    assert.equal(redirectRun.stderr.includes("127.0.0.1"), false);

    const badArgRun = await runPreflightCli(["--unknown-flag"]);
    assert.equal(badArgRun.code, 2);
    assert.equal(badArgRun.stdout, "");
    assertSingleLine(
      badArgRun.stderr,
      /^preflight:news status=fail category=invalid_args runbook=docs\/news-feed-runbook\.md$/,
      "invalid args stderr",
    );

    const overflowArgRun = await runPreflightCli(["--require-url", "--allow-insecure-local", "--timeout-ms", "2147483648"], {
      MELINDAOS_NEWS_FEED_URL: feedUrl,
    });
    assert.equal(overflowArgRun.code, 2);
    assert.equal(overflowArgRun.stdout, "");
    assert.equal(overflowArgRun.stderr.includes("TimeoutOverflowWarning"), false);
    assertSingleLine(
      overflowArgRun.stderr,
      /^preflight:news status=fail category=invalid_args runbook=docs\/news-feed-runbook\.md$/,
      "overflow timeout args stderr",
    );
  } finally {
    await new Promise((resolveClose) => server.close(resolveClose));
  }
});

test("/berita error boundary provides patient-friendly server-refresh recovery without brand or domain leaks", () => {
  const errPage = read("src/app/berita/error.tsx");
  assert.ok(errPage.includes('"use client"'));
  assert.ok(errPage.includes("retry"));
  assert.ok(errPage.includes("router.refresh()"));
  assert.ok(errPage.includes("reset"));
  assert.ok(errPage.includes("HOSPITAL_INFO.admissionTelHref"));
  assert.ok(errPage.includes("HOSPITAL_INFO.admissionPhone"));
  assert.ok(errPage.includes('href="/"'));
  assert.equal(/siloam/i.test(errPage), false);
  assert.equal(errPage.includes("melindaos.app"), false);
});
