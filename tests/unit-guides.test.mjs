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

test("All 13 clinical & hospital service guides have comprehensive Indonesian content, citations, educational disclaimers, and clean prose", () => {
  const keys = [
    "persalinan-eracs",
    "obgyn-usg4d",
    "nicu-anak",
    "penyakit-dalam",
    "konseling-laktasi",
    "hay-melinda-antar-obat",
    "baby-newborn-photography",
    "dapur-sehat-jawa",
    "vaksinasi-anak-hamil",
    "lab-radiologi-24jam",
    "skrining-m-nipt-hpv",
    "melinda-voyage",
    "pelatihan-usg-dasar",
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

    // Humanizer-Indonesia prose check: zero em-dashes and zero AI antithesis cliches in body prose
    const prose = [
      ...guide.overviewParagraphs,
      ...guide.clinicalPillars.flatMap((p) => [p.summary, ...p.points]),
      ...guide.faqs.map((f) => f.answer),
      guide.educationalNotice,
    ].join(" ");
    assert.equal(prose.includes("\u2014"), false, `${key} prose must not contain em-dash`);
    assert.equal(/bukan sekadar[\s\S]{0,60}melainkan/i.test(prose), false, `${key} prose must avoid AI antithesis cliche`);
    assert.equal(/bukan berarti/i.test(prose), false, `${key} prose must avoid anticipatory denial cliche`);
  }

  // Verify Melinda Voyage explicitly articulates CSR mission & AKI/AKB correlation
  const voyageText = [
    UNIT_CLINICAL_GUIDES["melinda-voyage"].answerFirstSummary ?? "",
    ...UNIT_CLINICAL_GUIDES["melinda-voyage"].overviewParagraphs,
  ].join(" ");
  assert.match(voyageText, /\bCSR\b/, "melinda-voyage must articulate CSR positioning");
  assert.match(voyageText, /Angka Kematian Ibu/i, "melinda-voyage must explain AKI correlation");
  assert.match(voyageText, /Angka Kematian Bayi/i, "melinda-voyage must explain AKB correlation");

  // Verify slug wiring for all 5 COE mega-menu routes and all 10 enriched MCU/program routes
  assert.equal(getClinicalGuideByCoeSlug("ibu-dan-anak")?.key, "persalinan-eracs");
  assert.equal(getClinicalGuideByCoeSlug("obgyn-fetomaternal")?.key, "obgyn-usg4d");
  assert.equal(getClinicalGuideByCoeSlug("anak-perinatologi")?.key, "nicu-anak");
  assert.equal(getClinicalGuideByCoeSlug("penyakit-dalam")?.key, "penyakit-dalam");
  assert.equal(getClinicalGuideByCoeSlug("laktasi-nutrisi")?.key, "konseling-laktasi");
  assert.equal(getClinicalGuideByMcuSlug("usg-4d-dan-fetomaternal")?.key, "obgyn-usg4d");
  assert.equal(getClinicalGuideByMcuSlug("persalinan-nyaman-eracs-dan-normal")?.key, "persalinan-eracs");
  assert.equal(getClinicalGuideByMcuSlug("hay-melinda-antar-obat")?.key, "hay-melinda-antar-obat");
  assert.equal(getClinicalGuideByMcuSlug("baby-newborn-photography")?.key, "baby-newborn-photography");
  assert.equal(getClinicalGuideByMcuSlug("dapur-sehat-jawa")?.key, "dapur-sehat-jawa");
  assert.equal(getClinicalGuideByMcuSlug("vaksinasi-anak-idai-dan-ibu-hamil")?.key, "vaksinasi-anak-hamil");
  assert.equal(getClinicalGuideByMcuSlug("laboratorium-pk-dan-radiologi-24-jam")?.key, "lab-radiologi-24jam");
  assert.equal(getClinicalGuideByMcuSlug("skrining-genetik-m-nipt-hpv")?.key, "skrining-m-nipt-hpv");
  assert.equal(getClinicalGuideByMcuSlug("melinda-voyage-outreach")?.key, "melinda-voyage");
  assert.equal(getClinicalGuideByMcuSlug("pelatihan-usg-klinis")?.key, "pelatihan-usg-dasar");

  // Verify pages render ClinicalUnitGuide
  assert.match(read("src/app/nest/page.tsx"), /<ClinicalUnitGuide\s+guide=\{UNIT_CLINICAL_GUIDES\["persalinan-eracs"\]\}/);
  assert.match(read("src/app/pusat-unggulan/[slug]/page.tsx"), /<ClinicalUnitGuide\s+guide=\{clinicalGuide\}/);
  assert.match(read("src/app/mcu/paket/[slug]/page.tsx"), /<ClinicalUnitGuide[\s\S]*guide=\{clinicalGuide\}/);
  assert.match(read("src/app/mcu/paket/[slug]/page.tsx"), /hideOutpatientRegistration=\{isProgramOutreach\}/);
});
