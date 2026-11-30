import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));

function walkFiles(dir, exts, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      walkFiles(full, exts, out);
    } else if (exts.some((ext) => full.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

test("RSIA Melinda DHAI official institutional identity & 12 AdMedika partners are verified", () => {
  const hospitalsTs = readFileSync(join(ROOT, "src/data/hospitals.ts"), "utf8");
  const articlesTs = readFileSync(join(ROOT, "src/data/articles.ts"), "utf8");

  assert.ok(hospitalsTs.includes("RSIA Melinda DHAI Kediri"));
  assert.ok(hospitalsTs.includes("PT. Adianda Melinda Putri Iskandar"));
  assert.ok(hospitalsTs.includes("dr. Ferdi Iskandar, S.H., M.Kn., C.L.M., CMCD"));
  assert.ok(hospitalsTs.includes("+62 811-3650-101"));
  assert.ok(hospitalsTs.includes("0354-691016"));
  assert.ok(hospitalsTs.includes("Jl. Balowerti II No. 59, Kota Kediri"));
  assert.ok(hospitalsTs.includes("totalBeds: 42"));

  const partnerCodes = [
    "AGI",
    "FWD",
    "IDSURYA",
    "JCIHODS",
    "JCICPP",
    "ICONPLN",
    "TMLI",
    "HLGRP",
    "FINARYA",
    "VVIPPTST",
    "EQINPYR",
    "EQMCPYR",
  ];
  for (const code of partnerCodes) {
    assert.ok(articlesTs.includes(`code: "${code}"`), `Missing AdMedika partner ${code}`);
  }
});

test("Exact 11 Gaffer-confirmed clinicians & schedule verification statuses exist", () => {
  const doctorsTs = readFileSync(join(ROOT, "src/data/doctors.ts"), "utf8");

  const expectedSlugsAndNames = [
    ["dibya-arfianda", "dr. Dibya Arfianda, Sp.OG., M.Ked.Klin.", "kb_verified"],
    ["boyong-baskoro", "dr. Boyong Baskoro, Sp.OG", "provisional_wa_confirm"],
    ["sutoko-andrianto", "Dr. Sutoko Andrianto, Sp.OG (K)", "provisional_wa_confirm"],
    ["hidayati-utami-dewi", "dr. Hidayati Utami Dewi, Sp.A", "kb_verified"],
    ["al-imroatus-sholihah", "dr. Al Imroatus Sholihah, Sp.PD", "provisional_wa_confirm"],
    ["andreanti-laktasi", "Andreanti Dewi Anggraeni, S.E., M.M.", "provisional_wa_confirm"],
    ["hanifah-anestesi", "dr. Hanifah Ratih, Sp.An-KIC", "sk_verified"],
    ["dedi-wahyu", "dr. Dedi Wahyu Indrawijaya", "provisional_wa_confirm"],
    ["dewanti-kusuma", "dr. Dewanti Kusuma Sari", "provisional_wa_confirm"],
    ["maya-kusumawati", "dr. Maya Kusumawati", "provisional_wa_confirm"],
    ["lismardiana", "dr. Lismardiana", "provisional_wa_confirm"],
  ];

  const slugMatches = [...doctorsTs.matchAll(/^\s*slug:\s*"([^"]+)"/gm)].map((m) => m[1]);
  assert.equal(slugMatches.length, 11, `Expected 11 clinicians, found ${slugMatches.length}`);
  assert.deepEqual(
    slugMatches,
    expectedSlugsAndNames.map(([s]) => s),
  );

  for (const [slug, fullName, status] of expectedSlugsAndNames) {
    assert.ok(doctorsTs.includes(`name: "${fullName}"`), `Missing exact name for ${slug}`);
    assert.ok(doctorsTs.includes(`verificationStatus: "${status}"`), `Missing status ${status}`);
  }

  // Ensure retired/excluded doctors do not leak into DOCTORS
  assert.ok(!/ririen/i.test(doctorsTs), "Retired dr. Ririen must not appear in doctors.ts");
  assert.ok(!/lily/i.test(doctorsTs), "Retired dr. Lily must not appear in doctors.ts");
});

test("Zero 'Siloam' brand text leakage in SSOT data and public UI copy", () => {
  // 1. Data modules must contain zero occurrences of 'siloam' anywhere
  const dataFiles = walkFiles(join(ROOT, "src/data"), [".ts"]);
  for (const file of dataFiles) {
    const content = readFileSync(file, "utf8");
    assert.equal(
      /siloam/i.test(content),
      false,
      `Forbidden 'Siloam' string found in data module: ${file}`,
    );
  }

  // 2. Public UI TSX files: strip technical identifiers (CSS classes .siloam-*, preserved DOM section IDs, preserved route paths /informasi-siloam & /mysiloam, component symbol SiloamHomepageExact, and JSX comments) and verify 0 'siloam' remains
  const uiFiles = [
    ...walkFiles(join(ROOT, "src/app"), [".tsx"]),
    ...walkFiles(join(ROOT, "src/components"), [".tsx"]),
  ];

  for (const file of uiFiles) {
    const raw = readFileSync(file, "utf8");
    const sanitized = raw
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/\/\/.*$/gm, "")
      .replace(/SiloamHomepageExact/g, "")
      .replace(/siloam-(container|card|btn-gold|btn-primary|mysiloam-banner)/g, "")
      .replace(/id="(siloamCoes|siloamServices|mySiloamFooter)"/g, "")
      .replace(/\/informasi-siloam(\/artikel)?/g, "")
      .replace(/\/mysiloam/g, "");

    assert.equal(
      /siloam/i.test(sanitized),
      false,
      `Public UI 'Siloam' text leak detected in ${file}`,
    );
  }
});

test("All referenced local /media/ assets exist on disk", () => {
  const srcFiles = walkFiles(join(ROOT, "src"), [".ts", ".tsx"]);
  const mediaRefs = new Set();

  for (const file of srcFiles) {
    const content = readFileSync(file, "utf8");
    for (const match of content.matchAll(/["'](\/media\/[^"']+)["']/g)) {
      mediaRefs.add(match[1]);
    }
  }

  assert.ok(mediaRefs.size >= 20, "Expected at least 20 local /media/ asset references");
  for (const ref of mediaRefs) {
    const diskPath = join(ROOT, "public", ref);
    assert.ok(existsSync(diskPath), `Missing referenced media file on disk: public${ref}`);
  }
});
