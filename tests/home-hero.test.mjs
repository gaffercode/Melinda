import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");

// Gaffer, 2026-12-02: the welcome video is the homepage hero, with a Three.js light layer and GSAP motion.
test("Homepage hero plays the welcome video muted, inline, pausable, with its first frame as poster", () => {
  const media = read("src/components/home/HomeHeroMedia.tsx");
  for (const file of ["public/media/hero/welcome.mp4", "public/media/hero/welcome-poster.webp"]) {
    assert.ok(existsSync(join(ROOT, file)), `${file} must exist`);
  }
  for (const attr of [/\bmuted\b/, /\bplaysInline\b/, /\bloop\b/, /poster=\{HERO_VIDEO\.poster\}/, /preload="none"/]) {
    assert.match(media, attr);
  }
  assert.doesNotMatch(media, /autoPlay/, "playback starts from JS after the motion and data checks");
  assert.match(media, /prefers-reduced-motion: reduce/);
  assert.match(media, /saveData/);
  assert.match(media, /IntersectionObserver/);
  assert.match(media, /Jeda video sambutan/);
  assert.match(media, /Putar video sambutan/);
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
  const home = read("src/components/home/SiloamHomepageExact.tsx");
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

test("Retired hero photo and unused anatomy helper are deleted while MIT license stays", () => {
  assert.equal(existsSync(join(ROOT, "public/media/hero/maternity-hero.webp")), false, "maternity-hero.webp must be removed");
  assert.equal(existsSync(join(ROOT, "vendor/anatomy/iso-kit.ts")), false, "vendor/anatomy/iso-kit.ts must be removed");
  assert.equal(existsSync(join(ROOT, "vendor/anatomy/LICENSE")), true, "vendor/anatomy/LICENSE must remain for OximeterFigure");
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

test("Homepage hero includes a scroll indicator cue to #counter-bar above the fold that fades on scroll under motion", () => {
  const home = read("src/components/home/SiloamHomepageExact.tsx");
  const motion = read("src/components/home/useHomeHeroMotion.ts");
  const cueIdx = home.indexOf("data-hero-scroll-cue");
  const cardsIdx = home.indexOf("Aligned 2-Column Hero Cards Row");
  assert.ok(cueIdx !== -1, "scroll cue must exist");
  assert.ok(cardsIdx !== -1 && cueIdx < cardsIdx, "scroll cue must sit above the hero cards row so it is visible above the fold at y=0");
  assert.match(home, /href="#counter-bar"/);
  assert.match(home, /Gulir ke layanan/);
  assert.match(home, /Scroll to services/);
  assert.match(motion, /scrollCueFadeEnd/);
  assert.match(motion, /\[data-hero-scroll-cue\]/);
});

test("Homepage hero provides WebVTT captions (ID/EN) and an accessible mute/unmute toggle", () => {
  const media = read("src/components/home/HomeHeroMedia.tsx");
  const vttIdPath = join(ROOT, "public/media/hero/welcome-id.vtt");
  const vttEnPath = join(ROOT, "public/media/hero/welcome-en.vtt");
  assert.ok(existsSync(vttIdPath), "welcome-id.vtt must exist");
  assert.ok(existsSync(vttEnPath), "welcome-en.vtt must exist");

  const vttId = readFileSync(vttIdPath, "utf8");
  const vttEn = readFileSync(vttEnPath, "utf8");
  assert.match(vttId, /^WEBVTT\r?\n/);
  assert.match(vttId, /Selamat datang di RSIA Melinda Kediri\./);
  assert.match(vttId, /Saya Melinda\./);
  assert.match(vttId, /menerima Anda sebagai pasien kami\./);
  assert.match(vttEn, /^WEBVTT\r?\n/);
  assert.match(vttEn, /Welcome to RSIA Melinda Kediri\./);

  for (const pattern of [
    /welcome-id\.vtt/,
    /welcome-en\.vtt/,
    /<track[\s\S]*kind="captions"/,
    /aria-pressed=\{!muted\}/,
    /Nyalakan suara video sambutan/,
    /Bisukan video sambutan/,
    /Unmute welcome video/,
    /Mute welcome video/,
    /data-hero-caption/,
    /aria-live="polite"/,
    /aria-atomic="true"/,
    /cuechange/,
  ]) {
    assert.match(media, pattern);
  }
  assert.doesNotMatch(
    media,
    /\{!muted && activeCaption \?\s*\(\s*<div[\s\S]*?data-hero-caption/,
    "aria-live caption container must stay mounted in the DOM so screen readers announce Cue 1 reliably",
  );
});

test("Homepage hero uses compact responsive height, lightweight multi-source video, and subtle dark lighting veil", () => {
  const media = read("src/components/home/HomeHeroMedia.tsx");
  const home = read("src/components/home/SiloamHomepageExact.tsx");
  const mp4Path = join(ROOT, "public/media/hero/welcome.mp4");
  const webmPath = join(ROOT, "public/media/hero/welcome.webm");
  assert.ok(existsSync(webmPath), "welcome.webm must exist for VP9 progressive enhancement");
  assert.ok(statSync(mp4Path).size < 1_500_000, `welcome.mp4 must stay lightweight (<1.5 MB), got ${statSync(mp4Path).size}`);
  assert.ok(statSync(webmPath).size < 1_500_000, `welcome.webm must stay lightweight (<1.5 MB), got ${statSync(webmPath).size}`);

  assert.doesNotMatch(home, /lg:min-h-\[860px\]/, "legacy fixed 860px hero height must stay replaced with responsive svh cinematic height");
  assert.match(home, /lg:min-h-\[clamp\(680px,calc\(94svh-var\(--site-header-height,104px\)\),880px\)\]/);
  assert.match(media, /h-\[clamp\(/);
  assert.match(media, /overflow-hidden/);
  assert.match(media, /object-cover/);
  assert.match(media, /type="video\/webm"/);
  assert.match(media, /type="video\/mp4"/);
  assert.match(media, /data-hero-lighting-veil/);
  assert.match(media, /--hero-dark-top/);
});

test("Site container width and background palette match Siloam crisp white rhythm (1600px max / 60px desktop inset, #ffffff + #f7fafb)", () => {
  const css = read("src/app/globals.css");
  const media = read("src/components/home/HomeHeroMedia.tsx");
  const home = read("src/components/home/SiloamHomepageExact.tsx");
  assert.match(css, /\.siloam-container\s*\{[\s\S]*?max-width:\s*1600px;/);
  assert.match(css, /padding-left:\s*3\.75rem;\s*padding-right:\s*3\.75rem;/);
  assert.match(css, /--page-background-1:\s*#f7fafb;/);
  assert.doesNotMatch(home, /#f4f1ec/i, "dull warm beige #f4f1ec must not return on homepage hero");
  assert.doesNotMatch(media, /#f4f1ec|244,\s*241,\s*236/i, "video dissolve must blend into crisp #ffffff");
});
