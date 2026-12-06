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

const { generateMelindaReply } = await import("../src/lib/melinda-chat-ai.ts");
const {
  buildMcpSearchQuery,
  clearMelindaOsMcpCache,
  isPublicSafeMcpPath,
  resolveSafeMcpUrl,
  retrieveMelindaOsMcpContext,
  sanitizeMcpChunkText,
} = await import("../src/lib/melinda-mcp-client.ts");

test("isPublicSafeMcpPath allows public patient/service knowledge and blocks internal, HR, financial, tariff, and clinical SOP docs", () => {
  const allowed = [
    "knowledge/01_HOSPITAL/schedules/kb-operasional-jadwal-poliklinik-rsia-melinda-kediri-user-update.md",
    "knowledge/01_HOSPITAL/reference/kb-operasional-katalog-layanan-dan-fasilitas-rsia-melinda-2026.md",
    "knowledge/01_HOSPITAL/hospital_sop/kb-operasional-pedoman-hpk.md",
    "knowledge/02_PATIENT_ACCESS/kb-operasional-discharge-planning-and-home-care-sop.md",
    "knowledge/03_INSURANCE/admedika/kb-finansial-tpa-admedika.md",
    "knowledge/03_INSURANCE/owlexa/kb-finansial-tpa-owlexa.md",
    "knowledge/04_BPJS/referral_and_emergency/kb-klinis-fktp-referral-pathways-and-emergency.md",
    "knowledge/04_BPJS/kb-operasional-hfis-dan-bridging-antrean-mobile-jkn.md",
    "knowledge/05_REFERRAL/bpjs/kb-operasional-bpjs-referral-playbook.md",
    "05_REFERRAL/fktp_partnership/kb-operasional-fktp-partnership-playbook.md",
  ];
  for (const path of allowed) {
    assert.equal(isPublicSafeMcpPath(path), true, `Expected public-safe path to be allowed: ${path}`);
  }

  const blocked = [
    "knowledge/01_HOSPITAL/reference/kb-operasional-master-data-karyawan-2026.md",
    "knowledge/01_HOSPITAL/reference/kb-operasional-daftar-karyawan-tambahan.md",
    "knowledge/01_HOSPITAL/reference/kb-finansial-hospital-cashflow-and-supply-chain-finance.md",
    "knowledge/01_HOSPITAL/reference/kb-finansial-daftar-tarif-tindakan-medis-2026.md",
    "knowledge/01_HOSPITAL/reference/kb-finansial-perkiraan-biaya-rawat-inap-2026-umum.md",
    "knowledge/01_HOSPITAL/reference/kb-klinis-paket-persalinan-vip-vvip-2026.md",
    "knowledge/01_HOSPITAL/reference/kb-operasional-master-kamar-dan-bed-2026.md",
    "knowledge/01_HOSPITAL/kb-manajemen-kpi-dan-remunerasi-berbasis-kinerja.md",
    "knowledge/01_HOSPITAL/hospital_sop/kb-klinis-sop-hpp-atonia-uteri.md",
    "knowledge/03_INSURANCE/kb-finansial-excess-claim-negotiation-playbook.md",
    "knowledge/04_BPJS/kb-klinis-bpjs-claim-defense-master-playbook.md",
    "knowledge/04_BPJS/kb-manajemen-tkmkb-dan-audit-medis-internal.md",
    "knowledge/04_BPJS/tariff/kb-finansial-inacbg-2026.md",
    "knowledge/06_CLINICAL_SAFETY/anestesi/kb-klinis-cp-ane-anestesi-spinal-sectio-caesarea-eracs.md",
    "knowledge/07_LEGAL_REGULATORY/kb-manajemen-executive-legal-map.md",
    "knowledge/08_AGENT_POLICY/agent-rules.prompt.md",
    "knowledge/12_GOVERNANCE/readiness-provenance.jsonl",
    "knowledge/99_ARCHIVE/old-doc.md",
    "knowledge/01_HOSPITAL/../../.env",
  ];
  for (const path of blocked) {
    assert.equal(isPublicSafeMcpPath(path), false, `Expected sensitive path to be blocked: ${path}`);
  }
});

