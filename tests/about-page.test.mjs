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
