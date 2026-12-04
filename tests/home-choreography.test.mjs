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
  const smooth = read("src/components/layout/MotionProvider.tsx");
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

  // Gaffer, 2026-12-04: Lenis replaces the hand-rolled wheel smoother; it runs on gsap.ticker.
  assert.match(smooth, /new Lenis\(/);
  assert.match(smooth, /autoRaf: false/);
  assert.match(smooth, /lenis\.on\("scroll", ScrollTrigger\.update\)/);
  assert.match(smooth, /gsap\.ticker\.add\(raf\)/);
  assert.match(smooth, /gsap\.ticker\.lagSmoothing\(0\)/);
  assert.match(smooth, /allowNestedScroll: true/);
  assert.match(smooth, /shouldSmoothScroll\(/);
  assert.match(smooth, /dialog\[open\]/);
  assert.match(smooth, /lenis\.destroy\(\)/);
  assert.match(layout, /<MotionProvider \/>/);
  assert.throws(() => read("src/components/layout/SmoothScrollProvider.tsx"), /ENOENT/);
});

test("Homepage Belooussoff choreography runs a zero-rerender 6-plate horizontal track, single-parent darkzone morph, documentary pin + wipe, and ScrollTrigger.sort()", () => {
  const hook = read("src/components/home/useHomepageScrollChoreography.ts");
  const shared = read("src/components/home/choreography/shared.ts");
  const openingStage = read("src/components/home/choreography/openingStage.ts");
  const coeTrack = read("src/components/home/choreography/coeHorizontalTrack.ts");
  const darkzoneDirector = read("src/components/home/choreography/darkzoneAndDirector.ts");
  const lowerSections = read("src/components/home/choreography/lowerSections.ts");
  const choreographyModules = [
    ["useHomepageScrollChoreography.ts", hook],
    ["choreography/shared.ts", shared],
    ["choreography/openingStage.ts", openingStage],
    ["choreography/coeHorizontalTrack.ts", coeTrack],
    ["choreography/darkzoneAndDirector.ts", darkzoneDirector],
    ["choreography/lowerSections.ts", lowerSections],
  ];
  const home = read("src/components/home/MelindaHomepageExact.tsx");
  const reviews = read("src/components/home/MelindaLocationAndReviews.tsx");
  const footer = read("src/components/layout/SiteFooter.tsx");

  // Single orchestrator hook with ONE useGSAP() and ONE gsap.matchMedia().
  assert.match(hook, /gsap\.registerPlugin\(useGSAP, ScrollTrigger, ScrollToPlugin\)/);
  assert.match(hook, /export \{ HOME_CHOREOGRAPHY \} from "\.\/choreography\/shared"/);
  assert.match(hook, /prefers-reduced-motion: no-preference/);
  assert.match(hook, /wide: "\(min-width: 1024px\)"/);
  assert.equal((hook.match(/\buseGSAP\(/g) ?? []).length, 1, "must keep exactly one useGSAP() hook");
  assert.equal((hook.match(/gsap\.matchMedia\(/g) ?? []).length, 1, "must keep exactly one gsap.matchMedia() block");
  assert.match(hook, /document\.fonts\?\.ready\.then/);
  assert.match(hook, /if \(unmounted\) return;/, "fonts.ready callback must guard against post-unmount execution");
  assert.match(hook, /window\.addEventListener\("load"/);

  // Verify exact synchronous top-to-bottom invocation order inside motion.add(...).
  const motionAddIdx = hook.indexOf("motion.add(");
  assert.ok(motionAddIdx > 0, "orchestrator hook must register triggers inside motion.add(...)");
  const motionBody = hook.slice(motionAddIdx);
  const hookOrder = [
    "registerOpeningStage(ctx)",
    "registerCoeHorizontalTrack(ctx)",
    "registerDarkzoneAndDirector(ctx)",
    "registerLowerSections(ctx)",
    "ScrollTrigger.sort()",
    "ScrollTrigger.refresh()",
  ].map((call) => motionBody.indexOf(call));
  assert.ok(hookOrder.every((idx) => idx > 0), "orchestrator hook must call every registrar synchronously before sort/refresh");
  assert.deepEqual([...hookOrder].sort((a, b) => a - b), hookOrder, "registrars, sort(), and refresh() must run strictly top-to-bottom");

  // Verify shared helpers and tokens.
  assert.match(shared, /export const HOME_CHOREOGRAPHY/);
  assert.match(shared, /export function getHeaderHeight/);
  assert.match(shared, /export function createSectionReveal/);
  assert.match(shared, /export function createMaskReveal/);
  assert.match(shared, /export interface ChoreographyContext/);
  assert.match(shared, /clearProps: "transform,opacity,visibility"/);
  assert.match(shared, /focalMaxDrop/);
  assert.match(shared, /innerParallaxPx/);

  // Verify opening stage owner module (SECTION 1–2).
  assert.match(openingStage, /id: "home-hero-stage"/);
  assert.match(openingStage, /refreshPriority: 3/);
  assert.match(openingStage, /anticipatePin: 0/);
  assert.match(openingStage, /invalidateOnRefresh: true/);
  assert.match(openingStage, /data-stage-bg/);
  assert.match(openingStage, /data-stage-content/);
  assert.match(openingStage, /scrollTelemetry\.stageProgress/);
  assert.match(openingStage, /counterBar\.style\.pointerEvents/);
  assert.match(openingStage, /delete heroStage\.dataset\.stageMode/);

  // Verify COE horizontal track owner module (SECTION 3).
  assert.match(coeTrack, /id: "home-coe-horizontal"/);
  assert.match(coeTrack, /refreshPriority: 2/);
  assert.match(coeTrack, /anticipatePin: 0/);
  assert.match(coeTrack, /invalidateOnRefresh: true/);
  assert.match(coeTrack, /focalMaxDrop/);
  assert.match(coeTrack, /focalSlope/);
  assert.match(coeTrack, /innerParallaxPx/);
  assert.match(coeTrack, /gsap\.quickSetter/);
  assert.match(coeTrack, /delete coeSection\.dataset\.showcaseMode/);

  // Verify darkzone + services + director owner module (SHARED + SECTION 4–5).
  assert.match(darkzoneDirector, /data-darkzone-veil/);
  assert.match(darkzoneDirector, /id: "home-director-story"/);
  assert.match(darkzoneDirector, /refreshPriority: 1/);
  assert.match(darkzoneDirector, /anticipatePin: 0/);
  assert.match(darkzoneDirector, /invalidateOnRefresh: true/);
  const darkzoneOrder = [
    "SHARED #melindaDarkzone",
    "SECTION 4: LAYANAN MEDIS",
    "SECTION 5: SAMBUTAN DIREKTUR",
  ].map((marker) => darkzoneDirector.indexOf(marker));
  assert.ok(darkzoneOrder.every((idx) => idx > 0), "darkzoneAndDirector must register darkzone, services, and director sections");
  assert.deepEqual([...darkzoneOrder].sort((a, b) => a - b), darkzoneOrder, "darkzone, services, and director triggers must stay top-to-bottom");

  // Verify lower sections owner module (SECTION 6–8).
  assert.match(lowerSections, /sectionReveal\(/);
  const lowerOrder = [
    "SECTION 6: PENDAFTARAN POLIKLINIK",
    "SECTION 6A & AKREDITASI",
    "SECTION 6B: LOKASI PETA",
    "SECTION 7: KALKULATOR KEHAMILAN",
    "SECTION 8: JURNAL KESEHATAN",
  ].map((marker) => lowerSections.indexOf(marker));
  assert.ok(lowerOrder.every((idx) => idx > 0), "lowerSections must register sections 6 through 8");
  assert.deepEqual([...lowerOrder].sort((a, b) => a - b), lowerOrder, "lower section ScrollTriggers must stay strictly top-to-bottom");

  // Guardrails across ALL 6 choreography files.
  for (const [name, source] of choreographyModules) {
    assert.doesNotMatch(source, /anticipatePin: 1/, `${name}: anticipatePin: 1 causes early -18px pin jumps under synchronous SmoothScrollProvider`);
    assert.doesNotMatch(source, /tile\.getBoundingClientRect\(\)/, `${name}: horizontal track must use cached geometry + quickSetter with zero per-frame layout thrashing`);
    assert.doesNotMatch(source, /backgroundColor:\s*"#0f172a"/, `${name}: darkzone must use GPU opacity veil instead of main-thread backgroundColor paint`);
    assert.doesNotMatch(source, /setCoeStart/, `${name}: horizontal track must never trigger React setState during scroll`);
    assert.doesNotMatch(source, /biome-ignore|eslint-disable|@ts-|markers: true/, `${name}: forbidden lint/ts suppression or markers: true`);
  }

  // Verify all 6 COE plates stay mounted inside the horizontal track and darkzone/wipe hooks exist.
  assert.doesNotMatch(home, /visibleCoeCards/, "all 6 COE plates must stay mounted inside the GPU track");
  for (const attr of [
    "useHomepageScrollChoreography",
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

  for (const attr of ["data-location-map", "data-reviews-panel", "tabular-nums", "melinda-mask"]) {
    assert.ok(reviews.includes(attr), `MelindaLocationAndReviews.tsx must wire ${attr}`);
  }

  assert.match(footer, /gsap\.registerPlugin\(useGSAP, ScrollTrigger\)/);
  assert.match(footer, /prefers-reduced-motion: no-preference/);
  assert.doesNotMatch(footer, /footerCurtain/, "the curtain footer is replaced by the stage's footer chapter");
  assert.match(footer, /data-referral-rule/);
});

test("Homepage sections drive the stage camera through seven chapters without adding pins", () => {
  const home = read("src/components/home/MelindaHomepageExact.tsx");
  const chapters = [...home.matchAll(/data-stage-chapter="([a-z]+)"/g)].map((m) => m[1]);
  assert.deepEqual(chapters, ["hero", "trust", "track", "darkzone", "stories", "calm", "footer"]);
  assert.match(home, /id="melindaDarkzone" data-darkzone data-stage-chapter="darkzone" data-stage-window className="relative bg-transparent"/,
    "the darkzone is a window onto the stage; its GPU veil dims the fluid");

  const lower = read("src/components/home/choreography/lowerSections.ts");
  assert.match(lower, /clipPath: "inset\(12% 8% 12% 8% round 20px\)"/);
  for (const selector of ['"#promoHomepage [data-news-card] img"', '"#articleHomepage [data-article-card] img"']) {
    assert.ok(lower.includes(`mediaReveal(${selector}`), `${selector} must use the media-sized clip reveal`);
  }

  // Three homepage pins exist (hero stage, COE track, director documentary); the redesign adds none.
  const sources = ["openingStage", "coeHorizontalTrack", "darkzoneAndDirector", "lowerSections", "shared"].map((m) =>
    read(`src/components/home/choreography/${m}.ts`),
  );
  const pins = sources.join("\n").match(/pin: (true|[a-zA-Z.]+)/g) ?? [];
  assert.ok(pins.length <= 3, `homepage must keep at most 3 pins, found ${pins.length}`);
});

// Gaffer, 2026-12-04: one persistent WebGL stage replaces the hero, director and about canvases.
test("The persistent WebGL stage loads three late, reads scrollTelemetry, caps DPR and disposes all GPU resources", () => {
  const stage = read("src/components/webgl/StageCanvas.tsx");
  const engine = read("src/webgl/engine.ts");
  const layout = read("src/app/layout.tsx");

  assert.match(layout, /<StageCanvas \/>/);
  assert.match(layout, /relative z-\[1\]/, "the app shell must sit above the fixed stage");
  assert.match(stage, /import\("@\/webgl\/engine"\)/);
  assert.doesNotMatch(stage, /^import .* from "three"/m, "three must not enter the initial bundle");
  assert.match(stage, /requestIdleCallback/);
  assert.match(stage, /prefers-reduced-motion: reduce/);
  assert.match(stage, /aria-hidden="true"/);
  assert.match(stage, /revertOnUpdate: true/);
  assert.match(engine, /scrollTelemetry/);
  assert.match(engine, /Math\.min\(window\.devicePixelRatio, tier\.dpr\)/);
  for (const call of ["s.dispose()", "renderer.dispose()", "renderer.forceContextLoss()", "setAnimationLoop(null)"]) {
    assert.ok(engine.includes(call), `stage teardown must call ${call}`);
  }
  for (const gone of ["src/components/home/HomeHeroCanvas.tsx", "src/components/home/DirectorAmbientCanvas.tsx", "src/components/about/AboutHeroCanvas.tsx"]) {
    assert.throws(() => read(gone), /ENOENT/, `${gone} must stay replaced by the persistent stage`);
  }
  assert.doesNotMatch(stage + engine, /biome-ignore|eslint-disable|@ts-/);
});

test("Typography and editorial motion tokens enforce balanced headings, pretty wrapping, .melinda-roll, .melinda-mask, and curtain footer", () => {
  const css = read("src/app/globals.css");
  assert.match(css, /\.melinda-h1\s*\{[\s\S]*?text-wrap:\s*balance;/);
  assert.match(css, /\.melinda-h2\s*\{[\s\S]*?text-wrap:\s*balance;/);
  assert.match(css, /\.melinda-body\s*\{[\s\S]*?text-wrap:\s*pretty;/);
  assert.match(css, /\.melinda-roll\s*\{/);
  assert.match(css, /cubic-bezier\(0\.76,\s*0,\s*0\.24,\s*1\)/);
  assert.match(css, /\.melinda-mask\s*\{/);
  // The fixed curtain footer needed an opaque <main>, which would hide the persistent stage.
  assert.doesNotMatch(css, /data-footer-curtain/);
  assert.match(css, /\.stage-root\s*\{[\s\S]*?position:\s*fixed;[\s\S]*?pointer-events:\s*none;/);
  assert.doesNotMatch(css, /\.siloam-card\s*\{|\.siloam-mysiloam-banner\s*\{/, "dead legacy CSS classes must stay removed");
});
