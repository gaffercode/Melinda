import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");

test("F6: #articleHomepage copy reflects medically reviewed articles and retains journal CTA", () => {
  const homeSrc = read("src/components/home/MelindaHomepageExact.tsx");
  assert.ok(
    homeSrc.includes("<HomepageJournalSection"),
    "Expected <HomepageJournalSection wired in MelindaHomepageExact.tsx",
  );

  const journalSrc = read("src/components/home/sections/HomepageJournalSection.tsx");
  const sectionMatch = journalSrc.match(/<section\s+id="articleHomepage"[\s\S]*?<\/section>/);

  assert.ok(sectionMatch, "Expected #articleHomepage section in HomepageJournalSection.tsx");
  const articleSection = sectionMatch[0];

  assert.equal(
    /menunggu tinjauan medis/i.test(articleSection),
    false,
    "#articleHomepage must not claim articles are awaiting medical review",
  );
  assert.ok(
    articleSection.includes("telah melalui tinjauan medis tim dokter RSIA Melinda"),
    "#articleHomepage must state that articles have undergone medical review by RSIA Melinda doctors",
  );
  assert.ok(
    articleSection.includes('href="/berita?rubrik=jurnal#jurnal-kesehatan"'),
    "#articleHomepage must retain /berita?rubrik=jurnal#jurnal-kesehatan CTA link",
  );
});
