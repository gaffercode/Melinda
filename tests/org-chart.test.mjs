import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");

// Official organisational chart 2026 (Gaffer, 2026-12-01): every box names its holder.
const DIVISIONS = ["Kepala Bagian Pelayanan", "Kepala Bagian Umum", "Kepala Bagian Penunjang", "Kepala SDM", "Kepala Keuangan"];
const UNITS = [
  "Unit Bersalin / VK",
  "Rawat Inap",
  "Rawat Jalan / Poliklinik",
  "Ruang Anak / Neonatus",
  "Kamar Operasi (OK)",
  "Layanan Pasien / Resepsionis",
  "Keamanan (Security)",
  "Sarana & Prasarana (IPSRS)",
  "Kebersihan, Lingkungan & Linen",
  "Informasi Kesehatan & RMIK",
  "Laboratorium",
  "Farmasi",
  "Instalasi Gizi",
  "Kasir & Pembayaran",
  "Casemix & Klaim",
  "Asuransi & Penjaminan",
];

const orgChartSource = () => {
  const data = read("src/data/hospitals.ts");
  const start = data.indexOf("export const ORG_CHART");
  assert.ok(start >= 0, "ORG_CHART is missing");
  return data.slice(start, data.indexOf("\n};\n", start));
};

test("ORG_CHART takes leadership names from LEADERSHIP_TEAM and lists the official divisions and units", () => {
  const chart = orgChartSource();
  for (const title of [
    "Direktur Utama RSIA Melinda DHAI Kediri",
    "Komisaris & Ketua Komite Medik",
    "Plt. Wakil Direktur Operasional & Kepala Bagian Pelayanan Penunjang",
    "Wakil Direktur SDM dan Keuangan & Komisaris",
    "Kepala Bagian Pelayanan Klinis",
    "Kepala Bagian SDM dan Layanan Umum",
    "Kepala Keuangan",
  ]) {
    assert.ok(chart.includes(`leaderName("${title}")`), `holder for "${title}" must come from LEADERSHIP_TEAM`);
  }
  for (const title of [...DIVISIONS, ...UNITS]) assert.ok(chart.includes(`title: "${title}"`), `missing "${title}"`);
});

test("every ORG_CHART box names its holder and no phone number is published", () => {
  const chart = orgChartSource();
  const titles = chart.match(/\btitle: "/g) ?? [];
  const holders = chart.match(/\bholder: (?:"|leaderName\()/g) ?? [];
  assert.equal(titles.length, 1 + 3 + DIVISIONS.length + UNITS.length);
  assert.equal(holders.length, titles.length, "every box needs a holder");
  assert.doesNotMatch(chart, /(?:\+62|\b08)\d{7,}/, "no phone numbers in the chart");
});

test("the org chart is on /tentang-kami and its motion respects reduced motion and cleans up", () => {
  assert.match(read("src/app/tentang-kami/page.tsx"), /<OrgChart \/>/);
  const reveal = read("src/components/about/useOrgChartReveal.ts");
  assert.match(reveal, /useGSAP\(/);
  assert.match(reveal, /registerPlugin\(useGSAP, ScrollTrigger\)/);
  assert.match(reveal, /prefers-reduced-motion: no-preference/);
  assert.match(reveal, /motion\.revert\(\)/);
  // Smooth growth: every connector draws at one speed (length / speed), not one fixed duration per level.
  assert.match(reveal, /getTotalLength\(\) \/ LINE_SPEED/);
  // pathLength=1 offsets run 1 → 0; GSAP's default px rounding would make every line pop instead of draw.
  assert.equal((reveal.match(/strokeDashoffset: 0,[^}]*autoRound: false/g) ?? []).length, 2);
});

test("connectors follow the hook-sidebar pattern: curved bends and a reporting line that extends", () => {
  const links = read("src/components/about/orgChartLinks.ts");
  assert.match(links, /const CORNER = \d+;/);
  assert.match(links, / Q \$\{/, "bends must be curves");
  const reveal = read("src/components/about/useOrgChartReveal.ts");
  assert.match(reveal, /export function useHookLine\(/);
  assert.match(reveal, /getTotalLength\(\) \/ HOOK_SPEED/);
  assert.match(read("src/components/about/OrgChart.tsx"), /useHookLine\(/);
});

test("boxes copy the MelindaOS /hrd org card: white card, 10px radius, accent position above the name", () => {
  const css = read("src/components/about/OrgChart.module.css");
  const node = css.slice(css.indexOf("\n.node {"), css.indexOf("}", css.indexOf("\n.node {")));
  assert.match(node, /border-radius: 10px;/);
  assert.match(node, /background: #fff;/);
  assert.match(css, /\.title \{\s*color: var\(--primary-ink\);/);
  assert.doesNotMatch(css, /data-tone/, "branch colours were replaced by the MelindaOS card style");
});
