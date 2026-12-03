import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const SSOT_HOSPITALS_FILE = resolve(ROOT, "src/data/hospitals.ts");
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");
const walk = (dir, out = []) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (full.endsWith(".ts") || full.endsWith(".tsx")) out.push(full);
  }
  return out;
};

test("MelindaOS portal link lives in the top bar and the mobile drawer", () => {
  const info = read("src/data/hospitals.ts");
  assert.ok(info.includes('staffPortalUrl: "https://melindaos.app"'));
  assert.ok(info.includes('staffPortalLabel: "Portal MelindaOS"'));
  assert.ok(info.includes('referralSheetUrl: "https://melindaos.app/rujukan"'));
  const header = read("src/components/layout/TopBarAndHeader.tsx");
  const mobileDrawer = read("src/components/layout/header/HeaderMobileDrawer.tsx");
  assert.equal(header.split("HOSPITAL_INFO.staffPortalUrl").length - 1, 1);
  assert.equal(header.split("HOSPITAL_INFO.staffPortalLabel").length - 1, 1);
  assert.equal(mobileDrawer.split("HOSPITAL_INFO.staffPortalUrl").length - 1, 1);
  assert.equal(mobileDrawer.split("HOSPITAL_INFO.staffPortalLabel").length - 1, 1);
});

test("Only the HOSPITAL_INFO SSOT module defines the MelindaOS origin across all of src/", () => {
  const ssotLines = read("src/data/hospitals.ts")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.includes("melindaos.app"));
  assert.deepEqual(ssotLines, [
    'staffPortalUrl: "https://melindaos.app",',
    'referralSheetUrl: "https://melindaos.app/rujukan",',
  ]);

  for (const file of walk(join(ROOT, "src"))) {
    if (resolve(file) === SSOT_HOSPITALS_FILE) continue;
    assert.equal(readFileSync(file, "utf8").includes("melindaos.app"), false, file);
  }
});
