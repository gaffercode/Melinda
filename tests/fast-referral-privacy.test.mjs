import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { join } from "node:path";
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
    return nextResolve(specifier, context);
  },
});

test("FastReferralClient enforces pre-input privacy disclosure, data minimization, and explicit authorization gate", () => {
  const src = read("src/components/hospital/FastReferralClient.tsx");

  // Guardrail: never hardcode melindaos.app in TSX
  assert.equal(src.includes("melindaos.app"), false, "FastReferralClient must never hardcode melindaos.app");
  assert.ok(src.includes("HOSPITAL_INFO.referralSheetUrl"), "Disclosure must reference HOSPITAL_INFO.referralSheetUrl");

  // Pre-input disclosure box appears BEFORE the input grid
  const disclosureIdx = src.indexOf('id="ref-privacy-disclosure"');
  const firstInputIdx = src.indexOf('id="ref-sender"');
  assert.ok(disclosureIdx > -1, "Missing #ref-privacy-disclosure box");
  assert.ok(firstInputIdx > disclosureIdx, "#ref-privacy-disclosure must appear before form inputs");

  for (const token of [
    "Zero Server PII",
    "api.whatsapp.com",
    "HOSPITAL_INFO.whatsappDisplay",
    "HOSPITAL_INFO.admissionPhone",
    "HOSPITAL_INFO.admissionTelHref",
    'href="/kebijakan-privasi"',
    "BUKAN",
  ]) {
    assert.ok(src.includes(token), `FastReferralClient disclosure missing token: ${token}`);
  }

  // Data minimization: initial-only label, placeholder, maxLengths, >= 1 length, autoComplete="off", zero name= attributes
  assert.ok(src.includes("Inisial / Kode Pasien (Tanpa Nama Lengkap / NIK) *"));
  assert.ok(src.includes('placeholder="Contoh: Ny. R / By. Ny. S"'));
  assert.match(src, /patientName\.trim\(\)\.length\s*>=\s*1/);
  assert.ok(src.includes("maxLength={40}"), "#ref-patient must set maxLength={40}");
  assert.ok(src.includes("maxLength={80}"), "#ref-gestation must set maxLength={80}");
  assert.ok(src.includes("maxLength={500}"), "#ref-summary must set maxLength={500}");
  assert.doesNotMatch(src, /<(?:input|textarea)[^>]*\bname=/, "Sensitive inputs must not set name= attributes");

  for (const fieldId of [
    "ref-sender",
    "ref-facility",
    "ref-phone",
    "ref-patient",
    "ref-gestation",
    "ref-summary",
  ]) {
    const fieldBlock = src.match(new RegExp(`id="${fieldId}"[\\s\\S]*?/>`));
    assert.ok(fieldBlock, `Missing field #${fieldId}`);
    assert.ok(fieldBlock[0].includes('autoComplete="off"'), `#${fieldId} must set autoComplete="off"`);
  }

  // Explicit helper notes forbidding full name, NIK, medical record number, full address
  assert.ok(src.includes("nama lengkap"), "Must warn against nama lengkap");
  assert.ok(src.includes("NIK"), "Must warn against NIK");
  assert.ok(src.includes("No. Rekam Medis"), "Must warn against No. Rekam Medis");
  assert.ok(src.includes("alamat lengkap"), "Must warn against alamat lengkap");

  // Mandatory authorization checkbox + state + isReady + guard + post-open reset
  assert.match(src, /const \[authorizationConfirmed,\s*setAuthorizationConfirmed\]\s*=\s*useState\(false\)/);
  assert.match(src, /const isReady\s*=[\s\S]*?authorizationConfirmed;/);
  assert.match(src, /if \(!isReady \|\| !authorizationConfirmed\) return;/);
  assert.match(src, /window\.open\([\s\S]*?\);\s*setAuthorizationConfirmed\(false\);/);

  assert.ok(src.includes('htmlFor="ref-auth-consent"'));
  assert.ok(src.includes("min-h-[44px]"));
  assert.ok(src.includes('id="ref-auth-consent"'));
  assert.ok(src.includes('aria-describedby="ref-privacy-disclosure"'));
  assert.ok(src.includes("bg-[#f6fbfb]"));
  assert.ok(src.includes("text-[#0f172a]"));
});

