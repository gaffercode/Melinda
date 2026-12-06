import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");

test("Wave A: src/lib/seo.ts defines WhatsApp-safe JPEG OG image (<300 KB), multi-platform favicons, and complete canonical/OG/Twitter metadata builder", () => {
  const seoSrc = read("src/lib/seo.ts");
  assert.ok(seoSrc.includes('DEFAULT_OG_IMAGE = "/media/brand/og-melinda-v2.jpg"'));
  const ogJpgPath = join(ROOT, "public/media/brand/og-melinda-v2.jpg");
  assert.ok(existsSync(ogJpgPath), "WhatsApp-safe og-melinda-v2.jpg must exist on disk");
  assert.ok(statSync(ogJpgPath).size < 300_000, "og-melinda-v2.jpg must stay under WhatsApp 300 KB limit");
  assert.ok(seoSrc.includes('type: "image/jpeg"'), "Default OG image must declare image/jpeg type");
  assert.ok(seoSrc.includes('.endsWith(".webp")'), "WebP detail images must fall back to WhatsApp-safe JPEG OG image");

  for (const asset of [
    "public/favicon.ico",
    "public/site.webmanifest",
    "public/media/brand/favicon-32.png",
    "public/media/brand/favicon-192.png",
    "public/media/brand/favicon-512.png",
    "public/media/brand/apple-touch-icon.png",
  ]) {
    assert.ok(existsSync(join(ROOT, asset)), `${asset} must exist on disk`);
  }

  const layoutSrc = read("src/app/layout.tsx");
  assert.ok(layoutSrc.includes('"/favicon.ico"'), "layout.tsx must declare /favicon.ico");
  assert.ok(layoutSrc.includes("/media/brand/apple-touch-icon.png"), "layout.tsx must declare apple-touch-icon.png");
  assert.ok(layoutSrc.includes('manifest: "/site.webmanifest"'), "layout.tsx must declare site.webmanifest");

  for (const token of [
    "alternates:",
    "canonical:",
    "openGraph:",
    'locale: "id_ID"',
    "twitter:",
    'card: "summary_large_image"',
  ]) {
    assert.ok(seoSrc.includes(token), `src/lib/seo.ts missing ${token}`);
  }
});

test("Wave A: src/lib/schema.ts builds Hospital, WebSite, Physician, MedicalWebPage, NewsArticle, and BreadcrumbList JSON-LD with XSS escaping and zero retired types", () => {
  const schemaSrc = read("src/lib/schema.ts");
  const hospitalsSrc = read("src/data/hospitals.ts");

  assert.ok(hospitalsSrc.includes('email: "hai@melinda.co.id"'), "Official institutional email hai@melinda.co.id must be in HOSPITAL_INFO");
  assert.ok(hospitalsSrc.includes('postalCode: "64121"'), "Official postalCode 64121 must be in HOSPITAL_INFO");
  assert.ok(hospitalsSrc.includes('kemenkesCode: "3571148"'));
  assert.ok(hospitalsSrc.includes('satusehatId: "1000278102"'));

  assert.equal(/siloam/i.test(schemaSrc), false, "JSON-LD helper must not leak Siloam");
  assert.equal(schemaSrc.includes("SearchAction"), false, "Must not emit retired SearchAction");
  assert.equal(schemaSrc.includes("HowTo"), false, "Must not emit retired HowTo");
  assert.equal(schemaSrc.includes("FAQPage"), false, "Must not emit retired FAQPage");
  assert.ok(schemaSrc.includes('replace(/</g, "\\\\u003c")'), "JSON-LD serializer must escape <");

  for (const typeName of [
    '"Hospital"',
    '"MedicalOrganization"',
    '"WebSite"',
    '"Physician"',
    '"MedicalWebPage"',
    '"NewsArticle"',
    '"BreadcrumbList"',
    '"GeoCoordinates"',
    '"OpeningHoursSpecification"',
    '"ContactPoint"',
    "HOSPITAL_INFO.email",
    "knowsAbout",
    "sameAs",
  ]) {
    assert.ok(schemaSrc.includes(typeName), `src/lib/schema.ts missing ${typeName}`);
  }

  const newsSrc = read("src/data/news.ts");
  assert.ok((newsSrc.match(/publishedAtIso:\s*"2026-\d{2}-\d{2}"/g) ?? []).length >= 4, "Local news items must carry ISO publishedAtIso dates");
});

