import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { registerHooks } from "node:module";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const base = join(ROOT, "src", specifier.slice(2));
      for (const candidate of [base, `${base}.ts`, `${base}.tsx`, join(base, "index.ts")]) {
        if (existsSync(candidate)) {
          return nextResolve(pathToFileURL(candidate).href, context);
        }
      }
    }
    if (
      (specifier.startsWith("./") || specifier.startsWith("../")) &&
      context.parentURL?.startsWith("file:") &&
      !/\.[a-z0-9]+$/i.test(specifier)
    ) {
      const parentDir = dirname(fileURLToPath(context.parentURL));
      const base = join(parentDir, specifier);
      for (const candidate of [`${base}.ts`, `${base}.tsx`, join(base, "index.ts")]) {
        if (existsSync(candidate)) {
          return nextResolve(pathToFileURL(candidate).href, context);
        }
      }
    }
    return nextResolve(specifier, context);
  },
});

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

test("SEO/GEO Audit Pass: entity disambiguation, linked E-E-A-T graph, 13/13 guides, deduplicated llms.txt + llms-full.txt, metadata clamping, static caching, and image dimensions", async () => {
  const { clampMetaDescription, buildSeoTitle } = await import("../src/lib/seo.ts");
  const {
    buildHospitalAndWebsiteGraph,
    buildMedicalWebPageSchema,
  } = await import("../src/lib/schema.ts");
  const {
    renderLlmsTxt,
    renderLlmsFullTxt,
    renderRouteMarkdown,
  } = await import("../src/lib/markdown.ts");
  const {
    UNIT_CLINICAL_GUIDES,
    getClinicalGuideByCoeSlug,
    getClinicalGuideByMcuSlug,
  } = await import("../src/data/unit-guides.ts");
  const { DOCTORS } = await import("../src/data/doctors.ts");
  const { MCU_PACKAGES } = await import("../src/data/mcu.ts");
  const { MELINDA_NEWS } = await import("../src/data/news.ts");

  // 1. Metadata helpers: clean word-boundary clamping & zero brand duplication
  const clamped = clampMetaDescription(
    "Dokter spesialis kebidanan dan kandungan serta Ketua Komite Medik RSIA Melinda DHAI Kediri. Fokus praktiknya meliputi kontrol kehamilan, USG, kehamilan berisiko tinggi, dan persalinan.",
  );
  assert.ok(clamped.length <= 158, `Clamped description must be <= 158 chars, got ${clamped.length}`);
  assert.equal(clamped.includes("ber…"), false, "Description must clamp on word boundaries, never mid-word");

  for (const pkg of MCU_PACKAGES) {
    const t = buildSeoTitle(pkg.title);
    assert.ok(t.length <= 60, `MCU title "${t}" exceeds 60 chars (${t.length})`);
    assert.equal((t.match(/RSIA Melinda/gi) ?? []).length <= 1, true, `Brand duplicated in MCU title: ${t}`);
  }
  for (const news of MELINDA_NEWS) {
    const t = buildSeoTitle(news.title);
    assert.ok(t.length <= 60, `News title "${t}" exceeds 60 chars (${t.length})`);
    assert.equal((t.match(/RSIA Melinda/gi) ?? []).length <= 1, true, `Brand duplicated in news title: ${t}`);
  }

  // 2. Hospital + Director Knowledge Graph & Entity Disambiguation
  const graph = buildHospitalAndWebsiteGraph()["@graph"];
  assert.ok(Array.isArray(graph), "Global JSON-LD must emit @graph");
  const hospital = graph.find((n) => Array.isArray(n["@type"]) && n["@type"].includes("Hospital"));
  const director = graph.find((n) => n["@type"] === "Person" && String(n["@id"]).endsWith("#director"));
  assert.ok(hospital, "Hospital node must exist in @graph");
  assert.ok(director, "Director Person node must exist in @graph");
  assert.ok(
    typeof hospital.disambiguatingDescription === "string" &&
      hospital.disambiguatingDescription.includes("Bandung"),
    "Hospital schema must include disambiguatingDescription distinguishing Kediri from Bandung",
  );
  assert.ok(Array.isArray(hospital.identifier) && hospital.identifier.length === 2, "Hospital identifier must include Kemenkes and SATUSEHAT");
  assert.ok(Array.isArray(hospital.areaServed) && hospital.areaServed.length >= 3, "Hospital must declare areaServed");
  assert.ok(Array.isArray(hospital.availableService) && hospital.availableService.length >= 5, "Hospital must declare availableService");
  assert.equal(
    hospital.sameAs.some((u) => String(u).includes("maps.google.com/?q=")),
    false,
    "Hospital sameAs must not include generic Google Maps search query URL",
  );
  assert.ok(
    Array.isArray(director.sameAs) && director.sameAs.includes("https://ferdiiskandar.com"),
    "Director node must link sameAs to https://ferdiiskandar.com",
  );

  // 3. MedicalWebPage @id linking & Organization typing for team groups
  const mwp = buildMedicalWebPageSchema({
    path: "/mcu/paket/melinda-voyage-outreach",
    name: "Melinda Voyage",
    description: "Program CSR USG bergerak",
    authorName: "dr. Ferdi Iskandar, S.H., M.Kn",
    reviewedByName: "Andreanti Dewi Anggraeni, S.E., M.M. & Tim Klinis RSIA Melinda",
  });
  assert.equal(mwp.author["@id"], "https://melinda.co.id/tentang-kami#director");
  assert.ok(Array.isArray(mwp.reviewedBy) && mwp.reviewedBy.length === 2);
  assert.equal(mwp.reviewedBy[0]["@id"], "https://melinda.co.id/dokter/andreanti-laktasi#person");
  assert.equal(mwp.reviewedBy[1]["@type"], "Organization", "Team group reviewer must be Organization, not Person");

  // 4. All 13 clinical guides carry E-E-A-T metadata + COE/MCU mappings
  const guides = Object.values(UNIT_CLINICAL_GUIDES);
  assert.equal(guides.length, 13, "Expected all 13 clinical guides");
  for (const g of guides) {
    assert.ok(g.answerFirstSummary && g.answerFirstSummary.length >= 120, `${g.key} missing answerFirstSummary`);
    assert.ok(g.reviewedBy && g.reviewedBy.length >= 10, `${g.key} missing reviewedBy`);
    assert.match(g.lastReviewedIso ?? "", /^\d{4}-\d{2}-\d{2}$/, `${g.key} missing ISO lastReviewedIso`);
  }
  assert.ok(getClinicalGuideByCoeSlug("diagnostik-nipt"), "diagnostik-nipt COE must map to a clinical guide");
  assert.ok(getClinicalGuideByMcuSlug("mcu-primecare-penyakit-dalam"), "mcu-primecare-penyakit-dalam must map to a clinical guide");
  assert.ok(getClinicalGuideByMcuSlug("mcu-prakonsepsi-komorbid-maternal"), "mcu-prakonsepsi-komorbid-maternal must map to a clinical guide");

  // 5. llms.txt zero duplicate URLs, complete coverage, llms-full.txt & enriched Markdown
  const llms = renderLlmsTxt(DOCTORS, MELINDA_NEWS);
  const llmsUrls = [...llms.matchAll(/\(https:\/\/melinda\.co\.id[^\s)]+\)/g)].map((m) => m[0]);
  assert.equal(llmsUrls.length, new Set(llmsUrls).size, "llms.txt must have zero duplicate internal URLs");
  assert.ok(llms.includes("Entity disambiguation:"), "llms.txt must include entity disambiguation");
  assert.ok(llms.includes("## Berita Melinda"), "llms.txt must include Berita Melinda links");
  assert.ok(llms.includes("## Unit & Fasilitas Rumah Sakit"), "llms.txt must include hospital facility links");
  assert.ok(existsSync(join(ROOT, "src/app/llms-full.txt/route.ts")), "src/app/llms-full.txt/route.ts must exist");
  const llmsFull = renderLlmsFullTxt(DOCTORS, MELINDA_NEWS);
  assert.ok(llmsFull.includes("### Jadwal Tim Medis") && llmsFull.includes("### Ringkasan Panduan Klinis Utama"));
  assert.ok(llmsFull.includes("Private Clinic") && llmsFull.includes("Dengan Perjanjian"), "llms-full.txt must preserve appointment-only clinic status");

  const voyageMd = renderRouteMarkdown("/mcu/paket/melinda-voyage-outreach", { doctors: DOCTORS, news: MELINDA_NEWS });
  assert.equal(voyageMd.status, 200);
  assert.ok(voyageMd.body.includes("## Ringkasan Klinis Singkat"), "MCU Markdown must include ClinicalUnitGuide summary");
  assert.ok(voyageMd.body.includes("World Health Organization"), "MCU Markdown must include clinical references");
  assert.ok(
    voyageMd.body.includes(UNIT_CLINICAL_GUIDES["melinda-voyage"].referenceTable.caption),
    "Clinical guide Markdown must include table interpretation caption",
  );
  assert.ok(
    voyageMd.body.includes(UNIT_CLINICAL_GUIDES["melinda-voyage"].educationalNotice),
    "Clinical guide Markdown must include non-diagnostic educational notice",
  );

  const hayMd = renderRouteMarkdown("/mcu/paket/hay-melinda-antar-obat", { doctors: DOCTORS, news: MELINDA_NEWS });
  assert.ok(hayMd.body.includes(UNIT_CLINICAL_GUIDES["hay-melinda-antar-obat"].educationalNotice));
  const hayMwp = buildMedicalWebPageSchema({
    path: "/mcu/paket/hay-melinda-antar-obat",
    name: "Hay Melinda",
    description: "Antar obat",
    reviewedByName: UNIT_CLINICAL_GUIDES["hay-melinda-antar-obat"].reviewedBy,
  });
  assert.equal(
    hayMwp.reviewedBy[0].jobTitle,
    "Direktur Utama RSIA Melinda DHAI Kediri",
    "Director jobTitle must stay consistent across #director nodes",
  );

  // 6. No duplicate BreadcrumbList on /jurnal-kesehatan/[slug] + static rendering on core pages
  const articlePageSrc = read("src/app/jurnal-kesehatan/[slug]/page.tsx");
  assert.equal(articlePageSrc.includes("buildBreadcrumbSchema"), false, "Article page must not duplicate EditorialPageHeader BreadcrumbList");
  assert.ok(articlePageSrc.includes("<time dateTime={article.lastReviewedIso}>"), "Article page must emit semantic <time>");
  assert.ok(articlePageSrc.includes("alt={article.title}"), "Article hero BlogBanner must carry descriptive alt text");

  for (const staticRoute of [
    "src/app/page.tsx",
    "src/app/cari-dokter/page.tsx",
    "src/app/mcu/page.tsx",
    "src/app/rumah-sakit/page.tsx",
  ]) {
    assert.equal(
      read(staticRoute).includes("searchParams"),
      false,
      `${staticRoute} must not await searchParams server-side (preserves static/ISR caching and bfcache)`,
    );
  }

  // 7. Clean technical headers, contact NAP, zero <h4> in header mega menu, and 0 <img> missing width/height
  const nextCfgSrc = read("next.config.ts");
  assert.ok(nextCfgSrc.includes("poweredByHeader: false"), "next.config.ts must disable X-Powered-By header");
  assert.ok(
    nextCfgSrc.includes('source: "/media/:path*"') && nextCfgSrc.includes("max-age=604800"),
    "next.config.ts must configure 7-day Cache-Control for /media/* assets",
  );
  assert.ok(
    read("src/components/home/sections/HomepageJournalSection.tsx").includes("alt={`Ilustrasi"),
    "Homepage journal cards must pass descriptive visual alt text to BlogBanner",
  );
  assert.ok(read("src/app/hubungi-kami/page.tsx").includes("HOSPITAL_INFO.email"), "/hubungi-kami must display official email");
  assert.doesNotMatch(read("src/components/layout/header/HeaderMegaMenuPanels.tsx"), /<h4\b/, "HeaderMegaMenuPanels must not skip to <h4>");

  const missingImgDims = [];
  const walkTsx = (dir) => {
    for (const entry of readdirSync(join(ROOT, dir), { withFileTypes: true })) {
      const rel = `${dir}/${entry.name}`;
      if (entry.isDirectory()) walkTsx(rel);
      else if (entry.name.endsWith(".tsx")) {
        const src = read(rel);
        for (const m of src.matchAll(/<img\b[^>]*>/g)) {
          const tag = m[0];
          if (!(/\bwidth\s*=/.test(tag) && /\bheight\s*=/.test(tag))) {
            missingImgDims.push(rel);
          }
        }
      }
    }
  };
  walkTsx("src");
  assert.deepEqual(missingImgDims, [], `Found <img> tags missing width/height in: ${missingImgDims.join(", ")}`);
});

