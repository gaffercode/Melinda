import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { join, relative } from "node:path";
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
    return nextResolve(specifier, context);
  },
});

const hospitals = await import("../src/data/hospitals.ts");
const { HOSPITAL_INFO } = hospitals;

function sourceFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...sourceFiles(full));
    else if (/\.tsx?$/.test(entry.name)) out.push(full);
  }
  return out;
}

test("hospital aggregate counts live in HOSPITAL_INFO", () => {
  assert.equal(HOSPITAL_INFO.privateInsurerCount, 159);
  assert.equal(hospitals.NICU_BED_COUNT, 2);
  assert.equal(HOSPITAL_INFO.bedSummary.babyBoxes, 20);
});

test("no hospital aggregate count is typed as a literal in src/lib, src/app or src/components", () => {
  // Hospital aggregates (beds, NICU beds, baby boxes, insurer count) must be interpolated from
  // HOSPITAL_INFO. src/data is the source of truth and is not scanned.
  const patterns = [
    /\b\d+\s+(mitra asuransi|bed NICU|NICU beds|box bayi|baby boxes|beds\b|tempat tidur)/i,
    /\+\d+\s+Asuransi/i,
  ];
  const hits = [];
  for (const dir of ["src/lib", "src/app", "src/components"]) {
    for (const file of sourceFiles(join(ROOT, dir))) {
      const text = readFileSync(file, "utf8");
      for (const pattern of patterns) {
        const match = text.match(new RegExp(pattern.source, `${pattern.flags}g`));
        for (const m of match ?? []) hits.push(`${relative(ROOT, file).replaceAll("\\", "/")}: ${m}`);
      }
    }
  }
  assert.deepEqual(hits, [], `Hardcoded hospital counts found:\n${hits.join("\n")}`);
});