test("resolveSafeMcpUrl accepts HTTPS and local loopback only", () => {
  assert.equal(resolveSafeMcpUrl("https://melindaos.app/api/mcp"), "https://melindaos.app/api/mcp");
  assert.equal(resolveSafeMcpUrl("http://127.0.0.1:3000/api/mcp"), "http://127.0.0.1:3000/api/mcp");
  assert.equal(resolveSafeMcpUrl("http://localhost:3000/api/mcp"), "http://localhost:3000/api/mcp");
  assert.equal(resolveSafeMcpUrl("http://melindaos.app/api/mcp"), null);
  assert.equal(resolveSafeMcpUrl("file:///etc/passwd"), null);
  assert.equal(resolveSafeMcpUrl("not a url"), null);
});

test("sanitizeMcpChunkText strips internal tags, codenames, and personal contacts while preserving official RSIA Melinda contacts", () => {
  const dirty =
    "Alur AdMedika [TBD] untuk pasien (ATLAS, FLOW, OPS). Hubungi WA resmi +62 811-3650-101 atau IGD 0354-691016, email info@rsiamelinda.co.id. Kontak staf internal 0812-3456-7890 dan staff@gmail.com [PERLU_KONFIRMASI].";
  const clean = sanitizeMcpChunkText(dirty);
  assert.doesNotMatch(clean, /\[TBD\]|\[PERLU_KONFIRMASI\]/);
  assert.doesNotMatch(clean, /ATLAS|FLOW|OPS/);
  assert.doesNotMatch(clean, /0812-3456-7890/);
  assert.doesNotMatch(clean, /staff@gmail\.com/);
  assert.match(clean, /\+62 811-3650-101/);
  assert.match(clean, /0354-691016/);
  assert.match(clean, /info@rsiamelinda\.co\.id/);
});

test("buildMcpSearchQuery skips short greetings, trims conversational fillers, and enriches short follow-ups with previous turn", () => {
  assert.equal(buildMcpSearchQuery("Halo"), "");
  assert.equal(buildMcpSearchQuery("Terima kasih!"), "");
  assert.equal(
    buildMcpSearchQuery("Bagaimana alur verifikasi asuransi AdMedika atau Owlexa saat mau rawat inap di RSIA Melinda?"),
    "alur verifikasi asuransi AdMedika Owlexa rawat inap",
  );
  assert.equal(
    buildMcpSearchQuery("Kalau pakai AdMedika?", ["Saya mau daftar persalinan ERACS"]),
    "pakai AdMedika daftar persalinan ERACS",
  );
  const longPrev =
    "Mohon jelaskan alur pendaftaran persalinan ERACS pasien baru persyaratan dokumen jadwal konsultasi dokter kandungan proses masuk rawat inap kamar VIP";
  const qAdmedika = buildMcpSearchQuery("Kalau pakai AdMedika?", [longPrev]);
  const qOwlexa = buildMcpSearchQuery("Kalau pakai Owlexa?", [longPrev]);
  assert.match(qAdmedika, /\bAdMedika\b/);
  assert.match(qOwlexa, /\bOwlexa\b/);
  assert.notEqual(qAdmedika, qOwlexa);
});

