import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");

test("Pusat Unggulan mounts bespoke description-matched GSAP clinical motion for all 8 units with reduced-motion and off-screen pause", () => {
  const page = read("src/app/pusat-unggulan/page.tsx");
  const showcase = read("src/components/hospital/PusatUnggulanShowcase.tsx");
  const art = read("src/components/hospital/CoeClinicalMotionArt.tsx");

  assert.match(page, /<PusatUnggulanShowcase items=\{CENTERS_OF_EXCELLENCE\} \/>/);
  assert.match(showcase, /gsap\.registerPlugin\(useGSAP, ScrollTrigger\)/);
  assert.match(showcase, /prefers-reduced-motion: no-preference/);
  assert.match(showcase, /CoeClinicalMotionArt/);
  assert.match(showcase, /clearProps: "transform,opacity,visibility"/);

  assert.match(art, /useGSAP\(/);
  assert.match(art, /prefers-reduced-motion: no-preference/);
  assert.match(art, /IntersectionObserver/);
  assert.match(art, /autoRound: false/);
  assert.match(art, /timeScale:/);

  const expectedSlugs = [
    "ibu-dan-anak",
    "obgyn-fetomaternal",
    "anak-perinatologi",
    "penyakit-dalam",
    "laktasi-nutrisi",
    "anestesi-perioperatif",
    "diagnostik-nipt",
    "gawat-darurat-igd",
  ];
  for (const slug of expectedSlugs) {
    assert.ok(art.includes(`case "${slug}"`), `CoeClinicalMotionArt must define motion timeline for ${slug}`);
    assert.ok(art.includes(`slug === "${slug}"`), `CoeClinicalMotionArt must render clinical vector scene for ${slug}`);
  }

  for (const file of [
    "src/components/hospital/PusatUnggulanShowcase.tsx",
    "src/components/hospital/CoeClinicalMotionArt.tsx",
  ]) {
    assert.doesNotMatch(read(file), /biome-ignore|eslint-disable|@ts-|markers: true/);
  }
});

test("Pusat Unggulan header is a window onto the stage while the unit cells stay solid", () => {
  const page = readFileSync(join(ROOT, "src/app/pusat-unggulan/page.tsx"), "utf8");
  const header = readFileSync(join(ROOT, "src/components/layout/EditorialPageHeader.tsx"), "utf8");
  const showcase = readFileSync(join(ROOT, "src/components/hospital/PusatUnggulanShowcase.tsx"), "utf8");
  assert.match(page, /stageChapter="units"/);
  assert.doesNotMatch(page, /min-h-screen bg-white/);
  assert.match(header, /data-stage-chapter=\{stageChapter\}/);
  assert.match(showcase, /border-r border-b border-\[#e2e8f0\] bg-white/, "unit cells keep a solid reading surface");
});
