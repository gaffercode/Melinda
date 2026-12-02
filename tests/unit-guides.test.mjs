import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  UNIT_CLINICAL_GUIDES,
  getClinicalGuideByCoeSlug,
  getClinicalGuideByMcuSlug,
} from "../src/data/unit-guides.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

test("All 5 flagship service guides have comprehensive Indonesian content, clinical citations, educational disclaimers, and clean prose", () => {
  const keys = [
    "persalinan-eracs",
    "obgyn-usg4d",
    "nicu-anak",
    "penyakit-dalam",
    "konseling-laktasi",
  ];

  for (const key of keys) {
    const guide = UNIT_CLINICAL_GUIDES[key];
    assert.ok(guide, `Missing guide for ${key}`);
    assert.ok(guide.overviewParagraphs.length >= 3, `${key} should have >= 3 overview paragraphs`);
    assert.equal(guide.clinicalPillars.length, 4, `${key} should have 4 clinical pillars`);
    assert.ok(guide.referenceTable.rows.length >= 4, `${key} should have >= 4 reference table rows`);
    assert.ok(guide.faqs.length >= 4, `${key} should have >= 4 FAQs`);
    assert.ok(guide.references.length >= 3, `${key} should cite >= 3 clinical references`);
    assert.match(guide.educationalNotice, /edukasi|edukatif/i, `${key} must state non-diagnostic educational notice`);
    assert.match(guide.educationalNotice, /0354-691016/, `${key} must provide IGD 24 Jam hotline`);

    // Humanizer-Indonesia prose check: zero em-dashes in body prose
    const prose = [
      ...guide.overviewParagraphs,
      ...guide.clinicalPillars.flatMap((p) => [p.summary, ...p.points]),
      ...guide.faqs.map((f) => f.answer),
      guide.educationalNotice,
    ].join(" ");
    assert.equal(prose.includes("\u2014"), false, `${key} prose must not contain em-dash`);
    assert.equal(/bukan sekadar[\s\S]{0,60}melainkan/i.test(prose), false, `${key} prose must avoid AI antithesis cliche`);
  }

  // Verify slug wiring for all 5 mega-menu routes
  assert.equal(getClinicalGuideByCoeSlug("ibu-dan-anak")?.key, "persalinan-eracs");
  assert.equal(getClinicalGuideByCoeSlug("obgyn-fetomaternal")?.key, "obgyn-usg4d");
  assert.equal(getClinicalGuideByCoeSlug("anak-perinatologi")?.key, "nicu-anak");
  assert.equal(getClinicalGuideByCoeSlug("penyakit-dalam")?.key, "penyakit-dalam");
  assert.equal(getClinicalGuideByCoeSlug("laktasi-nutrisi")?.key, "konseling-laktasi");
  assert.equal(getClinicalGuideByMcuSlug("usg-4d-dan-fetomaternal")?.key, "obgyn-usg4d");
  assert.equal(getClinicalGuideByMcuSlug("persalinan-nyaman-eracs-dan-normal")?.key, "persalinan-eracs");

  // Verify pages render ClinicalUnitGuide
  assert.match(read("src/app/nest/page.tsx"), /<ClinicalUnitGuide\s+guide=\{UNIT_CLINICAL_GUIDES\["persalinan-eracs"\]\}/);
  assert.match(read("src/app/pusat-unggulan/[slug]/page.tsx"), /<ClinicalUnitGuide\s+guide=\{clinicalGuide\}/);
  assert.match(read("src/app/mcu/paket/[slug]/page.tsx"), /<ClinicalUnitGuide\s+guide=\{clinicalGuide\}/);
});
