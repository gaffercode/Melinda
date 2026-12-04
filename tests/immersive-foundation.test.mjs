import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { createIdleGate, normalizeVelocity, shouldSmoothScroll } from "../src/lib/motion/policy.ts";
import { pickStageTier } from "../src/webgl/tier.ts";
import { blendPose, CHAPTER_ORDER, CHAPTERS } from "../src/webgl/chapters.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(ROOT, file), "utf8");

test("smooth scroll runs only for a fine pointer with motion allowed", () => {
  assert.equal(shouldSmoothScroll({ reducedMotion: false, finePointer: true }), true);
  assert.equal(shouldSmoothScroll({ reducedMotion: true, finePointer: true }), false);
  assert.equal(shouldSmoothScroll({ reducedMotion: false, finePointer: false }), false);
});

test("scroll velocity is normalised to -1..1 with 60 px per frame as full speed", () => {
  assert.equal(normalizeVelocity(120), 1);
  assert.equal(normalizeVelocity(-30), -0.5);
  assert.equal(normalizeVelocity(0), 0);
  assert.equal(normalizeVelocity(Number.NaN), 0);
});

test("the idle gate turns idle after its timeout and wakes on poke", () => {
  let now = 0;
  const gate = createIdleGate(4000, () => now);
  assert.equal(gate.isIdle(), false);
  now = 4001;
  assert.equal(gate.isIdle(), true);
  gate.poke();
  assert.equal(gate.isIdle(), false);
  now = 8002;
  assert.equal(gate.isIdle(), true);
});

test("the stage tier degrades by motion preference, WebGL, Save-Data, width and cores", () => {
  const base = { reducedMotion: false, webgl: true, saveData: false, width: 1440, cores: 8 };
  assert.equal(pickStageTier({ ...base, webgl: false }).tier, "off");
  assert.equal(pickStageTier({ ...base, reducedMotion: true }).tier, "off");
  assert.equal(pickStageTier({ ...base, saveData: true }).tier, "off");
  assert.deepEqual(pickStageTier({ ...base, width: 390 }), { tier: "lite", particles: 300, composer: false, dpr: 1 });
  assert.deepEqual(pickStageTier({ ...base, cores: 4 }), { tier: "lite", particles: 300, composer: false, dpr: 1 });
  assert.deepEqual(pickStageTier(base), { tier: "full", particles: 1200, composer: true, dpr: 1.5 });
  assert.equal(pickStageTier({ ...base, webgl: false }).particles, 0);
});

