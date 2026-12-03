import assert from "node:assert/strict";
import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";

const [phase, base] = process.argv.slice(2);
if (!["before", "after"].includes(phase) || new URL(base).hostname !== "127.0.0.1") {
  throw new Error("Supply before or after and a loopback URL.");
}
const dir = `test-results/ui-audit/${phase}`;
await mkdir(dir, { recursive: true });
const browser = await chromium.launch({ channel: "msedge", args: ["--disable-webgl"] });
const observations = [];
const expect = async (label, check) => {
  try {
    await check();
    observations.push({ label, passed: true });
  } catch (error) {
    observations.push({ label, passed: false, error: error.message.split("\n")[0] });
  }
};
const visible = (target) => target.waitFor({ state: "visible", timeout: 3200 });
const route = async (page, path) => {
  const response = await page.goto(base + path, { waitUntil: "load" });
  assert.equal(response.status(), 200);
};
const capture = (page, name) => page.screenshot({ path: `${dir}/state-${name}.jpg`, type: "jpeg", quality: 80 });
try {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, reducedMotion: "reduce",
    permissions: ["clipboard-read", "clipboard-write"] });
  const page = await context.newPage();
  page.setDefaultTimeout(5000);
  if (phase === "after") await context.tracing.start({ screenshots: true, snapshots: true });
  await expect("Keyboard skip link targets main", async () => {
    await route(page, "/");
    await page.keyboard.press("Tab");
    assert.equal(await page.locator(":focus").getAttribute("href"), "#main-content");
    await page.keyboard.press("Enter");
    assert.equal(await page.locator(":focus").getAttribute("id"), "main-content");
  });
  await expect("Admission dialog traps focus, supports Escape and restores trigger", async () => {
    await route(page, "/");
    const trigger = page.getByRole("button", { name: "Chat Admission", exact: true });
    await trigger.tap();
    const dialog = page.getByRole("dialog", { name: "Ada yang Bisa Kami Bantu?" });
    await visible(dialog);
    await capture(page, "admission-dialog");
    for (let index = 0; index < 7; index++) {
      await page.keyboard.press("Tab");
      assert.equal(await page.locator("dialog :focus").count(), 1);
    }
    assert.equal(await dialog.getByRole("link", { name: /IGD/ }).getAttribute("href"), "tel:+62354691016");
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden", timeout: 3200 });
    assert.equal(await trigger.evaluate((el) => el === document.activeElement), true);
  });
  await expect("Homepage retrieves and displays fallback reviews", async () => {
    const pending = page.waitForResponse((response) => response.url() === `${base}/api/google-reviews`);
    await route(page, "/");
    const response = await pending;
    assert.equal(response.status(), 200);
    const data = await response.json();
    assert.equal(data.mode, "curated-live-stream");
    await visible(page.locator("#melindaLocationReviews").getByText(data.reviews[0].comment, { exact: false }));
  });
  await expect("Reviews retain usable content while the endpoint is pending", async () => {
    let release;
    const gate = new Promise((resolve) => { release = resolve; });
    const pattern = "**/api/google-reviews";
    await page.route(pattern, async (request) => {
      await gate;
      await request.continue();
    });
    try {
      const pending = page.waitForResponse((response) => response.url() === `${base}/api/google-reviews`);
      await route(page, "/");
      const section = page.locator("#melindaLocationReviews");
      await visible(section.getByText("Ulasan Google Pilihan", { exact: true }));
      assert.ok(await section.locator("article").count());
      release();
      assert.equal((await pending).status(), 200);
    } finally {
      release();
      await page.unroute(pattern);
    }
  });
  await expect("Doctor query and schedule, booking validation and success", async () => {
    await route(page, "/cari-dokter?q=Dibya");
    await visible(page.getByRole("link", { name: /Dibya/ }).first());
    await route(page, "/jadwal-dokter?q=Dibya");
    await visible(page.getByRole("link", { name: /Dibya/ }).first());
    await route(page, "/dokter/dibya-arfianda");
    await page.getByRole("button", { name: /Buat Janji|Daftar|Booking/ }).first().click({ timeout: 3200 });
    const dialog = page.getByRole("dialog");
    await visible(dialog);
    await dialog.getByRole("button", { name: "Konfirmasi Pendaftaran" }).click();
    assert.ok(await dialog.locator("input:invalid").count());
    await capture(page, "booking-validation");
    await dialog.getByLabel(/Nama/).fill("Pengunjung Uji");
    await dialog.getByLabel(/WhatsApp/).fill("080000000000");
    await dialog.getByRole("button", { name: "Konfirmasi Pendaftaran" }).click();
    await visible(dialog.getByRole("heading", { name: "Pra-Registrasi Berhasil Tercatat" }));
    await capture(page, "booking-success");
    assert.match(await dialog.getByRole("link", { name: "Kirim ke WA Admission" }).getAttribute("href", { timeout: 3200 }), /api\.whatsapp\.com/);
  });
  await expect("MCU empty alert and reset", async () => {
    await route(page, "/mcu?q=zz-audit-empty");
    const empty = page.getByRole("status").filter({ hasText: "Paket tidak ditemukan" });
    await visible(empty);
    await empty.getByRole("button", { name: "tampilkan semua paket" }).tap();
    await empty.waitFor({ state: "hidden" });
    await visible(page.locator("main a[href^='/mcu/paket/']").first());
  });
  await expect("Mobile drawer, FAQ keyboard operation and AX names", async () => {
    await route(page, "/");
    const trigger = page.getByRole("button", { name: "Buka Menu" });
    await trigger.tap();
    const nav = page.locator("#mobile-navigation");
    assert.ok((await nav.ariaSnapshot()).includes("Cari dokter atau layanan"));
    assert.equal(await page.getByRole("button", { name: "Tutup Menu" }).getAttribute("aria-expanded"), "true");
    await capture(page, "mobile-navigation");
    await page.getByRole("button", { name: "Tutup Menu" }).press("Enter");
    assert.equal(await nav.getAttribute("inert"), "");
    await route(page, "/faqs");
    const question = page.locator("main button[aria-expanded]").first();
    const original = await question.getAttribute("aria-expanded");
    await question.press("Enter");
    assert.notEqual(await question.getAttribute("aria-expanded"), original);
  });
  await expect("320 px reflow on patient entry pages", async () => {
    await page.setViewportSize({ width: 320, height: 844 });
    try {
      for (const path of ["/", "/cari-dokter", "/jadwal-dokter", "/mcu", "/hubungi-kami", "/bpjs", "/rujukan-cepat"]) {
        await route(page, path);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0, path);
      }
    } finally {
      await page.setViewportSize({ width: 390, height: 844 });
    }
  });
  await expect("BPJS, referral, contact and IGD links", async () => {
    await route(page, "/bpjs");
    assert.match(await page.getByRole("link", { name: "Cek Polis via WA" }).getAttribute("href", { timeout: 3200 }), /api\.whatsapp\.com/);
    await route(page, "/rujukan-cepat");
    await visible(page.locator("main a[href^='tel:']").first());
    const submit = page.locator("main form button[type='submit']");
    const consent = page.locator("#ref-auth-consent");
    assert.equal(await submit.isDisabled(), true);
    await page.evaluate(() => {
      document.documentElement.dataset.auditOpenCount = "0";
      window.open = (url) => {
        const next = Number(document.documentElement.dataset.auditOpenCount ?? "0") + 1;
        document.documentElement.dataset.auditOpenCount = String(next);
        document.documentElement.dataset.auditOpened = String(url);
        return null;
      };
    });
    await page.locator("#ref-sender").fill("Petugas Uji");
    await page.locator("#ref-patient").fill("Ny. S");
    await page.locator("#ref-summary").fill("Simulasi QA tanpa pengiriman.");
    assert.equal(await submit.isDisabled(), true);
    assert.equal(await page.locator("html").getAttribute("data-audit-open-count"), "0");
    await consent.check();
    assert.equal(await submit.isDisabled(), false);
    await consent.uncheck();
    assert.equal(await submit.isDisabled(), true);
    assert.equal(await page.locator("html").getAttribute("data-audit-open-count"), "0");
    await consent.check();
    await submit.click();
    assert.equal(await page.locator("html").getAttribute("data-audit-open-count"), "1");
    assert.equal(await consent.isChecked(), false);
    const referralUrl = new URL(await page.locator("html").getAttribute("data-audit-opened"));
    assert.equal(referralUrl.hostname, "api.whatsapp.com");
    assert.match(referralUrl.searchParams.get("text"), /Ny\. S/);
    await route(page, "/hubungi-kami");
    assert.equal(await page.locator("main a[href^='tel:']").first().getAttribute("href"), "tel:+62354691016");
    const copy = page.getByRole("button", { name: "Salin alamat" });
    await copy.click({ timeout: 3200 });
    assert.match(await page.evaluate(() => navigator.clipboard.readText()), /Balowerti/);
    assert.match(await copy.innerText(), /Alamat disalin/);
  });
  await expect("Article progress follows reading and survives repeat navigation", async () => {
    for (let index = 0; index < 2; index++) {
      await route(page, "/jurnal-kesehatan/demam-pada-anak");
      const progress = page.getByRole("progressbar", { name: "Progres membaca artikel" });
      await visible(progress);
      await page.locator("#reading-article").evaluate((article) => window.scrollTo(0, article.getBoundingClientRect().bottom + window.scrollY - window.innerHeight));
      await page.waitForFunction(() => Number(document.querySelector("[aria-label='Progres membaca artikel']")?.getAttribute("aria-valuenow")) > 90);
      await route(page, "/nest");
      assert.equal(await progress.count(), 0);
    }
  });
  await expect("Anatomy figure works with touch, keyboard, reduced motion and no WebGL", async () => {
    await route(page, "/pusat-unggulan/anak-perinatologi");
    const figure = page.locator("figure").filter({ has: page.getByRole("img", { name: /sensor oksimeter/ }) });
    await visible(figure);
    const svg = figure.locator("svg").first();
    assert.equal(await svg.evaluate((el) => {
      const b = el.getBBox();
      const v = el.viewBox.baseVal;
      return b.x >= v.x && b.y >= v.y && b.x + b.width <= v.x + v.width && b.y + b.height <= v.y + v.height;
    }), true);
    const toggle = figure.getByRole("button", { name: "Sorot jalur cahaya" });
    await toggle.tap();
    assert.equal(await toggle.getAttribute("aria-pressed"), "true");
    await toggle.press("Space");
    assert.equal(await toggle.getAttribute("aria-pressed"), "false");
    await svg.scrollIntoViewIfNeeded();
    await capture(page, "oximeter");
  });
  await expect("Photos and patient information remain available without WebGL", async () => {
    await route(page, "/rumah-sakit/paviliun-persalinan-dan-rawat-inap-melinda");
    assert.equal(await page.evaluate(() => Boolean(document.createElement("canvas").getContext("webgl2"))), false);
    const photo = page.locator("main img[src*='vip-tulip']").first();
    await photo.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector("main img[src*='vip-tulip']")?.naturalWidth > 0);
    await visible(photo);
  });
  await expect("Desktop mega menu is keyboard-operable and footer remains available", async () => {
    const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
    try {
      await route(desktop, "/");
      const menu = desktop.getByRole("button", { name: "Pusat Unggulan", exact: true });
      await menu.press("Enter");
      assert.equal(await menu.getAttribute("aria-expanded"), "true");
      await visible(desktop.getByRole("link", { name: "Semua Pusat Unggulan" }));
      await capture(desktop, "desktop-mega-menu");
      await desktop.keyboard.press("Escape");
      assert.equal(await menu.getAttribute("aria-expanded"), "false");
      await visible(desktop.getByRole("contentinfo").getByRole("link", { name: "Kontak IGD & Admission" }));
    } finally {
      await desktop.close();
    }
  });
  if (phase === "after") await context.tracing.stop({ path: `${dir}/interactions.zip` });
  await context.close();
} finally {
  await browser.close();
  await writeFile(`${dir}/interactions.json`, JSON.stringify(observations, null, 2));
}
console.log(JSON.stringify(observations));
if (observations.some((observation) => !observation.passed)) process.exitCode = 1;