test("retrieveMelindaOsMcpContext sends JSON-RPC 2.0 cari_dokumen, filters unsafe docs, caches hits, and degrades safely on failure", async () => {
  clearMelindaOsMcpCache();
  const requests = [];

  const mockFetch = async (url, init) => {
    requests.push({ url, headers: init.headers, body: JSON.parse(init.body) });
    return {
      ok: true,
      status: 200,
      async json() {
        return {
          jsonrpc: "2.0",
          id: "melindasite-1",
          result: {
            isError: false,
            content: [
              {
                type: "text",
                text: JSON.stringify({
                  query: "alur admedika",
                  chunks: [
                    {
                      id: "secret#1",
                      docId: "SOP-HR-01",
                      path: "knowledge/01_HOSPITAL/reference/kb-operasional-master-data-karyawan-2026.md",
                      title: "Master Data Karyawan",
                      headingPath: ["Daftar"],
                      score: 99,
                      text: "Data rahasia karyawan internal yang wajib diblokir total.",
                    },
                    {
                      id: "admedika#1",
                      docId: "SOP-FIN-TPA-ADMEDIKA",
                      path: "knowledge/03_INSURANCE/admedika/kb-finansial-tpa-admedika.md",
                      title: "AdMedika Knowledge",
                      headingPath: ["Workflow"],
                      score: 14,
                      text: "Tunjukkan kartu peserta atau aplikasi AdMedika untuk pengecekan eligibilitas rawat jalan maupun rawat inap melalui Admission.",
                    },
                  ],
                }),
              },
            ],
          },
        };
      },
    };
  };

  let clock = 1_000_000;
  const first = await retrieveMelindaOsMcpContext("Bagaimana alur asuransi AdMedika?", [], {
    url: "https://melindaos.app/api/mcp",
    token: "test-token-value",
    fetchImpl: mockFetch,
    now: () => clock,
  });

  assert.ok(first);
  assert.equal(first.fromCache, false);
  assert.equal(first.chunkCount, 1);
  assert.deepEqual(first.sourceTitles, ["AdMedika Knowledge"]);
  assert.match(first.contextText, /kartu peserta atau aplikasi AdMedika/);
  assert.doesNotMatch(first.contextText, /Master Data Karyawan|rahasia karyawan/);
  assert.equal(requests.length, 1);
  assert.equal(requests[0].headers.Authorization, "Bearer test-token-value");
  assert.equal(requests[0].body.jsonrpc, "2.0");
  assert.equal(requests[0].body.method, "tools/call");
  assert.equal(requests[0].body.params.name, "cari_dokumen");

  // Second identical call inside 60s TTL serves from cache without hitting upstream again
  clock += 5_000;
  const second = await retrieveMelindaOsMcpContext("Bagaimana alur asuransi AdMedika?", [], {
    url: "https://melindaos.app/api/mcp",
    token: "test-token-value",
    fetchImpl: mockFetch,
    now: () => clock,
  });
  assert.ok(second);
  assert.equal(second.fromCache, true);
  assert.equal(requests.length, 1);

  // HTTP 401 or unconfigured token degrades cleanly to null without throwing
  const unauthorized = await retrieveMelindaOsMcpContext("Alur PRB BPJS", [], {
    url: "https://melindaos.app/api/mcp",
    token: "bad-token",
    bypassCache: true,
    fetchImpl: async () => ({ ok: false, status: 401, async json() { return {}; } }),
  });
  assert.equal(unauthorized, null);

  const unconfigured = await retrieveMelindaOsMcpContext("Alur PRB BPJS", [], {
    url: "https://melindaos.app/api/mcp",
    token: "",
    bypassCache: true,
    fetchImpl: mockFetch,
  });
  assert.equal(unconfigured, null);
});

test("generateMelindaReply injects live MelindaOS MCP context into Gemini system instruction and flags mcpGrounded", async () => {
  let seenInstruction = "";
  const reply = await generateMelindaReply(
    { message: "Bagaimana cara cek eligibilitas asuransi Owlexa?", history: [] },
    {
      apiKey: "test-key",
      retrieveMcpContext: async () => ({
        contextText: "### Sumber MelindaOS: TPA Owlexa\nVerifikasi manfaat peserta Owlexa dilakukan melalui counter Admission.",
        sourceTitles: ["TPA Owlexa"],
        chunkCount: 1,
        fromCache: false,
      }),
      createInteraction: async (params) => {
        seenInstruction = params.system_instruction;
        return {
          output_text: JSON.stringify({
            answer:
              "Verifikasi kepesertaan dan manfaat polis Owlexa dilakukan langsung di counter Admission RSIA Melinda atau melalui WhatsApp Admission.",
            suggestedPath: "/bpjs",
            suggestedLabel: "Buka Informasi BPJS & Asuransi",
            showWhatsAppCta: true,
          }),
        };
      },
    },
  );

  assert.match(seenInstruction, /Basis Pengetahuan Tambahan Live dari MelindaOS \(MCP\)/);
  assert.match(seenInstruction, /Verifikasi manfaat peserta Owlexa/);
  assert.equal(reply.mode, "gemini");
  assert.equal(reply.mcpGrounded, true);
  assert.equal(reply.link?.href, "/bpjs");
});