test("Wave A: sitemap.ts excludes noindex, redirecting, and duplicate canonical URLs and emits lastModified", () => {
  const sitemapSrc = read("src/app/sitemap.ts");
  assert.equal(sitemapSrc.includes('"/jadwal-dokter"'), false, "Non-canonical /jadwal-dokter must not be in sitemap");
  assert.equal(sitemapSrc.includes('"/jurnal-kesehatan"'), false, "Redirecting /jurnal-kesehatan must not be in sitemap");
  assert.ok(sitemapSrc.includes("/jurnal-kesehatan/${"), "Published /jurnal-kesehatan/[slug] articles must be included in sitemap");
  assert.ok(sitemapSrc.includes("ibu-dan-anak"), "sitemap.ts must explicitly filter duplicate ibu-dan-anak COE slug");
  assert.ok(sitemapSrc.includes("lastModified"), "sitemap.ts must emit lastModified");

  const beritaSrc = read("src/app/berita/page.tsx");
  assert.equal(/index:\s*false/.test(beritaSrc), false, "/berita must be indexable");
  assert.ok(beritaSrc.includes('path: "/berita"') || beritaSrc.includes('canonical: "/berita"'));

  const homeSrc = read("src/app/page.tsx");
  assert.ok(homeSrc.includes("metadata"), "Homepage must export explicit metadata with canonical /");

  const layoutSrc = read("src/app/layout.tsx");
  assert.ok(layoutSrc.includes("JsonLd"), "Root layout must mount global JSON-LD");
  assert.ok(layoutSrc.includes("openGraph"), "Root layout must provide default OpenGraph metadata");
});

test("Wave B: RFC 9110 Accept: text/markdown negotiation parser handles browser vs agent headers", async () => {
  const { prefersMarkdown } = await import("../src/lib/accept-markdown.ts");

  assert.equal(prefersMarkdown("text/markdown"), true);
  assert.equal(prefersMarkdown("text/markdown, text/html;q=0.5"), true);
  assert.equal(prefersMarkdown("text/markdown;q=0.9, text/html;q=0.8"), true);
  assert.equal(prefersMarkdown("text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"), false);
  assert.equal(prefersMarkdown("text/html;q=1.0, text/markdown;q=0.5"), false);
  assert.equal(prefersMarkdown("*/*"), false);
  assert.equal(prefersMarkdown(null), false);

  const mdSrc = read("src/lib/markdown.ts");
  assert.ok(mdSrc.includes("## When to Use This Site"), "llms.txt generator must include when-to-use section");
  assert.ok(mdSrc.includes("HOSPITAL_INFO.email"), "llms.txt/markdown must include official institutional email");
  assert.ok(mdSrc.includes("status: 404"), "renderRouteMarkdown must return true 404 status for unknown paths");
  assert.ok(mdSrc.includes("/llms.txt") && mdSrc.includes("/sitemap.xml"), "404 Markdown must link llms.txt and sitemap.xml");
});

test("Wave B: proxy.ts, robots.txt route, llms.txt route, privacy/contact trust anchors, and next.config.ts security headers", () => {
  assert.ok(existsSync(join(ROOT, "src/proxy.ts")), "Next.js 16 src/proxy.ts must exist");
  const proxySrc = read("src/proxy.ts");
  assert.match(proxySrc, /export function proxy/);
  assert.ok(proxySrc.includes("/api/markdown"));
  assert.ok(proxySrc.includes("Vary"));

  assert.ok(existsSync(join(ROOT, "src/app/llms.txt/route.ts")), "src/app/llms.txt/route.ts must exist");
  assert.ok(existsSync(join(ROOT, "src/app/api/markdown/route.ts")), "src/app/api/markdown/route.ts must exist");
  assert.ok(existsSync(join(ROOT, "src/app/robots.txt/route.ts")), "src/app/robots.txt/route.ts must exist");

  const robotsSrc = read("src/app/robots.txt/route.ts");
  for (const token of [
    "OAI-SearchBot",
    "Claude-SearchBot",
    "PerplexityBot",
    "Googlebot",
    "GPTBot",
    "ClaudeBot",
    "Google-Extended",
    "Applebot-Extended",
    "CCBot",
    "Content-Signal: search=yes, ai-input=yes, ai-train=no",
    "Sitemap:",
    "/sitemap.xml",
  ]) {
    assert.ok(robotsSrc.includes(token), `robots.txt route missing ${token}`);
  }

  assert.ok(existsSync(join(ROOT, "src/app/kebijakan-privasi/page.tsx")));
  assert.ok(existsSync(join(ROOT, "src/app/privacy/page.tsx")));
  assert.ok(existsSync(join(ROOT, "src/app/contact/page.tsx")));

  const nextCfg = read("next.config.ts");
  assert.ok(nextCfg.includes("async headers()"), "next.config.ts must define async headers()");
  for (const h of [
    "Strict-Transport-Security",
    "includeSubDomains",
    "X-Content-Type-Options",
    "X-Frame-Options",
    "Referrer-Policy",
    "Permissions-Policy",
    "Content-Security-Policy",
  ]) {
    assert.ok(nextCfg.includes(h), `next.config.ts headers missing ${h}`);
  }
  assert.equal(
    nextCfg.includes('source: "/blog-post", destination: "/jurnal-kesehatan"'),
    false,
    "/blog-post must redirect directly without 2-hop chain",
  );
});

