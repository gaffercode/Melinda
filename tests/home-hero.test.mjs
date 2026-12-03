import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");

// Gaffer, 2026-12-02: the inpatient room maternity photograph is the homepage hero, with Three.js silk layer and GSAP motion.
test("Homepage hero renders the inpatient room maternity image with high-priority preload and accessible bilingual alt", () => {
  const media = read("src/components/home/HomeHeroMedia.tsx");
  const heroPath = join(ROOT, "public/media/hero/maternity-hero.webp");
  assert.ok(existsSync(heroPath), "public/media/hero/maternity-hero.webp must exist");
  assert.ok(statSync(heroPath).size < 250_000, `maternity-hero.webp must stay lightweight (<250 KB), got ${statSync(heroPath).size}`);

  for (const attr of [
    /src:\s*"\/media\/hero\/maternity-hero\.webp"/,
    /preload\(HERO_IMAGE\.src,\s*\{\s*as:\s*"image",\s*fetchPriority:\s*"high"\s*\}\)/,
    /fetchPriority="high"/,
    /object-cover/,
    /kamar rawat inap RSIA Melinda DHAI Kediri/,
    /inpatient room at RSIA Melinda DHAI Kediri/,
  ]) {
    assert.match(media, attr);
  }
  assert.doesNotMatch(media, /<video\b/, "hero uses the still inpatient room photograph instead of video");
});

test("Homepage hero canvas caps the pixel ratio, loads Three.js late and disposes everything", () => {
  const canvas = read("src/components/home/HomeHeroCanvas.tsx");
  assert.match(canvas, /Math\.min\(window\.devicePixelRatio, 2\)/);
  assert.match(canvas, /import\("three"\)/);
  assert.match(canvas, /requestIdleCallback/);
  assert.match(canvas, /prefers-reduced-motion: reduce/);
  for (const call of ["geometry.dispose()", "material.dispose()", "renderer.dispose()", "renderer.forceContextLoss()", "setAnimationLoop(null)"]) {
    assert.ok(canvas.includes(call), `teardown must call ${call}`);
  }
});

