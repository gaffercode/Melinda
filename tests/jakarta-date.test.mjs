import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");

const { jakartaDateISO } = await import("../src/lib/jakarta-date.ts");

test("jakartaDateISO returns the Asia/Jakarta calendar date, not the UTC date", () => {
  assert.equal(jakartaDateISO(new Date("2026-12-03T18:30:00Z")), "2026-12-04");
  assert.equal(jakartaDateISO(new Date("2026-12-04T16:59:00Z")), "2026-12-04");
  assert.equal(jakartaDateISO(new Date("2026-12-04T17:00:00Z")), "2026-12-05");
});

test("booking modal has no fake reference, no unused phone field, and no UTC date", () => {
  const src = read("src/components/layout/FloatingAndModals.tsx");
  for (const banned of ["MLD-", "Math.random", "patientPhone", "toISOString()"]) {
    assert.equal(src.includes(banned), false, `FloatingAndModals.tsx must not contain ${banned}`);
  }
});