test("Wave C: GEO answer-first summaries, E-E-A-T reviewer stamps on ClinicalUnitGuide, and official identity facts on /tentang-kami & /bpjs", async () => {
  const { UNIT_CLINICAL_GUIDES } = await import("../src/data/unit-guides.ts");
  for (const key of ["persalinan-eracs", "obgyn-usg4d", "nicu-anak", "penyakit-dalam", "konseling-laktasi"]) {
    const g = UNIT_CLINICAL_GUIDES[key];
    assert.ok(g.answerFirstSummary && g.answerFirstSummary.length >= 120, `${key} needs answerFirstSummary`);
    assert.ok(g.reviewedBy && g.reviewedBy.length >= 10, `${key} needs reviewedBy`);
    assert.match(g.lastReviewedIso ?? "", /^\d{4}-\d{2}-\d{2}$/, `${key} needs ISO lastReviewedIso`);
  }

  const guideComp = read("src/components/hospital/ClinicalUnitGuide.tsx");
  assert.ok(guideComp.includes("guide.answerFirstSummary"), "ClinicalUnitGuide must render answerFirstSummary");
  assert.ok(guideComp.includes("guide.reviewedBy"), "ClinicalUnitGuide must render reviewedBy");

  const bpjsSrc = read("src/app/bpjs/page.tsx");
  assert.ok(bpjsSrc.includes("Apakah RSIA Melinda"), "/bpjs must include answer-first BPJS Q&A lead");

  const aboutSrc = read("src/app/tentang-kami/page.tsx");
  assert.ok(aboutSrc.includes("HOSPITAL_INFO.kemenkesCode"), "/tentang-kami must display official Kemenkes code");
  assert.ok(aboutSrc.includes("HOSPITAL_INFO.satusehatId"), "/tentang-kami must display official SATUSEHAT ID");
});

test("Wave D: Mobile CWV Three.js desktop-only guard, eager first doctor image, accessible footer headings/privacy link, and calculator ARIA", () => {
  const tier = read("src/webgl/tier.ts");
  assert.match(tier, /env\.width <= 1023/, "mobile viewports must get the lite stage tier, not the full one");
  assert.match(read("src/components/webgl/StageCanvas.tsx"), /requestIdleCallback/, "three.js must boot only after load + idle");

  const footerSrc = read("src/components/layout/SiteFooter.tsx");
  assert.doesNotMatch(footerSrc, /<h4\b/, "SiteFooter must not skip heading levels to <h4>");
  assert.ok(footerSrc.includes("/kebijakan-privasi"), "SiteFooter must link to /kebijakan-privasi");
  assert.ok(footerSrc.includes("HOSPITAL_INFO.email"), "SiteFooter must show official institutional email");
  assert.equal(footerSrc.includes("Lihat Lebih Banyak"), false, "Pre-footer institutional summary must not repeat in SiteFooter");
  assert.equal(footerSrc.includes("PT. Adianda Melinda Putri Iskandar"), false, "Pre-footer institutional summary belongs on homepage only");

  const profileSrc = read("src/components/home/sections/HomepageProfileSection.tsx");
  assert.ok(profileSrc.includes("Profil Singkat RSIA Melinda DHAI Kediri"), "Homepage profile section must carry a clear institutional title");
  assert.ok(profileSrc.includes("HOSPITAL_INFO.bedSummary.totalBeds"), "Homepage profile section must interpolate SSOT bed count");

  const headerSrc = read("src/components/layout/TopBarAndHeader.tsx");
  assert.ok(!headerSrc.includes("setLocale"), "TopBarAndHeader must not wire a language toggle (site is Indonesian-only)");
  assert.ok(!headerSrc.includes("Ubah Bahasa"), "TopBarAndHeader must not render the language toggle button");
  const tsxFiles = [];
  const walk = (dir) => {
    for (const entry of readdirSync(join(ROOT, dir), { withFileTypes: true })) {
      const rel = `${dir}/${entry.name}`;
      if (entry.isDirectory()) walk(rel);
      else if (entry.name.endsWith(".tsx")) tsxFiles.push(rel);
    }
  };
  walk("src");
  for (const file of tsxFiles) {
    const src = read(file);
    assert.ok(!/\bisEn\b/.test(src), `${file} must not branch on isEn (Indonesian-only)`);
    assert.ok(!src.includes("locale ==="), `${file} must not branch on locale (Indonesian-only)`);
  }

  const homeSrc = read("src/components/home/MelindaHomepageExact.tsx");
  assert.ok(homeSrc.includes("<MaternalCalculatorSection"), "MelindaHomepageExact.tsx must wire <MaternalCalculatorSection");
  const calcSrc = read("src/components/home/sections/MaternalCalculatorSection.tsx");
  assert.ok(calcSrc.includes("<fieldset"), "#healthCalculator selector rows must use semantic <fieldset>");
  assert.ok(calcSrc.includes("aria-pressed={active}"), "#healthCalculator buttons must expose aria-pressed");

  const modalSrc = read("src/components/layout/FloatingAndModals.tsx");
  assert.equal(modalSrc.includes('useState("2026-12-02")'), false, "Booking visitDate must not be hardcoded to 2026-12-02");

  const docCardSrc = read("src/components/hospital/DoctorCard.tsx");
  assert.ok(docCardSrc.includes("priority"), "DoctorCard must support eager priority loading for first above-the-fold card");
});

