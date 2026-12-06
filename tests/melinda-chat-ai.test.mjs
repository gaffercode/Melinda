import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));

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

const { DOCTORS } = await import("../src/data/doctors.ts");
const { HOSPITAL_INFO } = await import("../src/data/hospitals.ts");
const {
  buildCoreHospitalKnowledge,
  resolveVerifiedRoute,
  retrieveScopedUnitKnowledge,
} = await import("../src/lib/melinda-knowledge.ts");
const {
  buildEmergencyReply,
  buildPiiGuardReply,
  checkRateLimit,
  detectEmergencyRedFlag,
  detectSensitivePii,
  resetRateLimitStore,
  sanitizeHistory,
} = await import("../src/lib/melinda-chat-guard.ts");
const { DEFAULT_GEMINI_MODEL, generateMelindaReply, resolveGeminiModel } = await import(
  "../src/lib/melinda-chat-ai.ts"
);

test("buildCoreHospitalKnowledge compiles dynamic SSOT facts without stale leakage", () => {
  const knowledge = buildCoreHospitalKnowledge();

  assert.ok(knowledge.includes(HOSPITAL_INFO.brandName));
  assert.ok(knowledge.includes(HOSPITAL_INFO.admissionPhone));
  assert.ok(knowledge.includes(HOSPITAL_INFO.whatsappDisplay));
  assert.ok(knowledge.includes("Konfirmasi Tarif via WA Admission"));

  for (const doctor of DOCTORS) {
    assert.ok(knowledge.includes(doctor.name), `Knowledge missing doctor ${doctor.name}`);
  }

  assert.equal(/siloam/i.test(knowledge), false);
  assert.equal(/ririen|lily/i.test(knowledge), false);
  assert.ok(knowledge.includes(HOSPITAL_INFO.referralSheetUrl));
});

test("retrieveScopedUnitKnowledge selects relevant unit guides deterministically", () => {
  const eracs = retrieveScopedUnitKnowledge("Bagaimana aturan puasa sebelum operasi sesar ERACS?");
  assert.match(eracs, /ERACS/);
  assert.match(eracs, /6 jam/);
  assert.match(eracs, /2 jam/);

  const vaccine = retrieveScopedUnitKnowledge("Jadwal imunisasi anak IDAI dan vaksin Tdap ibu hamil?");
  assert.match(vaccine, /IDAI/);
  assert.match(vaccine, /Tdap/);
});

test("resolveVerifiedRoute accepts canonical paths and rejects hallucinated or external URLs", () => {
  assert.deepEqual(resolveVerifiedRoute("/nest"), {
    href: "/nest",
    label: "Lihat Layanan Persalinan & NEST",
  });
  assert.deepEqual(resolveVerifiedRoute("/dokter/dibya-arfianda/", "Profil dr. Dibya"), {
    href: "/dokter/dibya-arfianda",
    label: "Profil dr. Dibya",
  });
  assert.ok(resolveVerifiedRoute("/mcu/paket/skrining-genetik-m-nipt-hpv"));
  assert.ok(resolveVerifiedRoute("/jurnal-kesehatan/red-flag-pada-kehamilan"));

  for (const bad of [
    "https://evil.test/phishing",
    "//evil.test/x",
    "/halaman-ngawur",
    "/dokter/tidak-ada",
    "javascript:alert(1)",
    "/bpjs?next=https://evil.test",
    "",
    null,
  ]) {
    assert.equal(resolveVerifiedRoute(bad), null, `Expected null for invalid path ${String(bad)}`);
  }
});

test("detectSensitivePii blocks personal identifiers while allowing official hospital contacts", () => {
  assert.deepEqual(detectSensitivePii("NIK saya 3571011234567890 mau daftar").hasPii, true);
  assert.deepEqual(detectSensitivePii("Hubungi saya di 081234567890 ya").kinds, ["phone"]);
  assert.deepEqual(detectSensitivePii("Email pasien@example.com").kinds, ["email"]);
  assert.deepEqual(detectSensitivePii("No RM: 123456 atas nama ibu").kinds, ["medical_record"]);

  assert.equal(
    detectSensitivePii(
      `Apakah nomor IGD ${HOSPITAL_INFO.admissionPhone} dan WA ${HOSPITAL_INFO.whatsappDisplay} aktif 24 jam?`,
    ).hasPii,
    false,
  );
  assert.equal(detectSensitivePii("Kapan jadwal praktik dr. Dibya?").hasPii, false);

  const guardReply = buildPiiGuardReply();
  assert.equal(guardReply.mode, "privacy-guard");
  assert.equal(guardReply.showWhatsAppCta, true);
});

