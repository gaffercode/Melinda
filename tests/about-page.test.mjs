import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");

// Gaffer, 2026-12-01: /tentang-kami rebuilt as an editorial page with a Three.js hero and GSAP chapters.
test("/tentang-kami keeps the deep-link anchors, the verbatim welcome and the approved org chart", () => {
  const page = read("src/app/tentang-kami/page.tsx");
  for (const id of ['id="sambutan"', 'id="sejarah"', 'id="manajemen"', 'id="filosofi"']) {
    assert.ok(page.includes(id), `${id} must stay on the page`);
  }
  assert.match(page, /HOSPITAL_INFO\.director\.welcomeParagraphs\.map/);
  assert.match(page, /HISTORY_MILESTONES\.map/);
  assert.match(page, /<OrgChart \/>/);
  assert.match(page, /<AboutHeroCanvas \/>/);
  assert.doesNotMatch(page, /biome-ignore|eslint-disable|@ts-/);
});

test("the hero canvas loads three on demand, caps DPR, pauses off screen and disposes", () => {
  const canvas = read("src/components/about/AboutHeroCanvas.tsx");
  assert.match(canvas, /import\("three"\)/);
  assert.doesNotMatch(canvas, /^import .* from "three"/m, "three must not be in the initial bundle");
  assert.match(canvas, /Math\.min\(window\.devicePixelRatio, 2\)/);
  assert.match(canvas, /IntersectionObserver/);
  assert.match(canvas, /prefers-reduced-motion: reduce/);
  for (const call of ["geometry.dispose()", "material.dispose()", "renderer.dispose()", "setAnimationLoop(null)"]) {
    assert.ok(canvas.includes(call), `${call} must run on unmount`);
  }
});

test("the scroll choreography is reduced-motion aware, reverted on unmount and refreshed after load", () => {
  const motion = read("src/components/about/AboutChoreography.tsx");
  assert.match(motion, /registerPlugin\(useGSAP, ScrollTrigger\)/);
  assert.match(motion, /prefers-reduced-motion: no-preference/);
  assert.match(motion, /motion\.revert\(\)/);
  assert.match(motion, /fonts\?\.ready\.then\(refresh\)/);
  assert.match(motion, /ease: "power3\.out"/);
  const css = read("src/components/about/AboutPage.module.css");
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.doesNotMatch(css, /box-shadow: 0 [^n]/, "no drop shadows on the editorial page");
});

// Gaffer, 2026-12-01: the Komisaris, Direksi & Komite Medik list becomes a chart; Sambutan and Sejarah share one row.
test("Komisaris, Direksi & Komite Medik is an org chart whose names all come from LEADERSHIP_TEAM", () => {
  const data = read("src/data/hospitals.ts");
  const start = data.indexOf("export const GOVERNANCE_CHART");
  assert.ok(start >= 0, "GOVERNANCE_CHART is missing");
  const chart = data.slice(start, data.indexOf("\n};\n", start));
  const holders = chart.match(/\bholder: /g) ?? [];
  assert.equal((chart.match(/\btitle: "/g) ?? []).length, holders.length, "every box needs a holder");
  assert.equal(holders.length, 7);
  assert.equal((chart.match(/leaderName\("/g) ?? []).length, 3 + 6, "board members plus six posts, all from LEADERSHIP_TEAM");
  assert.doesNotMatch(chart, /(?:\+62|\b08)\d{7,}/, "no phone numbers in the chart");
  const page = read("src/app/tentang-kami/page.tsx");
  assert.match(page, /<OrgChart root=\{GOVERNANCE_CHART\}/);
  assert.doesNotMatch(page, /GROUP_ORDER/, "the leadership list was replaced by the chart");
});

test("Sambutan (left) and Sejarah (right) sit in one two-column row", () => {
  const page = read("src/app/tentang-kami/page.tsx");
  const pair = page.indexOf("styles.pair}");
  const welcome = page.indexOf('id="sambutan"');
  const history = page.indexOf('id="sejarah"');
  assert.ok(pair >= 0 && pair < welcome && welcome < history, "Sambutan then Sejarah inside the pair");
  assert.match(read("src/components/about/AboutPage.module.css"), /\.pair \{[^}]*\}\s*@media \(min-width: 1024px\) \{\s*\.pair \{\s*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);/);
});
