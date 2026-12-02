import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const ROOT = path.resolve(import.meta.dirname, "..");

const EXPECTED_SLUGS = [
  "bri-life",
  "inhealth",
  "admedika",
  "car-life",
  "owlexa",
  "garda-medika",
  "docdoc",
  "medlink",
  "healthmetrix",
  "tirta-medical-centre",
  "bca-life",
  "bni-life",
  "fwd",
  "jamkrindo",
  "prudential",
  "reliance",
  "fullerton",
  "bpjs-kesehatan",
  "sam-husada",
  "sima",
  "ultra-medika",
  "pmi",
  "bri",
  "bca",
  "bank-jatim",
];

test("All 25 official partner logos exist locally on disk and are wired into PartnerLogos.tsx", () => {
  const src = fs.readFileSync(path.join(ROOT, "src/components/home/PartnerLogos.tsx"), "utf8");
  const matches = Array.from(src.matchAll(/slug:\s*"([^"]+)"[\s\S]*?src:\s*"(\/media\/partners\/[^"]+)"/g));

  assert.equal(matches.length, EXPECTED_SLUGS.length, `Expected ${EXPECTED_SLUGS.length} partner logos`);

  const foundSlugs = matches.map((m) => m[1]);
  assert.deepEqual(foundSlugs, EXPECTED_SLUGS);

  for (const [, slug, relSrc] of matches) {
    const abs = path.join(ROOT, "public", relSrc.replace(/^\//, ""));
    assert.ok(fs.existsSync(abs), `Missing partner logo asset on disk for ${slug}: ${relSrc}`);
    assert.ok(fs.statSync(abs).size > 500, `Partner logo asset looks empty for ${slug}: ${relSrc}`);
  }
});
