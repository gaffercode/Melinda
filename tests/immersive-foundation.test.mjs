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
  const stage = read("src/components/webgl/StageCanvas.tsx");
  assert.match(stage, /new IntersectionObserver\(/);
  assert.match(stage, /\[data-stage-window\]/);
  assert.match(stage, /stageState\.cut \+= 1/);
  const motion = read("src/components/layout/MotionProvider.tsx");
  assert.match(motion, /gsap\.ticker\.remove\(decay\);\s*decaying = false;/, "the native-scroll decay ticker detaches at rest");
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
  assert.match(micro, /getBoundingClientRect\(\)\.top > window\.innerHeight/, "headings in the first viewport are never split");
  assert.match(micro, /\.filter\(\(el\) => !el\.querySelector\(FOCUSABLE\)\)/, "aria-hidden line wrappers must never hold focusable content");
  assert.doesNotMatch(micro, /opacity: 0|autoAlpha: 0/, "kinetic type must not hide server-painted text");

  const css = read("src/app/globals.css");
  assert.match(css, /\.cursor-ring\s*\{[\s\S]*?pointer-events:\s*none;/);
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
