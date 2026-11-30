import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");
const walk = (dir, out = []) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (full.endsWith(".tsx")) out.push(full);
  }
  return out;
};

test("MelindaOS portal link lives in the top bar and the mobile drawer", () => {
  const info = read("src/data/hospitals.ts");
  assert.ok(info.includes('staffPortalUrl: "https://melindaos.app"'));
  assert.ok(info.includes('staffPortalLabel: "Portal MelindaOS"'));
  const header = read("src/components/layout/TopBarAndHeader.tsx");
  assert.equal(header.split("HOSPITAL_INFO.staffPortalUrl").length - 1, 2);
  assert.equal(header.split("HOSPITAL_INFO.staffPortalLabel").length - 1, 2);
});

test("No component hard-codes the MelindaOS origin", () => {
  for (const file of [...walk(join(ROOT, "src/components")), ...walk(join(ROOT, "src/app"))]) {
    assert.equal(readFileSync(file, "utf8").includes("melindaos.app"), false, file);
  }
});
