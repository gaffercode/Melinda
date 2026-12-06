import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const ROOT = path.resolve(import.meta.dirname, "..");

const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

test("Melinda 3D widget obeys Tier R1 dependency, separation, WebGL1-only, and asset invariants", () => {
  const floatingSrc = read("src/components/layout/FloatingAndModals.tsx");
  const widgetSrc = read("src/components/layout/MelindaChatWidget.tsx");
  const launcherSrc = read("src/components/layout/MelindaLivingLauncher.tsx");
  const portraitSrc = read("src/components/layout/Melinda3dPortrait.tsx");
  const shaderSrc = read("src/lib/melinda-3d-shader.ts");
  const orbSrc = read("src/components/layout/MelindaOrb.tsx");
  const orbShaderSrc = read("src/lib/melinda-orb-shader.ts");
  const pkg = JSON.parse(read("package.json"));

  // Absence guards: zero extra runtime animation/3D packages (SAFRS Tier R1)
  assert.equal(pkg.dependencies.remotion, undefined);
  assert.equal(pkg.dependencies["@remotion/player"], undefined);
  assert.equal(pkg.dependencies.zdog, undefined);
  assert.equal(pkg.dependencies["vanilla-tilt"], undefined);

  // Absence guard: Melinda widget must never eagerly import Three.js or link WebGL2 shaders
  for (const [name, src] of [
    ["MelindaLivingLauncher.tsx", launcherSrc],
    ["Melinda3dPortrait.tsx", portraitSrc],
    ["melinda-3d-shader.ts", shaderSrc],
    ["MelindaOrb.tsx", orbSrc],
    ["melinda-orb-shader.ts", orbShaderSrc],
  ]) {
    assert.doesNotMatch(src, /from\s+["']three["']/, `${name} must not import three eagerly`);
    assert.doesNotMatch(src, /getContext\(\s*["']webgl2["']/, `${name} must stay WebGL1-only`);
  }

  // Absence guard: Chat Admission modal must not contain Melinda launcher row (strict separation)
  const admissionModalSlice = floatingSrc.slice(floatingSrc.indexOf("care-modal-title"));
  assert.doesNotMatch(
    admissionModalSlice,
    /data-melinda-chat-launcher/,
    "Chat Admission modal must stay separated from Melinda launcher",
  );

  // Absence guard: mobile gyroscope stays passive-only without iOS permission popup
  assert.doesNotMatch(launcherSrc, /requestPermission/);

  // Absence guard: retired 2D opaque portrait motion component is removed
  assert.equal(
    fs.existsSync(path.join(ROOT, "src/components/layout/MelindaPortraitMotion.tsx")),
    false,
    "Retired MelindaPortraitMotion.tsx must be removed",
  );
  assert.doesNotMatch(widgetSrc, /MelindaPortraitMotion/);
  assert.doesNotMatch(widgetSrc, /Jangan tulis NIK\/No\. RM/);

  // Asset integrity on disk
  for (const rel of [
    "public/media/brand/melinda-3d-cutout.webp",
    "public/media/brand/melinda-3d-depth.webp",
    "public/media/brand/melinda-3d-blink.webp",
    "public/media/blog/melinda-medical-check-up.webp",
  ]) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `${rel} asset must exist`);
  }
});
