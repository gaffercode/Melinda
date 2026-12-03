import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const ROOT = path.resolve(import.meta.dirname, "..");

test("Chat dengan Melinda widget is migrated into the capsule, activated globally, and honors reduced-motion + portrait motion contract", () => {
  const floatingSrc = fs.readFileSync(
    path.join(ROOT, "src/components/layout/FloatingAndModals.tsx"),
    "utf8",
  );
  const widgetSrc = fs.readFileSync(
    path.join(ROOT, "src/components/layout/MelindaChatWidget.tsx"),
    "utf8",
  );
  const cssSrc = fs.readFileSync(
    path.join(ROOT, "src/components/layout/MelindaChatWidget.module.css"),
    "utf8",
  );
  const portraitSrc = fs.readFileSync(
    path.join(ROOT, "src/components/layout/MelindaPortraitMotion.tsx"),
    "utf8",
  );
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));

  // Mounted globally via FloatingAndModals and opened from the Chat Admission dialog
  assert.match(floatingSrc, /<MelindaChatWidget\b/);
  assert.match(floatingSrc, /data-melinda-chat-launcher\s+aria-haspopup="dialog"/);

  // Absence guard: Chat Admission is the only floating button; the assistant has no floating launcher
  assert.doesNotMatch(widgetSrc, /data-melinda-chat-launcher/);
  assert.doesNotMatch(cssSrc, /\.launcher\b/);

  // Assets exist on disk
  assert.ok(
    fs.existsSync(path.join(ROOT, "public/media/brand/logo-melinda-chat.png")),
    "logo-melinda-chat.png asset must exist",
  );
  assert.ok(
    fs.existsSync(path.join(ROOT, "public/media/blog/melinda-medical-check-up.webp")),
    "melinda-medical-check-up.webp asset must exist",
  );

  // Zero Remotion dependency bloat (Tier R1 standalone)
  assert.equal(pkg.dependencies.remotion, undefined);
  assert.equal(pkg.dependencies["@remotion/player"], undefined);

  // Native <dialog>, launcher semantics, all 8 core navigation topics
  assert.match(widgetSrc, /<dialog[\s\S]*id="melinda-chat"/);
  assert.match(widgetSrc, /Chat dengan Melinda/);
  for (const route of [
    "/jadwal-dokter",
    "/daftar-online",
    "/pusat-unggulan",
    "/rumah-sakit",
    "/bpjs",
    "/mcu",
    "/faqs",
    "/hubungi-kami",
  ]) {
    assert.ok(widgetSrc.includes(route), `widget must route to ${route}`);
  }

  // Exact portrait motion parameters & reduced-motion guards
  assert.match(portraitSrc, /PORTRAIT_WIDTH = 1672/);
  assert.match(portraitSrc, /PORTRAIT_HEIGHT = 941/);
  assert.match(portraitSrc, /PORTRAIT_FPS = 30/);
  assert.match(portraitSrc, /PORTRAIT_DURATION = 141/);
  assert.match(portraitSrc, /prefers-reduced-motion: reduce/);
  assert.match(portraitSrc, /data-portrait-frame/);
  assert.match(portraitSrc, /data-blink/);
  assert.match(cssSrc, /prefers-reduced-motion: no-preference/);
});
