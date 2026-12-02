import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");

// Gaffer, 2026-12-02: Option B — Editorial Showcase GSAP ScrollTrigger choreography from header through footer.
test("Header and reading progress hairline use GPU GSAP ScrollTrigger without scroll-frame React re-renders", () => {
  const header = read("src/components/layout/TopBarAndHeader.tsx");
  const progress = read("src/components/easyui/ScrollProgressNav.tsx");

  assert.match(header, /gsap\.registerPlugin\(useGSAP, ScrollTrigger\)/);
  assert.match(header, /ScrollTrigger\.create\(/);
  assert.match(header, /data-header-wordmark/);
  assert.doesNotMatch(header, /window\.addEventListener\("scroll"/, "manual scroll listener replaced by ScrollTrigger");
  assert.match(header, /IGD/);

  assert.match(progress, /gsap\.registerPlugin\(useGSAP, ScrollTrigger\)/);
  assert.match(progress, /scaleX: 1/);
  assert.match(progress, /prefers-reduced-motion: no-preference/);
  assert.match(progress, /prefers-reduced-motion: reduce/);
  assert.doesNotMatch(progress, /useState\(/, "ScrollProgressNav must drive scaleX directly via GSAP without per-frame setState");
  assert.doesNotMatch(progress, /biome-ignore|eslint-disable|@ts-|markers: true/);
});

test("Homepage Editorial Showcase choreography pins #siloamCoes on desktop only, runs top-to-bottom, and honours reduced motion", () => {
  const hook = read("src/components/home/useHomepageScrollChoreography.ts");
  const home = read("src/components/home/SiloamHomepageExact.tsx");
  const reviews = read("src/components/home/MelindaLocationAndReviews.tsx");
  const footer = read("src/components/layout/SiteFooter.tsx");

  assert.match(hook, /gsap\.registerPlugin\(useGSAP, ScrollTrigger, ScrollToPlugin\)/);
  assert.match(hook, /prefers-reduced-motion: no-preference/);
  assert.match(hook, /wide: "\(min-width: 1024px\)"/);
  assert.match(hook, /id: "home-coe-showcase"/);
  assert.match(hook, /pin: true/);
  assert.match(hook, /anticipatePin: 1/);
  assert.match(hook, /invalidateOnRefresh: true/);
  assert.match(hook, /delete coeSection\.dataset\.showcaseMode/);
  assert.match(hook, /document\.fonts\?\.ready\.then/);
  assert.match(hook, /ScrollTrigger\.batch\(/);
  assert.match(hook, /clearProps: "transform,opacity,visibility"/);
  assert.doesNotMatch(hook, /biome-ignore|eslint-disable|@ts-|markers: true/);

  // Verify top-to-bottom creation order so pinSpacing on #siloamCoes propagates cleanly to downstream triggers.
  const order = [
    "SECTION 2: PARTNER",
    "SECTION 3: PUSAT UNGGULAN",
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

  // Verify DOM data hooks exist across homepage sections, reviews, and footer stepper.
  for (const attr of [
    "useHomepageScrollChoreography",
    "data-home-partner-head",
    "data-home-partner-logo",
    "data-coe-rule",
    "data-coe-progress",
    "data-coe-card",
    "data-service-item",
    "data-service-rule",
    "data-director-photo",
    "data-director-reveal",
    "data-appointment-card",
    "data-appointment-photo",
    "data-news-card",
    "data-accred-item",
    "data-calc-card",
    "data-calc-step",
    "data-article-sidebar",
    "data-article-card",
  ]) {
    assert.ok(home.includes(attr), `SiloamHomepageExact.tsx must wire ${attr}`);
  }

  for (const attr of ["data-location-map", "data-reviews-panel", "data-rating-bar", "tabular-nums"]) {
    assert.ok(reviews.includes(attr), `MelindaLocationAndReviews.tsx must wire ${attr}`);
  }

  assert.match(footer, /gsap\.registerPlugin\(useGSAP, ScrollTrigger\)/);
  assert.match(footer, /prefers-reduced-motion: no-preference/);
  assert.match(footer, /data-referral-rule/);
});

test("Typography tokens enforce balanced headings and pretty body wrapping", () => {
  const css = read("src/app/globals.css");
  assert.match(css, /\.melinda-h1\s*\{[\s\S]*?text-wrap:\s*balance;/);
  assert.match(css, /\.melinda-h2\s*\{[\s\S]*?text-wrap:\s*balance;/);
  assert.match(css, /\.melinda-body\s*\{[\s\S]*?text-wrap:\s*pretty;/);
});
