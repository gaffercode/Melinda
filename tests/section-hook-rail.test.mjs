import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");

// Gaffer, 2026-12-01: the org chart's hook line continues through Sambutan, Visi & Misi and Sejarah.
test("the hook rail runs from the Director's welcome to the management section of /tentang-kami", () => {
  const page = read("src/app/tentang-kami/page.tsx");
  const open = page.indexOf("<SectionHookRail");
  const close = page.indexOf("</SectionHookRail>");
  assert.ok(open >= 0 && close > open, "the sections must sit inside SectionHookRail");
  const wrapped = page.slice(open, close);
  for (const id of ['id="sambutan"', 'id="sejarah"', 'id="manajemen"', "Visi &amp; Misi"]) {
    assert.ok(wrapped.includes(id), `${id} must be inside the rail`);
  }
  const anchors = wrapped.match(/className="melinda-eyebrow" data-hook-anchor>/g) ?? [];
  assert.equal(anchors.length, 4, "one hook per section label");
});

test("the rail is drawn by scroll, respects reduced motion, and cannot pop", () => {
  const rail = read("src/components/about/SectionHookRail.tsx");
  assert.match(rail, /registerPlugin\(useGSAP, ScrollTrigger\)/);
  assert.match(rail, /prefers-reduced-motion: no-preference/);
  assert.match(rail, /motion\.revert\(\)/);
  assert.match(rail, /scrub: /);
  assert.match(rail, / Q \$\{/, "hooks must be curves");
  // pathLength=1 offsets run 1 → 0; GSAP's default px rounding would make every line pop instead of draw.
  assert.equal((rail.match(/strokeDashoffset: 0,[^}]*autoRound: false/g) ?? []).length, 2);
  // The rail sits in the container gutter, so the approved section layout does not move.
  assert.match(read("src/components/about/SectionHookRail.module.css"), /left: calc\(-1 \* var\(--rail-gutter\)\);/);
});