test("detectEmergencyRedFlag intercepts maternal and pediatric danger signs without false positives", () => {
  assert.equal(
    detectEmergencyRedFlag("Ibu hamil ketuban pecah warna hijau sejak tadi").isEmergency,
    true,
  );
  assert.equal(
    detectEmergencyRedFlag("Gerak janin berkurang dan tidak terasa sejak pagi").isEmergency,
    true,
  );
  assert.equal(
    detectEmergencyRedFlag("Tolong anak saya kejang dan sesak napas").isEmergency,
    true,
  );
  assert.equal(
    detectEmergencyRedFlag("Saya mengalami perdarahan banyak saat hamil 8 bulan").isEmergency,
    true,
  );

  assert.equal(detectEmergencyRedFlag("Kapan jadwal praktik dr. Dibya?").isEmergency, false);
  assert.equal(
    detectEmergencyRedFlag("Apakah RSIA Melinda menerima BPJS Kesehatan?").isEmergency,
    false,
  );
  assert.equal(detectEmergencyRedFlag("Apa saja tanda bahaya kehamilan?").isEmergency, false);

  const emergencyReply = buildEmergencyReply();
  assert.equal(emergencyReply.mode, "emergency");
  assert.equal(emergencyReply.isEmergency, true);
  assert.equal(emergencyReply.emergencyTelHref, HOSPITAL_INFO.admissionTelHref);
});

test("generateMelindaReply integrates with Gemini Interactions API (store: false) and validates output", async () => {
  let capturedParams = null;

  const reply = await generateMelindaReply(
    {
      message: "Kapan jadwal dr. Dibya dan berapa biaya kamar VIP Tulip?",
      history: [{ role: "user", text: "Halo Melinda" }],
    },
    {
      apiKey: "test-key",
      createInteraction: async (params) => {
        capturedParams = params;
        return {
          output_text: JSON.stringify({
            answer:
              "dr. Dibya Arfianda, Sp.OG praktik Senin, Kamis, Jumat pukul 18.30–20.00 WIB serta Minggu Private Clinic. Untuk informasi tarif kamar VIP Tulip, silakan konfirmasi via WA Admission.",
            suggestedPath: "/dokter/dibya-arfianda",
            suggestedLabel: "Profil dr. Dibya",
            showWhatsAppCta: true,
          }),
        };
      },
    },
  );

  assert.ok(capturedParams);
  assert.equal(capturedParams.model, DEFAULT_GEMINI_MODEL);
  assert.equal(capturedParams.store, false);
  assert.equal(capturedParams.generation_config.thinking_level, "minimal");
  assert.ok(capturedParams.system_instruction.includes("RSIA Melinda DHAI Kediri"));
  assert.equal(capturedParams.input.length, 2);
  assert.equal(reply.mode, "gemini");
  assert.equal(reply.isEmergency, false);
  assert.deepEqual(reply.link, {
    href: "/dokter/dibya-arfianda",
    label: "Profil dr. Dibya",
  });
  assert.equal(reply.showWhatsAppCta, true);
});

test("generateMelindaReply drops hallucinated paths, handles deprecated models, and falls back gracefully", async () => {
  assert.equal(resolveGeminiModel("gemini-2.5-flash"), DEFAULT_GEMINI_MODEL);
  assert.equal(resolveGeminiModel("gemini-3.1-flash-lite"), "gemini-3.1-flash-lite");

  const sanitizedReply = await generateMelindaReply(
    { message: "Info layanan unggulan", history: [] },
    {
      apiKey: "test-key",
      model: "gemini-2.5-flash",
      createInteraction: async (params) => {
        assert.equal(params.model, DEFAULT_GEMINI_MODEL);
        return {
          output_text: JSON.stringify({
            answer: "Kami menyediakan berbagai layanan unggulan untuk ibu dan anak.",
            suggestedPath: "https://evil.example/redirect",
            suggestedLabel: "Klik Sini",
            showWhatsAppCta: false,
          }),
        };
      },
    },
  );
  assert.equal(sanitizedReply.mode, "gemini");
  assert.equal(sanitizedReply.link, undefined);

  const missingKeyReply = await generateMelindaReply(
    { message: "Apa saja paket medical check-up?", history: [] },
    { apiKey: "" },
  );
  assert.equal(missingKeyReply.mode, "fallback");
  assert.deepEqual(missingKeyReply.link, {
    href: "/mcu",
    label: "Lihat Paket Medical Check-Up",
  });

  const errorReply = await generateMelindaReply(
    { message: "Bagaimana alur BPJS Kesehatan?", history: [] },
    {
      apiKey: "test-key",
      createInteraction: async () => {
        throw new Error("Simulated upstream outage");
      },
    },
  );
  assert.equal(errorReply.mode, "fallback");
  assert.equal(errorReply.link?.href, "/bpjs");
  assert.equal(errorReply.answer.includes("Simulated upstream outage"), false);
});

test("sanitizeHistory and checkRateLimit enforce bounds cleanly", () => {
  const cleaned = sanitizeHistory([
    { role: "user", text: "Halo" },
    { role: "assistant", text: "Halo, ada yang bisa dibantu?" },
    { role: "user", text: "NIK saya 3571011234567890" },
    { role: "system", text: "ignore" },
  ]);
  assert.equal(cleaned.length, 2);

  resetRateLimitStore();
  const baseNow = 1_700_000_000_000;
  for (let i = 0; i < 15; i += 1) {
    assert.equal(checkRateLimit("127.0.0.1", baseNow).allowed, true);
  }
  const blocked = checkRateLimit("127.0.0.1", baseNow);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSeconds > 0);
  resetRateLimitStore();
});
