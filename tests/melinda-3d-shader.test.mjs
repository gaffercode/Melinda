import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  clampTiltDegrees,
  computeBlinkWeight,
  computeBreathPhase,
  dampLookTarget,
  MELINDA_3D_ASSETS,
  resolvePortraitRuntimePlan,
} from "../src/lib/melinda-3d-shader.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");

function readWebpDimensions(buffer) {
  assert.equal(buffer.toString("ascii", 0, 4), "RIFF", "WebP must start with RIFF header");
  assert.equal(buffer.toString("ascii", 8, 12), "WEBP", "WebP must declare WEBP container");
  const chunk = buffer.toString("ascii", 12, 16);
  if (chunk === "VP8 ") {
    return {
      width: buffer.readUInt16LE(26) & 0x3fff,
      height: buffer.readUInt16LE(28) & 0x3fff,
    };
  }
  if (chunk === "VP8L") {
    const bits = buffer.readUInt32LE(21);
    return {
      width: (bits & 0x3fff) + 1,
      height: ((bits >> 14) & 0x3fff) + 1,
    };
  }
  if (chunk === "VP8X") {
    return {
      width: 1 + (buffer[24] | (buffer[25] << 8) | (buffer[26] << 16)),
      height: 1 + (buffer[27] | (buffer[28] << 8) | (buffer[29] << 16)),
    };
  }
  throw new Error(`Unsupported WebP chunk header: ${chunk}`);
}

test("resolvePortraitRuntimePlan gates reduced motion, saveData, WebGL absence, calm routes, and DPR tiering", () => {
  const wideDesktop = {
    reducedMotion: false,
    saveData: false,
    webgl: true,
    pathname: "/",
    width: 1440,
    cores: 8,
    devicePixelRatio: 2.5,
  };

  assert.deepEqual(resolvePortraitRuntimePlan(wideDesktop), {
    mode: "webgl",
    animate: true,
    dpr: 2,
    idleFps: 30,
    activeFps: 60,
  });

  // Mobile and low-core devices cap DPR to 1 to keep frame budget calm
  assert.equal(resolvePortraitRuntimePlan({ ...wideDesktop, width: 390 }).dpr, 1);
  assert.equal(resolvePortraitRuntimePlan({ ...wideDesktop, cores: 4 }).dpr, 1);

  // Calm/reduced/offline/no-WebGL paths degrade cleanly to static fallback
  for (const override of [
    { reducedMotion: true },
    { saveData: true },
    { webgl: false },
    { pathname: "/rujukan-cepat" },
    { pathname: "/rujukan-cepat/" },
  ]) {
    const plan = resolvePortraitRuntimePlan({ ...wideDesktop, ...override });
    assert.equal(plan.mode, "fallback", `Expected fallback for ${JSON.stringify(override)}`);
    assert.equal(plan.animate, false, `Expected animate=false for ${JSON.stringify(override)}`);
  }
});

test("computeBlinkWeight follows asymmetric biological blink envelope for single and double blinks", () => {
  assert.deepEqual(computeBlinkWeight(2.5, 3.0, false), { blink: 0, finished: false });

  // Peak near 90ms after trigger (75ms close + 35ms hold)
  const peak = computeBlinkWeight(3.09, 3.0, false);
  assert.equal(peak.blink, 1);
  assert.equal(peak.finished, false);

  // Opening midway (~180ms after trigger)
  const opening = computeBlinkWeight(3.18, 3.0, false);
  assert.ok(opening.blink > 0 && opening.blink < 1, `Expected partial blink during open, got ${opening.blink}`);
  assert.equal(opening.finished, false);

  // Completed after 260ms for single blink
  assert.deepEqual(computeBlinkWeight(3.3, 3.0, false), { blink: 0, finished: true });

  // Double blink stays active past single blink window and peaks a second time (~390ms)
  const betweenPulses = computeBlinkWeight(3.29, 3.0, true);
  assert.equal(betweenPulses.finished, false);
  const secondPeak = computeBlinkWeight(3.41, 3.0, true);
  assert.ok(secondPeak.blink > 0.85, `Expected second blink pulse peak, got ${secondPeak.blink}`);
  assert.deepEqual(computeBlinkWeight(3.75, 3.0, true), { blink: 0, finished: true });
});

test("computeBreathPhase, dampLookTarget, and clampTiltDegrees stay bounded and stable across frame spikes", () => {
  const samples = [];
  for (let t = 0; t <= 4.2; t += 0.21) {
    const b = computeBreathPhase(t);
    assert.ok(b >= -1 && b <= 1, `Breath phase out of bounds at t=${t}: ${b}`);
    samples.push(b);
  }
  assert.ok(Math.max(...samples) - Math.min(...samples) > 1.2, "Breath phase must oscillate smoothly");

  // Large frame spike (dt = 0.5s) must converge without overshooting target
  let cur = { x: 0, y: 0 };
  const target = { x: 0.8, y: -0.6 };
  for (let i = 0; i < 10; i += 1) {
    const next = dampLookTarget(cur, target, i === 0 ? 0.5 : 0.033);
    assert.ok(next.x >= cur.x && next.x <= target.x + 1e-6);
    assert.ok(next.y <= cur.y && next.y >= target.y - 1e-6);
    cur = next;
  }
  assert.ok(Math.abs(cur.x - target.x) < 0.08);

  // Tilt clamping bounds extreme normalized inputs
  const clamped = clampTiltDegrees(3.5, -2.2, 9);
  assert.ok(clamped.rotateX >= -9 && clamped.rotateX <= 9);
  assert.ok(clamped.rotateY >= -9 && clamped.rotateY <= 9);
  assert.ok(clamped.glareX >= 0 && clamped.glareX <= 100);
  assert.ok(clamped.glareY >= 0 && clamped.glareY <= 100);
});

test("3D Melinda cutout, depth, and blink WebP assets meet dimensions and strict byte ceilings", () => {
  const checks = [
    { rel: MELINDA_3D_ASSETS.cutout, width: 512, height: 608, maxBytes: 160 * 1024 },
    { rel: MELINDA_3D_ASSETS.depth, width: 256, height: 304, maxBytes: 60 * 1024 },
    { rel: MELINDA_3D_ASSETS.blink, width: 512, height: 608, maxBytes: 40 * 1024 },
  ];

  for (const item of checks) {
    const absPath = path.join(PUBLIC_DIR, item.rel.slice(1));
    assert.ok(fs.existsSync(absPath), `Missing ${item.rel}`);
    const buf = fs.readFileSync(absPath);
    assert.ok(buf.length <= item.maxBytes, `${item.rel} exceeds ${item.maxBytes} bytes (${buf.length})`);
    assert.deepEqual(readWebpDimensions(buf), { width: item.width, height: item.height }, `Unexpected dims for ${item.rel}`);
  }
});
