import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");

// Gaffer, 2026-12-02: Belooussoff-inspired silky 60fps GSAP ScrollTrigger + Three.js GLSL homepage choreography.
test("Header, smooth scroll inertia, and reading progress hairline use GPU GSAP ScrollTrigger without scroll-frame React re-renders", () => {
  const header = read("src/components/layout/TopBarAndHeader.tsx");
  const progress = read("src/components/easyui/ScrollProgressNav.tsx");
  const smooth = read("src/components/layout/SmoothScrollProvider.tsx");
  const layout = read("src/app/layout.tsx");

  assert.match(header, /gsap\.registerPlugin\(useGSAP, ScrollTrigger\)/);
  assert.match(header, /ScrollTrigger\.create\(/);
  assert.match(header, /data-header-wordmark/);
  assert.match(header, /melinda-roll/);
  assert.doesNotMatch(header, /window\.addEventListener\("scroll"/, "manual scroll listener replaced by ScrollTrigger");
  assert.match(header, /IGD/);

  assert.match(progress, /gsap\.registerPlugin\(useGSAP, ScrollTrigger\)/);
  assert.match(progress, /scaleX: 1/);
  assert.match(progress, /prefers-reduced-motion: no-preference/);
  assert.match(progress, /prefers-reduced-motion: reduce/);
  assert.doesNotMatch(progress, /useState\(/, "ScrollProgressNav must drive scaleX directly via GSAP without per-frame setState");
  assert.doesNotMatch(progress, /biome-ignore|eslint-disable|@ts-|markers: true/);

  assert.match(smooth, /gsap\.ticker\.lagSmoothing\(0\)/);
  assert.match(smooth, /ScrollTrigger\.update\(\)/);
  assert.match(smooth, /prefers-reduced-motion: no-preference/);
  assert.match(smooth, /dialog\[open\]/);
  assert.match(layout, /<SmoothScrollProvider \/>/);
});

test("Homepage Belooussoff choreography runs a zero-rerender 6-plate horizontal track, single-parent darkzone morph, documentary pin + wipe, and ScrollTrigger.sort()", () => {
  const hook = read("src/components/home/useHomepageScrollChoreography.ts");
  const home = read("src/components/home/MelindaHomepageExact.tsx");
  const reviews = read("src/components/home/MelindaLocationAndReviews.tsx");
  const footer = read("src/components/layout/SiteFooter.tsx");

  assert.match(hook, /gsap\.registerPlugin\(useGSAP, ScrollTrigger, ScrollToPlugin\)/);
  assert.match(hook, /prefers-reduced-motion: no-preference/);
  assert.match(hook, /wide: "\(min-width: 1024px\)"/);
  assert.match(hook, /id: "home-hero-stage"/);
  assert.match(hook, /id: "home-coe-horizontal"/);
  assert.match(hook, /id: "home-director-story"/);
  assert.match(hook, /refreshPriority: 3/);
  assert.match(hook, /refreshPriority: 2/);
  assert.match(hook, /refreshPriority: 1/);
  assert.match(hook, /ScrollTrigger\.sort\(\)/);
  assert.match(hook, /anticipatePin: 0/);
  assert.doesNotMatch(hook, /anticipatePin: 1/, "anticipatePin: 1 causes early -18px pin jumps under synchronous SmoothScrollProvider");
  assert.match(hook, /invalidateOnRefresh: true/);
  assert.match(hook, /focalMaxDrop/);
  assert.match(hook, /innerParallaxPx/);
  assert.match(hook, /data-stage-bg/);
  assert.match(hook, /data-darkzone-veil/);
  assert.match(hook, /gsap\.quickSetter/);
  assert.doesNotMatch(hook, /tile\.getBoundingClientRect\(\)/, "horizontal track must use cached geometry + quickSetter with zero per-frame layout thrashing");
  assert.doesNotMatch(hook, /backgroundColor:\s*"#0f172a"/, "darkzone must use GPU opacity veil instead of main-thread backgroundColor paint");
  assert.match(hook, /delete coeSection\.dataset\.showcaseMode/);
  assert.match(hook, /document\.fonts\?\.ready\.then/);
  assert.match(hook, /window\.addEventListener\("load"/);
  assert.match(hook, /sectionReveal\(/);
  assert.match(hook, /clearProps: "transform,opacity,visibility"/);
  assert.doesNotMatch(hook, /setCoeStart/, "horizontal track must never trigger React setState during scroll");
  assert.doesNotMatch(hook, /biome-ignore|eslint-disable|@ts-|markers: true/);

  // Verify top-to-bottom section registration order.
  const order = [
    "SECTION 1–2: BELOOUSSOFF OPENING PINNED STAGE",
    "SECTION 3: PUSAT UNGGULAN",
    "SHARED #melindaDarkzone",
    "SECTION 4: LAYANAN MEDIS",
    "SECTION 5: SAMBUTAN DIREKTUR",
    "SECTION 6: PENDAFTARAN POLIKLINIK",
    "SECTION 6A & AKREDITASI",
    "SECTION 6B: LOKASI PETA",
    "SECTION 7: KALKULATOR KEHAMILAN",
    "SECTION 8: JURNAL KESEHATAN",
  ].map((marker) => hook.indexOf(marker));
  assert.ok(order.every((idx) => idx > 0), "every homepage section must be registered in choreography hook");
  assert.deepEqual([...order].sort((a, b) => a - b), order, "ScrollTriggers must be created strictly top-to-bottom");

  // Verify all 6 COE plates stay mounted inside the horizontal track and darkzone/wipe hooks exist.
  assert.doesNotMatch(home, /visibleCoeCards/, "all 6 COE plates must stay mounted inside the GPU track");
  for (const attr of [
    "useHomepageScrollChoreography",
    "DirectorAmbientCanvas",
    "data-hero-stage",
    "data-hero-foreground",
    "data-stage-sheet",
    "data-stage-editorial",
    "data-home-partner-head",
    "data-home-partner-logo",
    "data-coe-rule",
    "data-coe-viewport",
    "data-coe-track",
    "data-coe-tile",
    "data-coe-img",
    "data-coe-nav-btn",
    "data-coe-counter",
    "data-coe-progress",
    'id="melindaDarkzone"',
    "data-service-item",
    "data-service-rule",
    "data-director-photo",
    "data-director-watermark",
    "data-director-reveal",
    "data-melinda-wipe",
    "data-appointment-card",
    "data-appointment-photo",
    "data-news-card",
    "data-accred-item",
    "melinda-mask",
    "melinda-roll",
  ]) {
    assert.ok(home.includes(attr), `MelindaHomepageExact.tsx must wire ${attr}`);
  }

  const calcSection = read("src/components/home/sections/MaternalCalculatorSection.tsx");
  for (const attr of ["data-calc-card", "data-calc-step"]) {
    assert.ok(calcSection.includes(attr), `MaternalCalculatorSection.tsx must wire ${attr}`);
  }

  const journalSection = read("src/components/home/sections/HomepageJournalSection.tsx");
  for (const attr of ["data-article-sidebar", "data-article-card"]) {
    assert.ok(journalSection.includes(attr), `HomepageJournalSection.tsx must wire ${attr}`);
  }

  for (const attr of ["data-location-map", "data-reviews-panel", "data-rating-bar", "tabular-nums", "melinda-mask"]) {
    assert.ok(reviews.includes(attr), `MelindaLocationAndReviews.tsx must wire ${attr}`);
  }

  assert.match(footer, /gsap\.registerPlugin\(useGSAP, ScrollTrigger\)/);
  assert.match(footer, /prefers-reduced-motion: no-preference/);
  assert.match(footer, /footerCurtain/);
  assert.match(footer, /data-referral-rule/);
});

test("Three.js GLSL hero silk shader and director ambient canvas cap DPR, read scrollTelemetry, and dispose all GPU resources", () => {
  const heroCanvas = read("src/components/home/HomeHeroCanvas.tsx");
  const directorCanvas = read("src/components/home/DirectorAmbientCanvas.tsx");

  assert.match(heroCanvas, /scrollTelemetry/);
  assert.match(heroCanvas, /stageProgress/);
  assert.match(heroCanvas, /silkFragmentShader/);
  assert.match(heroCanvas, /silkGeometry\.dispose\(\)/);
  assert.match(heroCanvas, /silkMaterial\.dispose\(\)/);

  assert.match(directorCanvas, /import\("three"\)/);
  assert.match(directorCanvas, /Math\.min\(window\.devicePixelRatio, 2\)/);
  assert.match(directorCanvas, /prefers-reduced-motion: reduce/);
  assert.match(directorCanvas, /scrollTelemetry/);
  for (const call of ["geometry.dispose()", "material.dispose()", "renderer.dispose()", "renderer.forceContextLoss()", "setAnimationLoop(null)"]) {
    assert.ok(directorCanvas.includes(call), `DirectorAmbientCanvas teardown must call ${call}`);
  }
  assert.doesNotMatch(directorCanvas, /biome-ignore|eslint-disable|@ts-/);
});

test("Typography and editorial motion tokens enforce balanced headings, pretty wrapping, .melinda-roll, .melinda-mask, and curtain footer", () => {
  const css = read("src/app/globals.css");
  assert.match(css, /\.melinda-h1\s*\{[\s\S]*?text-wrap:\s*balance;/);
  assert.match(css, /\.melinda-h2\s*\{[\s\S]*?text-wrap:\s*balance;/);
  assert.match(css, /\.melinda-body\s*\{[\s\S]*?text-wrap:\s*pretty;/);
  assert.match(css, /\.melinda-roll\s*\{/);
  assert.match(css, /cubic-bezier\(0\.76,\s*0,\s*0\.24,\s*1\)/);
  assert.match(css, /\.melinda-mask\s*\{/);
  assert.match(css, /data-footer-curtain="active"/);
  assert.doesNotMatch(css, /\.siloam-card\s*\{|\.siloam-mysiloam-banner\s*\{/, "dead legacy CSS classes must stay removed");
});
