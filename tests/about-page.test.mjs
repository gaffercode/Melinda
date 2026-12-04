import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");

// Gaffer, 2026-12-01: /tentang-kami rebuilt as an editorial page with a Three.js hero and GSAP chapters.
test("/tentang-kami keeps the deep-link anchors, the verbatim welcome and the approved org chart", () => {
  const page = read("src/app/tentang-kami/page.tsx");
  for (const id of ['id="sambutan"', 'id="sejarah"', 'id="manajemen"', 'id="filosofi"']) {
    assert.ok(page.includes(id), `${id} must stay on the page`);
  }
  assert.match(page, /HOSPITAL_INFO\.director\.welcomeParagraphs\.map/);
  assert.match(page, /MELINDA_STORY\.chapters/);
  assert.match(page, /<OrgChart \/>/);
  assert.doesNotMatch(page, /AboutHeroCanvas/);
  assert.doesNotMatch(page, /biome-ignore|eslint-disable|@ts-/);
});

test("the hero is a transparent window onto the persistent stage, which loads three on demand", () => {
  const css = read("src/components/about/AboutPage.module.css");
  assert.match(css, /\.hero\s*\{[\s\S]*?background-color:\s*transparent;/);
  const page = read("src/app/tentang-kami/page.tsx");
  assert.match(page, /<section data-stage-chapter="about" data-stage-window className=\{styles\.hero\}/);
  assert.match(page, /<\/section>\n[^\n]*solid surface[^\n]*\n\s*<div className="bg-white">/, "reading content after the hero stays on a white surface");
  const stage = read("src/components/webgl/StageCanvas.tsx");
  assert.match(stage, /import\("@\/webgl\/engine"\)/);
  assert.doesNotMatch(stage, /^import .* from "three"/m, "three must not be in the initial bundle");
});

test("the scroll choreography is reduced-motion aware, reverted on unmount and refreshed after load", () => {
  const motion = read("src/components/about/AboutChoreography.tsx");
  assert.match(motion, /registerPlugin\(useGSAP, ScrollTrigger\)/);
  assert.match(motion, /prefers-reduced-motion: no-preference/);
  assert.match(motion, /motion\.revert\(\)/);
  assert.match(motion, /fonts\?\.ready\.then\(\(\) => \{\s+refresh\(\);/);
  assert.match(motion, /hashTarget\.scrollIntoView\(\)/, "a #chapter link below the pinned story lands on its chapter");
  assert.match(motion, /ease: "power3\.out"/);
  const css = read("src/components/about/AboutPage.module.css");
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.doesNotMatch(css, /box-shadow: 0 [^n]/, "no drop shadows on the editorial page");
});

// Gaffer, 2026-12-01: the Komisaris, Direksi & Komite Medik list becomes a chart; Sambutan and Sejarah share one row.
test("Komisaris, Direksi & Komite Medik is an org chart whose names all come from LEADERSHIP_TEAM", () => {
  const data = read("src/data/hospitals.ts");
  const start = data.indexOf("export const GOVERNANCE_CHART");
  assert.ok(start >= 0, "GOVERNANCE_CHART is missing");
  const chart = data.slice(start, data.indexOf("\n};\n", start));
  const holders = chart.match(/\bholder: /g) ?? [];
  assert.equal((chart.match(/\btitle: "/g) ?? []).length, holders.length, "every box needs a holder");
  assert.equal(holders.length, 7);
  assert.equal((chart.match(/leaderName\("/g) ?? []).length, 3 + 6, "board members plus six posts, all from LEADERSHIP_TEAM");
  assert.doesNotMatch(chart, /(?:\+62|\b08)\d{7,}/, "no phone numbers in the chart");
  const page = read("src/app/tentang-kami/page.tsx");
  assert.match(page, /<OrgChart root=\{GOVERNANCE_CHART\}/);
  assert.doesNotMatch(page, /GROUP_ORDER/, "the leadership list was replaced by the chart");
});

test("Sambutan (left) and Sejarah (right) sit in one two-column row", () => {
  const page = read("src/app/tentang-kami/page.tsx");
  const pair = page.indexOf("styles.pair}");
  const welcome = page.indexOf('id="sambutan"');
  const history = page.indexOf('id="sejarah"');
  assert.ok(pair >= 0 && pair < welcome && welcome < history, "Sambutan then Sejarah inside the pair");
  assert.match(read("src/components/about/AboutPage.module.css"), /\.pair \{[^}]*\}\s*@media \(min-width: 1024px\) \{\s*\.pair \{\s*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);/);
});

// Gaffer, 2026-12-01: titles and body text follow the site's type rules on every page; the history is "The Story of Melinda".
test("/tentang-kami sets its type only through the site's .melinda-* classes", () => {
  const css = read("src/components/about/AboutPage.module.css");
  assert.doesNotMatch(css, /font-size|font-weight|letter-spacing|line-height/, "type belongs to the .melinda-* classes");
  const page = read("src/app/tentang-kami/page.tsx");
  assert.match(page, /<h1 id="tentang-judul" className="melinda-h1 mt-2">/);
  // Gaffer, 2026-12-01: hero copy.
  for (const file of ["src/data/hospitals.ts", "src/data/articles.ts"]) {
    assert.doesNotMatch(read(file), /melayani ibu, bayi baru lahir, dan keluarga/, `${file}: the welcome says "ibu, anak, dan keluarga"`);
  }
  assert.match(page, />Tentang \{HOSPITAL_INFO\.brandName\}</);
  assert.match(page, /Melayani ibu, anak, dan keluarga sejak 2001\./);
  for (const id of ["sambutan-judul", "sejarah-judul", "perjalanan-judul", "visi-judul", "filosofi-judul", "janji-judul", "manajemen-judul", "kunjungan-judul"]) {
    assert.match(page, new RegExp(`<h2 id="${id}" className="melinda-h2`), `${id} must use .melinda-h2`);
  }
});

test("Sejarah tells The Story of Melinda: prolog, six chapters, epilog and both leadership periods", () => {
  const data = read("src/data/hospitals.ts");
  const start = data.indexOf("export const MELINDA_STORY");
  assert.ok(start >= 0, "MELINDA_STORY is missing");
  const story = data.slice(start, data.indexOf("} as const satisfies", start));
  const periods = [...story.matchAll(/^ {6}period: "([^"]+)"/gm)].map((match) => match[1]);
  assert.deepEqual(periods, ["2001", "2005–2010", "2011–2015", "2016", "2017–2020", "2021–2025", "2026 dan seterusnya"]);
  const leaders = [...story.matchAll(/\{ period: "([^"]+)", name: "([^"]+)" \}/g)].map((match) => `${match[1]} ${match[2]}`);
  assert.deepEqual(leaders, [
    "2001–2005 dr. H. Achmad Iskandar Nawawie SPOG",
    "2005–2008 dr. Ava Adenia Rahmi",
    "2008–2016 dr. H. Achmad Iskandar Nawawie SPOG",
    "2016–2018 dr. Ferdi Iskandar, S.H., M.Kn",
    "2018–2020 dr. Dedi Wahyu Indrawijaya MH",
    "2020–sekarang dr. Ferdi Iskandar, S.H., M.Kn",
  ]);
  assert.match(story, /title: "Semua Berawal dari Sebuah Harapan"/);
  assert.match(story, /motto: "Growing Together, Caring as a Family\."/);
  assert.match(story, /title: "Era Baru Melinda",\n {6}subtitle: "Institutional Strengthening & Governance Transformation"/);
  assert.match(story, /p\("Pada periode 2017–2020, /, "the family-touch chapter starts in 2017");
  assert.doesNotMatch(data, /HISTORY_MILESTONES/, "the old milestone list was replaced by the story");
});

// Gaffer, 2026-12-01: after 2005–2010 the story scrolls sideways up to the motto, then the page goes down again.
test("from 2011–2015 to the motto the story is pinned and slides sideways on wide screens only", () => {
  const page = read("src/app/tentang-kami/page.tsx");
  assert.match(page, /MELINDA_STORY\.chapters\.slice\(0, STORY_SPLIT\)/);
  assert.match(page, /MELINDA_STORY\.chapters\.slice\(STORY_SPLIT\), MELINDA_STORY\.epilog/);
  const journey = page.indexOf("data-journey>");
  assert.ok(journey > page.indexOf('id="sejarah"') && journey < page.indexOf('id="visi-misi"'), "between Sejarah and Visi & Misi");
  assert.ok(page.indexOf("MELINDA_STORY.motto", journey) > journey, "the motto is the last sideways panel");
  const motion = read("src/components/about/AboutChoreography.tsx");
  assert.match(motion, /wide: "\(min-width: 1024px\)"/);
  assert.match(motion, /defaults: \{ ease: "none" \}/, "a scrubbed sideways track needs a linear ease");
  assert.match(motion, /pin: true/);
  assert.match(motion, /containerAnimation: slide/);
  assert.match(motion, /delete journey\.dataset\.mode/, "the vertical layout returns on revert");
});

// Gaffer, 2026-12-01: new vision, mission, service philosophy with six values, and the service promise, verbatim.
test("Visi & Misi, Filosofi Pelayanan and Janji Pelayanan carry Gaffer's text in that order", () => {
  const data = read("src/data/hospitals.ts");
  assert.match(data, /vision:\s+"Menjadi Rumah Sakit Ibu dan Anak yang terpercaya, bertumbuh, dan memberikan kontribusi bermakna/);
  assert.match(data, /missionIntro:\s+"Untuk mewujudkan visi menjadi Rumah Sakit Ibu dan Anak/);
  const missions = data.slice(data.indexOf("  missions: ["), data.indexOf("],", data.indexOf("  missions: [")));
  assert.equal((missions.match(/^ {4}"/gm) ?? []).length, 7, "seven missions");
  assert.match(data, /statement: "Melayani dengan Hati, Bertumbuh sebagai Keluarga"/);
  const values = [...data.matchAll(/^ {6}name: "([^"]+)",\n {6}meaning: "([^"]+)"/gm)].map((match) => `${match[1]}/${match[2]}`);
  assert.deepEqual(values, [
    "Compassion/Kepedulian dan Empati",
    "Professionalism/Profesionalisme",
    "Family Spirit/Semangat Kekeluargaan",
    "Trust/Kepercayaan",
    "Continuous Improvement/Perbaikan Berkelanjutan",
    "Humility/Kerendahan Hati",
  ]);
  const promise = data.slice(data.indexOf("export const SERVICE_PROMISE"));
  assert.match(promise, /intro: "Kami berkomitmen untuk:"/);
  assert.equal((promise.slice(promise.indexOf("items: ["), promise.indexOf("],")).match(/^ {4}"/gm) ?? []).length, 7, "seven promises");
  assert.doesNotMatch(data, /saya rekomendasikan/, "Gaffer's note to the editor is not site copy");
  const page = read("src/app/tentang-kami/page.tsx");
  const order = ['id="visi-misi"', 'id="filosofi"', 'id="janji"', 'id="manajemen"'].map((id) => page.indexOf(id));
  assert.deepEqual([...order].sort((a, b) => a - b), order, "Visi & Misi, then Filosofi, then Janji, then Manajemen");
  assert.match(page, /HOSPITAL_INFO\.missionIntro/);
  assert.match(page, /href="#sambutan"/, "the hero cue points at the first chapter");
});

// Gaffer, 2026-12-01: "Perjalanan manajemen 2001 itu yayasan, 1 Juni 2007 PT".
test("Perjalanan manajemen starts with the yayasan in 2001 and the PT from 1 June 2007", () => {
  const page = read("src/app/tentang-kami/page.tsx");
  const yayasan = page.indexOf('title: "Berdiri di Bawah Yayasan"');
  const pt = page.indexOf('period: "1 Juni 2007"');
  assert.ok(yayasan > 0 && pt > yayasan, "yayasan first, then the PT");
  assert.match(page, /title: "Menjadi Perseroan Terbatas"/);
  assert.doesNotMatch(page, /Pendirian Badan Hukum/, "the PT was not the 2001 founding body");
  // Gaffer, 2026-12-02: "Yayasan Melinda"; keep the 2001 SK Menkumham.
  assert.match(page, /di bawah naungan Yayasan Melinda\./);
  assert.match(read("src/data/hospitals.ts"), /skMenkumham: "SK Menkumham C-15255 HT\.01\.01\.TH\.2001"/);
});

// Gaffer, 2026-12-01: "sambutan saya", the Director's welcome, verbatim on every surface that shows it.
test("the Director's welcome is Gaffer's text: greeting, four paragraphs, closing, Salam hormat", () => {
  const data = read("src/data/hospitals.ts");
  const start = data.indexOf("    welcomeParagraphs: [");
  const paragraphs = data.slice(start, data.indexOf("    ],", start)).match(/^ {6}"/gm) ?? [];
  assert.equal(paragraphs.length, 5, "greeting plus four paragraphs");
  assert.match(data, /mitra utama kami BPJS Kesehatan, rekanan Asuransi dan seluruh keluarga pasien/);
  assert.match(data, /"Sejak tahun 2001, RSIA Melinda DHAI Kediri telah menjadi bagian dari perjalanan kesehatan ibu, anak, dan keluarga di Kediri dan sekitarnya\. Perjalanan ini/);
  assert.match(data, /welcomeClosing: "Terima kasih telah menjadi bagian dari perjalanan RSIA Melinda DHAI Kediri\."/);
  assert.match(data, /welcomeSignoff: "Salam hormat,"/);
  assert.match(data, /welcomeSignatureTitle: "Direktur Utama RSIA Melinda DHAI Kediri"/);
  for (const file of ["src/app/tentang-kami/page.tsx", "src/components/home/MelindaHomepageExact.tsx"]) {
    assert.match(read(file), /director\.welcomeClosing/, `${file} shows the closing line`);
  }
  assert.doesNotMatch(read("src/components/home/MelindaHomepageExact.tsx"), /welcomeParagraphs\[\d\]/, "no paragraph picked by position");
});