test("Review Fix Pass: strict Schema.org Hospital/Physician validity, non-MD Person typing, E-E-A-T parity, Vercel Vary: Accept, WCAG contrast, and prod CSP", () => {
  const schemaSrc = read("src/lib/schema.ts");
  assert.equal(schemaSrc.includes("numberOfBeds"), false, "Hospital schema must not emit BedDetails-only numberOfBeds");
  for (const invalidEnum of ['"Obstetrics"', '"Gynecology"', '"Neonatology"', '"InternalMedicine"']) {
    assert.equal(schemaSrc.includes(invalidEnum), false, `Invalid MedicalSpecialty enum ${invalidEnum} must not be emitted`);
  }
  assert.ok(schemaSrc.includes("https://schema.org/Obstetric"), "Must use valid Schema.org MedicalSpecialty URIs");
  assert.equal(schemaSrc.includes("alumniOf"), false, "Must not map non-school education/committee strings into alumniOf EducationalOrganization");
  assert.ok(schemaSrc.includes("hospitalAffiliation"), "Physician schema must declare hospitalAffiliation");
  assert.ok(schemaSrc.includes('doctor.poli === "Laktasi"'), "Non-MD lactation counselor must not be typed as Physician");

  const seoSrc = read("src/lib/seo.ts");
  assert.ok(seoSrc.includes("imagePath === DEFAULT_OG_IMAGE"), "1200x630 OG dimensions must only apply to DEFAULT_OG_IMAGE");

  const coePage = read("src/app/pusat-unggulan/[slug]/page.tsx");
  assert.ok(coePage.includes("clinicalGuide?.reviewedBy"), "COE page JSON-LD must forward clinicalGuide.reviewedBy");
  assert.ok(coePage.includes("clinicalGuide?.lastReviewedIso"), "COE page JSON-LD must forward clinicalGuide.lastReviewedIso");

  const mcuPage = read("src/app/mcu/paket/[slug]/page.tsx");
  assert.ok(mcuPage.includes("clinicalGuide?.reviewedBy"), "MCU page JSON-LD must forward clinicalGuide.reviewedBy");

  const footerSrc = read("src/components/layout/SiteFooter.tsx");
  assert.ok(footerSrc.includes("text-[#fff2e2]"), "Footer IGD hotline must use WCAG AA >= 4.5:1 contrast color on dark teal");
  assert.ok(footerSrc.includes("Architected &amp; Designed by"), "Footer must include executive English creator credit");
  assert.ok(footerSrc.includes("dr. Ferdi Iskandar"), "Footer credit must name dr. Ferdi Iskandar");
  assert.ok(footerSrc.includes("Sentra Artificial Intelligence"), "Footer credit must name Sentra Artificial Intelligence");
  assert.ok(footerSrc.includes('lang="en"'), "English footer credit must declare lang='en' for assistive technologies");
  for (const regToken of [
    "HOSPITAL_INFO.kemenkesCode",
    "HOSPITAL_INFO.satusehatId",
    "HOSPITAL_INFO.skMenkumham",
    "UU No. 17/2023 tentang Kesehatan",
    "UU No. 27/2022 (UU PDP)",
    "Permenkes No. 24/2022 (RME)",
    "Standar KRIS BPJS Kesehatan",
  ]) {
    assert.ok(footerSrc.includes(regToken), `SiteFooter.tsx must include regulatory token: ${regToken}`);
  }

  const nextCfg = read("next.config.ts");
  assert.ok(nextCfg.includes("object-src 'none'"), "CSP must include object-src 'none'");
  assert.equal(
    nextCfg.includes('key: "Vary"'),
    false,
    "next.config.ts must not attach global Vary: Accept to static assets; vercel.json scopes it to page routes",
  );

  assert.ok(existsSync(join(ROOT, "vercel.json")), "vercel.json must exist to preserve Vary: Accept on HTML page responses at the CDN edge");
  const vercelJson = JSON.parse(read("vercel.json"));
  assert.ok(Array.isArray(vercelJson.headers) && vercelJson.headers.length >= 1, "vercel.json must configure page Vary: Accept headers");
});