test("Rujukan Cepat page, Kebijakan Privasi page, and FloatingAndModals align with F1 privacy controls", () => {
  const rujukanPage = read("src/app/rujukan-cepat/page.tsx");
  assert.equal(rujukanPage.includes("melindaos.app"), false, "rujukan-cepat page must not hardcode melindaos.app");
  assert.ok(rujukanPage.includes("HOSPITAL_INFO.referralSheetUrl"));
  assert.ok(rujukanPage.includes("Jalur Utama Resmi — Lembar Rujukan Pasien"));
  assert.ok(
    rujukanPage.includes(
      "Jalur Cadangan (Pra-Notifikasi Ringkas via WhatsApp) — bukan pengganti lembar rujukan resmi maupun panggilan IGD 24 Jam.",
    ),
  );

  const privacyPage = read("src/app/kebijakan-privasi/page.tsx");
  assert.ok(privacyPage.includes("/rujukan-cepat"), "Kebijakan Privasi must describe /rujukan-cepat backup flow");
  assert.ok(privacyPage.includes("data minimum"), "Kebijakan Privasi must mention data minimum on /rujukan-cepat");
  assert.ok(privacyPage.includes("otorisasi perujuk"), "Kebijakan Privasi must mention referrer authorization");
  assert.ok(privacyPage.includes("Chat dengan Melinda"), "Kebijakan Privasi must mention Chat dengan Melinda widget");
  assert.ok(privacyPage.includes("checkbox persetujuan eksplisit"), "Kebijakan Privasi must mention explicit consent checkbox");
  assert.ok(privacyPage.includes("pendaftaran poliklinik"), "Kebijakan Privasi must mention outpatient registration form");

  const modalsSrc = read("src/components/layout/FloatingAndModals.tsx");
  const privacyLinkCount = (modalsSrc.match(/href="\/kebijakan-privasi"/g) ?? []).length;
  assert.equal(privacyLinkCount, 2, "FloatingAndModals must include /kebijakan-privasi links in Modal 1 and Modal 2");
  assert.ok(modalsSrc.includes("Zero Server PII"), "FloatingAndModals must note Zero Server PII");
  assert.match(modalsSrc, /<MelindaChatWidget\s*\/>/, "MelindaChatWidget mount must remain intact");
  assert.ok(modalsSrc.includes("Konfirmasi Pendaftaran"), "Modal 1 submit text must remain intact");
  assert.ok(modalsSrc.includes("Lanjut ke Admission"), "Modal 2 submit text must remain intact");
});

test("Markdown route renderer provides dedicated /rujukan-cepat output and updated /kebijakan-privasi output", async () => {
  const mdSrc = read("src/lib/markdown.ts");
  assert.ok(mdSrc.includes('if (clean === "/rujukan-cepat")'), "markdown.ts must have dedicated /rujukan-cepat branch");
  assert.ok(mdSrc.includes('if (clean === "/daftar-online")'), "markdown.ts must separate /daftar-online branch");

  const { renderRouteMarkdown } = await import("../src/lib/markdown.ts");
  const { HOSPITAL_INFO } = await import("../src/data/hospitals.ts");

  const rujukanMd = renderRouteMarkdown("/rujukan-cepat");
  assert.equal(rujukanMd.status, 200);
  assert.ok(rujukanMd.body.includes("Jalur Utama Resmi"));
  assert.ok(rujukanMd.body.includes(HOSPITAL_INFO.referralSheetUrl));
  assert.ok(rujukanMd.body.includes(HOSPITAL_INFO.admissionPhone));
  assert.ok(rujukanMd.body.includes("Jalur Cadangan"));
  assert.ok(rujukanMd.body.includes("Prinsip Data Minimum"));
  assert.ok(rujukanMd.body.includes("Konfirmasi Otorisasi Perujuk"));
  assert.ok(rujukanMd.body.includes("/kebijakan-privasi"));

  const daftarMd = renderRouteMarkdown("/daftar-online");
  assert.equal(daftarMd.status, 200);
  assert.equal(
    daftarMd.body.includes("Konfirmasi Otorisasi Perujuk"),
    false,
    "/daftar-online markdown must remain distinct from /rujukan-cepat",
  );

  const privacyMd = renderRouteMarkdown("/kebijakan-privasi");
  assert.equal(privacyMd.status, 200);
  assert.ok(privacyMd.body.includes("/rujukan-cepat"));
  assert.ok(privacyMd.body.includes("otorisasi perujuk"));
  assert.ok(privacyMd.body.includes("Chat dengan Melinda"));
  assert.ok(privacyMd.body.includes("pendaftaran poliklinik"));
});

test("UI smoke script enforces consent gate and synthetic initial on /rujukan-cepat", () => {
  const smokeSrc = read("scripts/ui-interaction-smoke.mjs");
  assert.ok(smokeSrc.includes("#ref-auth-consent"), "Smoke script must exercise #ref-auth-consent");
  assert.ok(smokeSrc.includes('"Ny. S"'), "Smoke script must use synthetic initial Ny. S");
  assert.ok(smokeSrc.includes("/Ny\\. S/"), "Smoke script must assert WhatsApp payload matches /Ny\\. S/");
});
