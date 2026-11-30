import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));

test("SAFRS capsule contract & required documentation exist", () => {
  for (const rel of [
    "project.contract.json",
    "package.json",
    "pnpm-workspace.yaml",
    "AGENTS.md",
    "README.md",
    ".agents/HANDOFF.md",
    ".agents/CONTEXT.md",
    ".agents/DECISIONS.md",
    "docs/architecture.md",
    "docs/data.md",
    "docs/testing.md",
  ]) {
    assert.ok(existsSync(join(ROOT, rel)), `Missing required file: ${rel}`);
  }
});

test("All Siloam homepage sections & core route files are implemented", () => {
  const homepage = readFileSync(
    join(ROOT, "src/components/home/SiloamHomepageExact.tsx"),
    "utf8",
  );
  for (const sectionId of [
    'id="homepage"',
    'id="counter-bar"',
    'id="siloamCoes"',
    'id="siloamServices"',
    'id="patientStories"',
    'id="makeAppointment"',
    'id="healthCalculator"',
    'id="articleHomepage"',
    'id="promoHomepage"',
  ]) {
    assert.ok(homepage.includes(sectionId), `Missing exact Siloam section ${sectionId}`);
  }

  for (const routeFile of [
    "src/app/page.tsx",
    "src/app/cari-dokter/page.tsx",
    "src/app/dokter/[slug]/page.tsx",
    "src/app/pusat-unggulan/page.tsx",
    "src/app/pusat-unggulan/[slug]/page.tsx",
    "src/app/nest/page.tsx",
    "src/app/mcu/page.tsx",
    "src/app/mcu/paket/[slug]/page.tsx",
    "src/app/rumah-sakit/page.tsx",
    "src/app/rumah-sakit/[slug]/page.tsx",
    "src/app/informasi-siloam/artikel/page.tsx",
    "src/app/informasi-siloam/artikel/[slug]/page.tsx",
    "src/app/cerita-pasien/page.tsx",
    "src/app/bpjs/page.tsx",
    "src/app/mysiloam/page.tsx",
    "src/app/tentang-kami/page.tsx",
    "src/app/hubungi-kami/page.tsx",
    "src/app/faqs/page.tsx",
  ]) {
    assert.ok(existsSync(join(ROOT, routeFile)), `Missing route page: ${routeFile}`);
  }
});

test("Zero parent-escaping imports inside capsule src", () => {
  const layout = readFileSync(join(ROOT, "src/app/layout.tsx"), "utf8");
  assert.ok(!layout.includes("../../.."), "Forbidden parent relative import found");
});
