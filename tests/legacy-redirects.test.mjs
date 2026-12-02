import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");

// The 21 paths of the old melinda.co.id sitemap that have no page of the same name here.
const OLD_PATHS = [
  "/pendaftaran-online", "/promo-rsia-melinda-kediri", "/program-rsia-melinda-kediri",
  "/pemotretan-bayi", "/layanan-nipt", "/rasayana", "/layanan-antar-obat", "/poli-obgyn-sabtu",
  "/pelatihan-usg-rumah-sakit-ibu-dan-anak", "/layanan-medis", "/dokter-spesialis-kandungan",
  "/kamar-rawat-inap", "/manajemen-rsia-melinda", "/sejarah-rumah-sakit-melinda",
  "/tentang-rsia-melinda-kediri", "/rsia-melinda-kediri", "/blog-post", "/9-bulan-yang-menakjubkan",
  "/red-flag-pada-kehamilan", "/memahami-kelainan-kromosom-pada-anak",
  "/jangan-sampai-terlewat-mengapa-ibu-hamil-perlu-tahu-jadwal-pemeriksaan-dan-vaksinasi",
];

const pairs = [
  ...read("next.config.ts").matchAll(
    /\{\s*source:\s*"([^"]+)",\s*destination:\s*"([^"]+)",\s*permanent:\s*(true|false),?\s*\}/g,
  ),
].map(([, source, destination, permanent]) => ({ source, destination, permanent }));

test("Old-site paths redirect: 21 permanent redirects, none shadowing a live page", () => {
  assert.equal(pairs.length, 21, `expected 21 pairs, found ${pairs.length}`);
  assert.deepEqual(pairs.map((pair) => pair.source).sort(), [...OLD_PATHS].sort());
  for (const { source, permanent } of pairs) {
    assert.ok(source !== "/" && source !== "/jadwal-dokter", `${source} is a live page`);
    assert.equal(permanent, "true", `${source} must be permanent (308) now the route names are final`);
  }
});

test("Every redirect destination is a page that exists", () => {
  assert.ok(pairs.length > 0, "no redirects found");
  const slugData = read("src/data/mcu.ts") + read("src/data/articles.ts");
  for (const { source, destination: target } of pairs) {
    const destination = target.split(/[?#]/)[0];
    if (existsSync(join(ROOT, "src/app", destination, "page.tsx"))) continue;
    const cut = destination.lastIndexOf("/");
    const parent = destination.slice(0, cut);
    const slug = destination.slice(cut + 1);
    assert.ok(existsSync(join(ROOT, "src/app", parent, "[slug]", "page.tsx")), `${source}: no route for ${destination}`);
    assert.ok(slugData.includes(`slug: "${slug}"`), `${source}: unknown slug ${slug}`);
  }
});

test("Sitemap, robots and the canonical base exist", () => {
  assert.ok(existsSync(join(ROOT, "src/app/sitemap.ts")));
  assert.ok(
    existsSync(join(ROOT, "src/app/robots.ts")) ||
      existsSync(join(ROOT, "src/app/robots.txt/route.ts")),
  );
  assert.ok(read("src/app/layout.tsx").includes("metadataBase"));
  assert.ok(read("src/data/hospitals.ts").includes('websiteUrl: "https://melinda.co.id"'));
});
