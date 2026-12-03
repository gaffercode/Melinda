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
    join(ROOT, "src/components/home/MelindaHomepageExact.tsx"),
    "utf8",
  );
  const calcSection = readFileSync(
    join(ROOT, "src/components/home/sections/MaternalCalculatorSection.tsx"),
    "utf8",
  );
  const journalSection = readFileSync(
    join(ROOT, "src/components/home/sections/HomepageJournalSection.tsx"),
    "utf8",
  );
  for (const sectionId of [
    'id="homepage"',
    'id="counter-bar"',
    'id="siloamCoes"',
    'id="siloamServices"',
    'id="patientStories"',
    'id="makeAppointment"',
    'id="promoHomepage"',
  ]) {
    assert.ok(homepage.includes(sectionId), `Missing exact Siloam section ${sectionId}`);
  }
  assert.ok(homepage.includes("<MaternalCalculatorSection"), "MelindaHomepageExact.tsx must compose <MaternalCalculatorSection");
  assert.ok(homepage.includes("<HomepageJournalSection"), "MelindaHomepageExact.tsx must compose <HomepageJournalSection");
  assert.ok(calcSection.includes('id="healthCalculator"'), 'Missing exact Siloam section id="healthCalculator"');
  assert.ok(journalSection.includes('id="articleHomepage"'), 'Missing exact Siloam section id="articleHomepage"');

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
    "src/app/jurnal-kesehatan/page.tsx",
    "src/app/jurnal-kesehatan/[slug]/page.tsx",
    "src/app/bpjs/page.tsx",
    "src/app/daftar-online/page.tsx",
    "src/app/tentang-kami/page.tsx",
    "src/app/hubungi-kami/page.tsx",
    "src/app/faqs/page.tsx",
  ]) {
    assert.ok(existsSync(join(ROOT, routeFile)), `Missing route page: ${routeFile}`);
  }
  assert.equal(existsSync(join(ROOT, "src/app/cerita-pasien/page.tsx")), false, "Retired /cerita-pasien route must stay removed");
});

test("Zero parent-escaping imports inside capsule src", () => {
  const layout = readFileSync(join(ROOT, "src/app/layout.tsx"), "utf8");
  assert.ok(!layout.includes("../../.."), "Forbidden parent relative import found");
});

test("Capsule documents name healthcare/melindasite and the current design tokens", () => {
  const stale = /healthcare\/melinda(?!site|os)/;
  for (const rel of [
    "AGENTS.md", "README.md", "CLAUDE.md", "docs/architecture.md", "docs/data.md",
    "docs/testing.md", ".agents/CONTEXT.md", ".agents/HANDOFF.md",
  ]) {
    assert.equal(stale.test(readFileSync(join(ROOT, rel), "utf8")), false, `Stale capsule name in ${rel}`);
  }
  const agents = readFileSync(join(ROOT, "AGENTS.md"), "utf8");
  assert.ok(agents.includes("#078d8f") && agents.includes("#f97316") && agents.includes("Plus Jakarta Sans"));
  assert.equal(/Nunito|Mulish|#1c2674|#ffcf00/.test(agents), false);
  const arch = readFileSync(join(ROOT, "docs/architecture.md"), "utf8");
  assert.equal(arch.includes("navigation.ts"), false);
  assert.ok(arch.includes("news.ts") && arch.includes("reviews.ts"));
});

test("Capsule documents describe the news feed and count the care packages correctly", async () => {
  const doc = (rel) => readFileSync(join(ROOT, rel), "utf8");
  const claude = doc("CLAUDE.md");
  for (const stale of [
    "The one server-side integration",
    "every asset is a local file",
    "they do not render anything",
    "public hospital news from `src/data/news.ts`",
  ]) {
    assert.equal(claude.includes(stale), false, `CLAUDE.md still says: ${stale}`);
  }
  assert.ok(claude.includes("src/lib/news.ts") && claude.includes("MELINDAOS_NEWS_FEED_URL"));
  const arch = doc("docs/architecture.md");
  assert.equal(arch.includes("is the only one"), false);
  assert.ok(arch.includes("src/lib/news.ts"));
  assert.ok(doc("README.md").includes("MELINDAOS_NEWS_FEED_URL"));
  const { MCU_PACKAGES } = await import("../src/data/mcu.ts");
  assert.ok(doc("docs/data.md").includes(`${MCU_PACKAGES.length} clinical care packages`));
});

test("Active design documents reference the current typography and source of truth", () => {
  const stale = /\bInter\b|#0b646b|#ee6225|Patient Stories/;
  for (const rel of [
    "AGENTS.md",
    "CLAUDE.md",
    "docs/architecture.md",
    "docs/easyui-component-mapping.md",
  ]) {
    const doc = readFileSync(join(ROOT, rel), "utf8");
    assert.doesNotMatch(doc, stale, `Stale design or route reference in ${rel}`);
    if (rel !== "docs/easyui-component-mapping.md") {
      assert.ok(doc.includes("Plus Jakarta Sans"), `Missing current font in ${rel}`);
    }
  }
  const architecture = readFileSync(join(ROOT, "docs/architecture.md"), "utf8");
  assert.ok(architecture.includes("[src/app/globals.css](../src/app/globals.css)"));
  assert.ok(architecture.includes("[src/app/layout.tsx](../src/app/layout.tsx)"));
});

test("UI snapshots are marked historical and the accordion link resolves to EasyUI", () => {
  for (const rel of [
    "docs/ui-audit.md",
    "docs/ui-motion-and-visual-decisions.md",
    "docs/ui-motion-polish.md",
    "docs/easeui-component-inventory.md",
  ]) {
    const doc = readFileSync(join(ROOT, rel), "utf8");
    assert.match(doc, /^(?:# [^\r\n]+\r?\n\r?\n)?> \*\*Historical Snapshot \(Superseded\)\*\*:/, `Missing historical banner in ${rel}`);
  }
  const inventory = readFileSync(join(ROOT, "docs/easeui-component-inventory.md"), "utf8");
  assert.ok(!inventory.includes("../src/components/SmoothAccordion.tsx"));
  assert.ok(inventory.includes("[SmoothAccordion.tsx](../src/components/easyui/SmoothAccordion.tsx)"));
});
