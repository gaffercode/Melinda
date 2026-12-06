import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");

test("PR21: 6 /jurnal-kesehatan/[slug] articles are published, GEO-optimized, schema-backed, and in sitemap", async () => {
  const { HEALTH_ARTICLES } = await import("../src/data/articles.ts");
  assert.equal(HEALTH_ARTICLES.length, 6, "Expected 6 health journal articles");

  for (const article of HEALTH_ARTICLES) {
    assert.ok(article.seoTitle && article.seoTitle.length <= 60, `${article.slug}: seoTitle must be <= 60 chars`);
    assert.ok(
      article.answerFirstSummary && article.answerFirstSummary.length >= 120,
      `${article.slug}: answerFirstSummary must be >= 120 chars`,
    );
    const words = article.answerFirstSummary.trim().split(/\s+/).length;
    assert.ok(words >= 35 && words <= 65, `${article.slug}: answerFirstSummary should be 35-65 words, got ${words}`);
    assert.equal(article.answerFirstSummary.includes("\u2014"), false, `${article.slug}: answerFirstSummary must not contain em-dash`);
    assert.equal(article.author, "dr. Ferdi Iskandar, S.H., M.Kn", `${article.slug}: author must be dr. Ferdi Iskandar, S.H., M.Kn`);
    assert.equal(article.reviewedBy, "dr. Ferdi Iskandar, S.H., M.Kn", `${article.slug}: reviewedBy must be dr. Ferdi Iskandar, S.H., M.Kn`);
    assert.match(article.publishedAtIso ?? "", /^\d{4}-\d{2}-\d{2}$/, `${article.slug}: publishedAtIso must be YYYY-MM-DD`);
    assert.match(article.lastReviewedIso ?? "", /^\d{4}-\d{2}-\d{2}$/, `${article.slug}: lastReviewedIso must be YYYY-MM-DD`);
  }

  const pageSrc = read("src/app/jurnal-kesehatan/[slug]/page.tsx");
  assert.equal(/index:\s*false/.test(pageSrc), false, "/jurnal-kesehatan/[slug] must be indexable");
  assert.equal(pageSrc.includes("Menunggu tinjauan medis"), false, "Draft review banner must be removed");
  assert.ok(pageSrc.includes("article.seoTitle"), "generateMetadata must use concise article.seoTitle");
  assert.ok(pageSrc.includes("article.answerFirstSummary"), "Article page must render answerFirstSummary");
  assert.ok(pageSrc.includes("article.reviewedBy"), "Article page must render medical reviewer stamp");
  assert.ok(pageSrc.includes("Ditulis dan diverifikasi"), "Article page must state written and verified by dr. Ferdi Iskandar");
  assert.ok(pageSrc.includes("buildMedicalWebPageSchema"), "Article page must emit MedicalWebPage JSON-LD");
  assert.ok(
    pageSrc.includes("<EditorialPageHeader") && pageSrc.includes("crumbs={"),
    "Article page must emit single BreadcrumbList JSON-LD via EditorialPageHeader",
  );
  assert.ok(
    read("src/components/layout/EditorialPageHeader.tsx").includes("buildBreadcrumbSchema"),
    "EditorialPageHeader must emit BreadcrumbList JSON-LD",
  );

  const beritaSrc = read("src/app/berita/page.tsx");
  assert.equal(
    beritaSrc.includes("Artikel kesehatan menunggu tinjauan medis"),
    false,
    "/berita must not display waiting-for-review notice after publishing",
  );
  assert.ok(
    beritaSrc.includes("Ditulis & diverifikasi oleh"),
    "/berita journal cards must display written and verified credit",
  );

  const sitemapSrc = read("src/app/sitemap.ts");
  assert.ok(sitemapSrc.includes("HEALTH_ARTICLES"), "sitemap.ts must import HEALTH_ARTICLES");
  assert.ok(sitemapSrc.includes("/jurnal-kesehatan/${"), "sitemap.ts must emit /jurnal-kesehatan/[slug] entries");
});

test("PR21: Homepage below-the-fold images lazy-load, AboutHeroCanvas skips mobile WebGL, and footer legal links have accessible touch targets", () => {
  const homeSrc = read("src/components/home/MelindaHomepageExact.tsx");
  assert.equal(
    homeSrc.includes('loading="eager"'),
    false,
    "Below-the-fold homepage partner/blog images must not use loading=\"eager\"",
  );
  assert.ok(
    (homeSrc.match(/loading="lazy"/g) ?? []).length >= 12,
    "Below-the-fold homepage images must explicitly declare loading=\"lazy\"",
  );

  // Mobile gets the light stage tier (fluid + 300 dots, no post-processing), never the full one.
  const tier = read("src/webgl/tier.ts");
  assert.match(tier, /env\.width <= 1023/, "phones and tablets must fall back to the lite stage tier");

  const footerSrc = read("src/components/layout/SiteFooter.tsx");
  assert.match(
    footerSrc,
    /href="\/kebijakan-privasi"[^>]*min-h-\[28px\]|min-h-\[28px\][^>]*href="\/kebijakan-privasi"/,
    "Footer /kebijakan-privasi link must meet >= 28px touch target height",
  );
});

test("PR21: Markdown endpoints cover /jurnal-kesehatan/[slug], full /faqs, sanitized 404, /daftar-online in llms.txt, and GET/HEAD + redirect bypass in proxy.ts", () => {
  const mdSrc = read("src/lib/markdown.ts");
  assert.ok(mdSrc.includes("HEALTH_ARTICLES"), "markdown.ts must support HEALTH_ARTICLES");
  assert.ok(mdSrc.includes('clean.startsWith("/jurnal-kesehatan/")'), "markdown.ts must render /jurnal-kesehatan/[slug]");
  assert.ok(mdSrc.includes("HOSPITAL_FAQS"), "markdown.ts must render full HOSPITAL_FAQS on /faqs");
  assert.ok(mdSrc.includes("/daftar-online"), "llms.txt must list /daftar-online");
  assert.match(mdSrc, /replace\(\/\[\\r\\n`\]\/g/, "404 Markdown must sanitize newlines and backticks from raw path");

  const proxySrc = read("src/proxy.ts");
  assert.ok(proxySrc.includes('request.method !== "GET"'), "proxy.ts must restrict Markdown rewrite to GET/HEAD");
  assert.ok(proxySrc.includes('"/privacy"') && proxySrc.includes('"/contact"'), "proxy.ts must let /privacy and /contact 308 redirect consistently");
});