test("Analytics, Vercel Telemetry & IndexNow: Zero-PII GA4 conversion classifier, strict CSP & privacy parity, Vercel prod gating, and protected IndexNow endpoint", async () => {
  const {
    parseGaMeasurementId,
    sanitizeAnalyticsPath,
    sanitizeAnalyticsUrl,
    classifyConversionClick,
  } = await import("../src/lib/analytics.ts");
  const {
    isValidIndexNowKey,
    getIndexNowKeyPath,
    matchesIndexNowKeyPath,
    verifyBearerToken,
    sanitizeIndexNowUrls,
    buildIndexNowPayload,
  } = await import("../src/lib/indexnow.ts");
  const { SERVER_ONLY } = await import("../scripts/deploy-dry-run.mjs");

  // 1. GA4 Measurement ID validation & Zero-PII path sanitization
  assert.equal(parseGaMeasurementId("G-ABCD123456"), "G-ABCD123456");
  assert.equal(parseGaMeasurementId("  G-9XYZ8877  "), "G-9XYZ8877");
  assert.equal(parseGaMeasurementId("G-123';alert(1)//"), null);
  assert.equal(parseGaMeasurementId(""), null);
  assert.equal(sanitizeAnalyticsPath("/cari-dokter?q=NamaPasien&nik=123#top"), "/cari-dokter");
  assert.equal(
    sanitizeAnalyticsUrl("https://melinda.co.id/cari-dokter?q=dr+dibya&phone=08123#hasil"),
    "https://melinda.co.id/cari-dokter",
  );

  // 2. Conversion click classification (Zero PII, hospital endpoints only)
  assert.equal(classifyConversionClick({ href: "tel:+62354691016" }), "click_igd_24jam");
  assert.equal(
    classifyConversionClick({ href: "https://api.whatsapp.com/send?phone=628113650101&text=NamaPasienRahasia" }),
    "click_whatsapp_admission",
  );
  assert.equal(classifyConversionClick({ href: "https://melindaos.app/rujukan" }), "click_rujukan_cepat");
  assert.equal(classifyConversionClick({ href: "/rujukan-cepat" }), "click_rujukan_cepat");
  assert.equal(classifyConversionClick({ href: "/daftar-online" }), "click_daftar_online");
  assert.equal(classifyConversionClick({ hasBookingTrigger: true }), "click_daftar_online");
  assert.equal(classifyConversionClick({ hasMelindaLauncher: true }), "open_melinda_chat");
  assert.equal(classifyConversionClick({ href: "https://api.whatsapp.com/send?phone=628000000000" }), null);

  // 3. IndexNow key, bearer verification, and same-host URL guard
  assert.equal(isValidIndexNowKey("a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6"), true);
  assert.equal(isValidIndexNowKey("short"), false);
  assert.equal(isValidIndexNowKey("bad key with spaces"), false);

  assert.equal(verifyBearerToken("Bearer secret-token-123", "secret-token-123"), true);
  assert.equal(verifyBearerToken("Bearer wrong-token-123", "secret-token-123"), false);
  assert.equal(verifyBearerToken("Basic secret-token-123", "secret-token-123"), false);
  assert.equal(verifyBearerToken(null, "secret-token-123"), false);

  const sanitized = sanitizeIndexNowUrls([
    "https://melinda.co.id/",
    "https://melinda.co.id/tentang-kami#sambutan",
    "/cari-dokter",
    "/cari-dokter",
    "https://melinda.co.id/api/melinda-chat",
    "https://evil.example.com/phish",
  ]);
  assert.deepEqual(sanitized, [
    "https://melinda.co.id",
    "https://melinda.co.id/tentang-kami",
    "https://melinda.co.id/cari-dokter",
  ]);

  const testKey = "a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6";
  assert.equal(getIndexNowKeyPath(testKey), `/${testKey}.txt`);
  assert.equal(matchesIndexNowKeyPath(`/${testKey}.txt`, testKey), true);
  assert.equal(matchesIndexNowKeyPath("/indexnow-key.txt", testKey), false);
  assert.equal(matchesIndexNowKeyPath(`/${testKey}.txt`, undefined), false);

  const payload = buildIndexNowPayload(testKey, ["/nest"]);
  assert.equal(payload.host, "melinda.co.id");
  assert.equal(payload.keyLocation, `https://melinda.co.id/${testKey}.txt`);
  assert.deepEqual(payload.urlList, ["https://melinda.co.id/nest"]);

  // 4. Wiring, CSP, Privacy UU PDP disclosure, and server-only secret guards
  assert.ok(SERVER_ONLY.includes("INDEXNOW_KEY") && SERVER_ONLY.includes("INDEXNOW_ADMIN_TOKEN"));
  assert.equal(
    existsSync(join(ROOT, "src/app/indexnow-key.txt/route.ts")),
    false,
    "Must not expose IndexNow key at a predictable fixed path",
  );
  assert.ok(existsSync(join(ROOT, "src/app/api/indexnow/route.ts")));
  assert.equal(
    read("src/app/api/indexnow/route.ts").includes("keyLocation: payload.keyLocation"),
    false,
    "POST /api/indexnow must not echo secret keyLocation in JSON response",
  );
  assert.ok(read("src/proxy.ts").includes("matchesIndexNowKeyPath"), "proxy.ts must verify unguessable /<key>.txt path");
  assert.ok(read("src/app/layout.tsx").includes("<SiteTelemetry"));
  assert.ok(read("src/app/layout.tsx").includes('process.env.VERCEL === "1"'));

  const nextCfg = read("next.config.ts");
  assert.ok(nextCfg.includes("https://www.googletagmanager.com"), "CSP must allow GA4 loader");
  assert.ok(nextCfg.includes("https://www.google-analytics.com"), "CSP must allow GA4 collection");
  assert.ok(nextCfg.includes("https://vitals.vercel-insights.com"), "CSP must allow Vercel Speed Insights");

  const privacySrc = read("src/app/kebijakan-privasi/page.tsx");
  assert.ok(privacySrc.includes("Google Analytics 4") && privacySrc.includes("Vercel Web Analytics"));
  const telemetrySrc = read("src/components/analytics/SiteTelemetry.tsx");
  assert.ok(telemetrySrc.includes("send_page_view:false"), "GA4 must disable auto page_view to prevent query string PII capture");
  assert.ok(telemetrySrc.includes("trackPageView(pathname)"), "GA4 must emit sanitized pathname-only page views");
  assert.ok(telemetrySrc.includes("sanitizeAnalyticsUrl(event.url)"), "Vercel telemetry must strip query strings via beforeSend");
  assert.ok(telemetrySrc.includes("stopImmediatePropagation"), "SiteTelemetry must block GA4 outbound capture of WhatsApp ?text= links");
  assert.ok(telemetrySrc.includes("allow_ad_personalization_signals:false"), "GA4 must disable ad personalization");
  assert.ok(telemetrySrc.includes("allow_google_signals:false"), "GA4 must disable Google Signals");
  assert.ok(read("src/components/layout/FloatingAndModals.tsx").includes("handlePiiSafeWhatsAppClick"));
  assert.ok(read("src/components/layout/MelindaChatWidget.tsx").includes("handlePiiSafeWhatsAppClick"));
});