test("Homepage hero motion is scoped, honours reduced motion and never hides server-painted copy", () => {
  const motion = read("src/components/home/useHomeHeroMotion.ts");
  const home = read("src/components/home/MelindaHomepageExact.tsx");
  assert.match(motion, /useGSAP\(/);
  assert.match(motion, /\{ scope \}/);
  assert.match(motion, /\(prefers-reduced-motion: no-preference\)/);
  assert.match(motion, /if \(!firstRenderWasHydration\.current\)/, "copy reveal runs only on client-side navigation");
  assert.match(motion, /scrollTrigger/);
  assert.match(home, /<HomeHeroMedia \/>/);
  assert.match(home, /useHomeHeroMotion\(heroRef\)/);
  assert.ok(home.includes('id="homepage"'));
  for (const file of ["src/components/home/HomeHeroMedia.tsx", "src/components/home/HomeHeroCanvas.tsx", "src/components/home/useHomeHeroMotion.ts"]) {
    assert.doesNotMatch(read(file), /biome-ignore|eslint-disable|@ts-|markers: true/);
  }
});

test("Unused anatomy helper and retired hero video assets stay deleted while MIT license remains", () => {
  assert.equal(existsSync(join(ROOT, "vendor/anatomy/iso-kit.ts")), false, "vendor/anatomy/iso-kit.ts must be removed");
  assert.equal(existsSync(join(ROOT, "vendor/anatomy/LICENSE")), true, "vendor/anatomy/LICENSE must remain for OximeterFigure");
  for (const dead of [
    "public/media/hero/welcome.mp4",
    "public/media/hero/welcome.webm",
    "public/media/hero/welcome-poster.webp",
    "public/media/hero/welcome-id.vtt",
    "public/media/hero/welcome-en.vtt",
  ]) {
    assert.equal(existsSync(join(ROOT, dead)), false, `${dead} must stay removed`);
  }
});

test("Header places promo strip above sticky navbar for zero-jitter scroll height and preserves utility bar", () => {
  const header = read("src/components/layout/TopBarAndHeader.tsx");
  const promoIdx = header.indexOf("data-promo-strip");
  const headerIdx = header.indexOf('id="navbar"');
  const utilityIdx = header.indexOf('aria-label="Top Navigation"');
  assert.ok(promoIdx !== -1, "promo strip must carry data-promo-strip");
  assert.ok(headerIdx !== -1 && promoIdx < headerIdx, "promo strip must render before sticky #navbar");
  assert.ok(utilityIdx > headerIdx, "Top Navigation utility bar (WA & IGD) must stay inside sticky #navbar");
  assert.match(header, /data-scrolled=\{isScrolled \? "true" : "false"\}/);
  assert.match(header, /motion-reduce:transition-none/);
});

test("Homepage hero includes a scroll indicator cue to #counter-bar above the fold and keeps pinned #counter-bar non-blocking at y=0", () => {
  const home = read("src/components/home/MelindaHomepageExact.tsx");
  const motion = read("src/components/home/useHomeHeroMotion.ts");
  const css = read("src/app/globals.css");
  const choreo = read("src/components/home/useHomepageScrollChoreography.ts");
  const openingStage = read("src/components/home/choreography/openingStage.ts");
  const cueIdx = home.indexOf("data-hero-scroll-cue");
  const cardsIdx = home.indexOf("Aligned 2-Column Hero Cards Row");
  assert.ok(cueIdx !== -1, "scroll cue must exist");
  assert.ok(cardsIdx !== -1 && cueIdx < cardsIdx, "scroll cue must sit above the hero cards row so it is visible above the fold at y=0");
  assert.match(home, /href="#counter-bar"/);
  assert.match(home, /Gulir ke layanan/);
  assert.match(home, /Scroll to services/);
  assert.match(motion, /scrollCueFadeEnd/);
  assert.match(motion, /\[data-hero-scroll-cue\]/);
  assert.match(css, /\[data-stage-sheet\][\s\S]*?pointer-events:\s*none;/, "pinned #counter-bar must not intercept clicks on hero shortcut tiles at y=0");
  assert.match(choreo, /registerOpeningStage/, "choreography hook must wire registerOpeningStage");
  assert.match(openingStage, /counterBar\.style\.pointerEvents/, "pinned #counter-bar must toggle pointer-events interactively during scroll");
});

test("Homepage hero uses cinematic responsive height and subtle dark lighting veil over the inpatient room photo", () => {
  const media = read("src/components/home/HomeHeroMedia.tsx");
  const home = read("src/components/home/MelindaHomepageExact.tsx");

  assert.doesNotMatch(home, /lg:min-h-\[860px\]/, "legacy fixed 860px hero height must stay replaced with responsive svh cinematic height");
  assert.match(home, /lg:min-h-\[clamp\(680px,calc\(94svh-var\(--site-header-height,104px\)\),880px\)\]/);
  assert.match(media, /h-\[clamp\(/);
  assert.match(media, /overflow-hidden/);
  assert.match(media, /object-cover/);
  assert.match(media, /data-hero-lighting-veil/);
  assert.match(media, /--hero-dark-top/);
});

test("Site container width and background palette match Siloam crisp white rhythm (1600px max / 60px desktop inset, #ffffff + #f7fafb)", () => {
  const css = read("src/app/globals.css");
  const media = read("src/components/home/HomeHeroMedia.tsx");
  const home = read("src/components/home/MelindaHomepageExact.tsx");
  assert.match(css, /\.siloam-container\s*\{[\s\S]*?max-width:\s*1600px;/);
  assert.match(css, /padding-left:\s*3\.75rem;\s*padding-right:\s*3\.75rem;/);
  assert.match(css, /--page-background-1:\s*#f7fafb;/);
  assert.doesNotMatch(home, /#f4f1ec/i, "dull warm beige #f4f1ec must not return on homepage hero");
  assert.doesNotMatch(media, /#f4f1ec|244,\s*241,\s*236/i, "hero dissolve must blend into crisp #ffffff");
});