test("stage shaders expose the cursor, scroll and chapter uniforms the choreography drives", () => {
  const fluid = read("src/webgl/shaders/fluid.ts");
  for (const uniform of ["uTime", "uScroll", "uScrollVelocity", "uMouse", "uChapter", "uColorA", "uColorB", "uColorC", "uResolution"]) {
    assert.match(fluid, new RegExp(`uniform \\w+ ${uniform};`), `fluid shader must declare ${uniform}`);
  }
  const orb = read("src/webgl/shaders/orb.ts");
  assert.match(orb, /uniform float uFresnelPower;/);
  assert.match(orb, /uniform float uHueShift;/);
  assert.match(orb, /uniform float uVelocity;/);
  const particles = read("src/webgl/scenes/particles.ts");
  assert.match(particles, /new THREE\.InstancedMesh\(/);
  assert.match(read("src/webgl/shaders/particles.ts"), /uniform vec3 uPointer;/);
});

test("the stage engine caps DPR, gates its loop and frees every GPU resource", () => {
  const engine = read("src/webgl/engine.ts");
  assert.match(engine, /Math\.min\(window\.devicePixelRatio, tier\.dpr\)/);
  assert.match(engine, /createIdleGate\(/);
  assert.match(engine, /setAnimationLoop\(null\)/);
  assert.match(engine, /document\.hidden/);
  assert.match(engine, /composer\?\.dispose\(\)/);
  assert.match(engine, /renderer\.dispose\(\)/);
  assert.match(engine, /renderer\.forceContextLoss\(\)/);
  assert.match(engine, /new UnrealBloomPass\(.*, 0\.96\);/, "bloom threshold must clear the #f7fafb page surface");
  assert.match(engine, /stageState\.windowsInView === 0/, "the engine sleeps while solid surfaces cover the canvas");
  assert.match(engine, /stageState\.cut !== lastCut/, "a route change cuts to the new chapter");
  assert.match(engine, /webglcontextrestored/);
  assert.match(engine, /if \(!lost\) draw\(0\);/, "resize draws a frame so a covered canvas never shows black");
  assert.match(read("src/webgl/shaders/fluid.ts"), /0\.0, 0\.24\)\);/, "the fluid mix is capped to keep AA contrast behind text");
  assert.match(read("src/webgl/shaders/orb.ts"), /col \* \(1\.0 \+ uGlow \* fresnel\)/, "only the HDR orb rim reaches the bloom threshold");
  const stage = read("src/components/webgl/StageCanvas.tsx");
  assert.match(stage, /new IntersectionObserver\(/);
  assert.match(stage, /\[data-stage-window\]/);
  assert.match(stage, /stageState\.cut \+= 1/);
  assert.match(stage, /mm\.add\(\{ always: "all", reduce: "\(prefers-reduced-motion: reduce\)", wide: "\(min-width: 1024px\)" \}/, "the tier follows gsap.matchMedia on every viewport");
  assert.match(stage, /scrub: 1\.5, refreshPriority: -1/);
  const motion = read("src/components/layout/MotionProvider.tsx");
  assert.match(motion, /gsap\.ticker\.remove\(decay\);\s*decaying = false;/, "the native-scroll decay ticker detaches at rest");
  assert.match(motion, /mm\.add\(\{ always: "all", fine: "\(pointer: fine\)", reduce: "\(prefers-reduced-motion: reduce\)" \}/, "Lenis or native telemetry follows gsap.matchMedia on every device");
  assert.match(motion, /lenis\.scrollTo\(window\.scrollY, \{ immediate: true \}\)/, "keyboard and scrollbar scrolling cancel Lenis inertia");
  assert.doesNotMatch(engine, /requestAnimationFrame\(/, "the engine renders only through the gated setAnimationLoop");
  for (const scene of ["fluid", "orb", "particles"]) {
    const src = read(`src/webgl/scenes/${scene}.ts`);
    assert.match(src, /geometry\.dispose\(\)/, `${scene} must dispose its geometry`);
    assert.match(src, /material\.dispose\(\)/, `${scene} must dispose its material`);
  }
});

test("micro-interactions respect fine pointers, reduced motion, phone links and server-painted text", () => {
  const micro = read("src/components/motion/MicroInteractions.tsx");
  assert.match(micro, /\(pointer: fine\) and \(prefers-reduced-motion: no-preference\)/);
  assert.match(micro, /NOT_MAGNETIC = 'a\[href\^="tel:"\]'/);
  assert.match(micro, /MAGNET_MAX_PX = 12/);
  assert.match(micro, /SplitText\.create\(/);
  assert.match(micro, /mask: "lines"/);
  assert.match(micro, /Math\.abs\(skew - lastSkew\) < 0\.01\) return;/, "idle frames must not write skew");
  assert.match(micro, /split\.revert\(\)/);
  assert.match(micro, /revertOnUpdate: true/);
  assert.match(micro, /getBoundingClientRect\(\)\.top \+ window\.scrollY > window\.innerHeight/, "first-viewport headings are measured in document coordinates and never split");
  assert.match(micro, /refreshPriority: -1/, "kinetic reveals refresh after page pins");
  assert.match(micro, /pull\.x\(clampMagnet/, "magnets reuse one quickTo pair per element");
  assert.doesNotMatch(micro, /gsap\.to\(magnet/, "pointer moves must not create a tween per event");
  assert.doesNotMatch(micro, /contextSafe/, "pointer handlers must not add tweens to the session-long context");
  assert.match(micro, /\.filter\(\(el\) => !el\.querySelector\(FOCUSABLE\)\)/, "aria-hidden line wrappers must never hold focusable content");
  assert.doesNotMatch(micro, /opacity: 0|autoAlpha: 0/, "kinetic type must not hide server-painted text");

  const css = read("src/app/globals.css");
  // Gaffer, 2026-12-04: no custom cursor ring; only the native cursor.
  assert.doesNotMatch(css, /cursor-ring/);
  assert.doesNotMatch(micro, /cursor-ring|dataset\.cursor/);
  assert.doesNotMatch(css, /cursor:\s*none/, "the native cursor always stays visible");

  assert.match(read("src/components/easyui/MagneticButton.tsx"), /data-magnetic/);
  assert.equal((read("src/components/home/MelindaHomepageExact.tsx").match(/data-magnetic/g) ?? []).length, 2);
  assert.equal((read("src/app/tentang-kami/page.tsx").match(/data-kinetic/g) ?? []).length, 7);
  assert.match(read("src/app/layout.tsx"), /<MicroInteractions \/>/);
});

test("chapter poses blend linearly, clamp t, and keep a sane field of view", () => {
  const { hero, trust } = CHAPTERS;
  assert.deepEqual(blendPose(hero, trust, 0), hero);
  assert.deepEqual(blendPose(hero, trust, 1), trust);
  assert.deepEqual(blendPose(hero, trust, 2), trust);
  assert.deepEqual(blendPose(hero, trust, -1), hero);
  const mid = blendPose(hero, trust, 0.5);
  assert.ok(Math.abs(mid.camera[2] - (hero.camera[2] + trust.camera[2]) / 2) < 1e-9);
  assert.equal(CHAPTER_ORDER[0], "hero");
  for (const name of CHAPTER_ORDER) {
    const pose = CHAPTERS[name];
    assert.ok(pose.fov >= 28 && pose.fov <= 60, `${name} fov ${pose.fov} out of range`);
    assert.ok(pose.orb.visible >= 0 && pose.orb.visible <= 1, `${name} orb.visible out of range`);
  }
});

test("stage windows sit only where the canvas is meant to show, and overlays keep their stacking order", () => {
  const home = read("src/components/home/MelindaHomepageExact.tsx");
  const windows = [...home.matchAll(/id="(\w[\w-]*)"[^>]*?data-stage-window|data-stage-window[^>]*?id="(\w[\w-]*)"/g)];
  assert.equal((home.match(/data-stage-window/g) ?? []).length, 4, "homepage windows: COE track, darkzone, appointment, accreditation");
  assert.ok(windows.length >= 3);

  const page = read("src/app/pusat-unggulan/page.tsx");
  assert.match(page, /<div className="bg-white pb-20 sm:pb-24">\s*<PusatUnggulanShowcase/, "the unit grid and its gutters sit on white");
  assert.doesNotMatch(read("src/components/hospital/PusatUnggulanShowcase.tsx"), /data-kinetic/, "unit headings hold links, so they are never split");

  const layout = read("src/app/layout.tsx");
  const shell = layout.slice(layout.indexOf('className="relative z-[1]'), layout.indexOf("</PortalProvider>"));
  assert.match(shell, /<FloatingAndModals \/>\s*<\/div>/, "the floating button stays inside the z-index 1 shell, below the header's drawer and menus");
});

test("scrolling never pays for a ScrollTrigger refresh per lazy image or resets Lenis' target", () => {
  // Measured 2026-12-04: loading all 21 (1440 px) / 30 (390 px) lazy homepage images changes no
  // section top, pin spacer or document height, yet each load ran ScrollTrigger.refresh()
  // mid-scroll (30-139 ms frames). fonts.ready and window load still refresh once.
  const hook = read("src/components/home/useHomepageScrollChoreography.ts");
  assert.doesNotMatch(hook, /img\.addEventListener\("load", refresh/);
  assert.match(hook, /window\.addEventListener\("load", onLoad, \{ once: true \}\)/);
  assert.match(hook, /document\.fonts\?\.ready\.then/);
  // lenis.resize() also resets targetScroll and drops pending wheel input; re-measure only.
  const motion = read("src/components/layout/MotionProvider.tsx");
  assert.match(motion, /const onRefresh = \(\) => lenis\.dimensions\.resize\(\);/);
  assert.doesNotMatch(motion, /=> lenis\.resize\(\)|^\s*lenis\.resize\(\);/m, "lenis.resize() must not run on refresh");
  // The stage boots at idle on window routes, not when a window scrolls into view.
  const stage = read("src/components/webgl/StageCanvas.tsx");
  assert.match(stage, /if \(document\.querySelector\("\[data-stage-window\]"\)\) requestBootRef\.current\(\);/);
  assert.match(read("src/webgl/engine.ts"), /renderer\.compile\(scene, camera\);/);
});

test("release #39 follow-ups: every viewport gets a stage, hash links stay native, a rebuilt stage gets a fresh canvas", () => {
  // gsap.matchMedia().add(conditions, fn) runs fn only while at least one condition matches. Without
  // an always-true key, a phone with motion allowed matched neither { reduce, wide } nor
  // { fine, reduce }: no lite stage and no scroll telemetry (Devin, gaffercode/Melinda#39).
  const stage = read("src/components/webgl/StageCanvas.tsx");
  const motion = read("src/components/layout/MotionProvider.tsx");
  assert.equal((stage.match(/always: "all"/g) ?? []).length, 1);
  assert.equal((motion.match(/always: "all"/g) ?? []).length, 1);
  // Lenis' anchor handler ignores defaultPrevented and fought the homepage scroll cue's own tween.
  assert.match(motion, /anchors: false,/);
  assert.doesNotMatch(motion, /anchors: true/);
  // dispose() forces context loss, so a canvas is never reused: each stage lifecycle gets its own.
  assert.match(stage, /document\.createElement\("canvas"\)/);
  assert.match(stage, /canvas\.remove\(\);/);
  assert.doesNotMatch(stage, /<canvas /, "React must not own the canvas a disposed stage has lost");
  assert.doesNotMatch(stage, /only when a stage window has actually been seen|first scrolls into view/, "comments must match the idle boot");
  // Programs compile against the target they render into: the composer's linear read buffer on the
  // full tier, the screen on the lite tier.
  const engine = read("src/webgl/engine.ts");
  assert.match(engine, /renderer\.setRenderTarget\(composer \? composer\.readBuffer : null\);\s*renderer\.compile\(scene, camera\);\s*renderer\.setRenderTarget\(null\);/);
  assert.ok(engine.indexOf("renderer.compile(") > engine.indexOf("new EffectComposer("), "compile after the composer exists");
});
