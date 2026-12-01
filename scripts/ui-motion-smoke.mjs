import assert from "node:assert/strict";
import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";

const [phase, base] = process.argv.slice(2);
if (!["before", "after"].includes(phase) || new URL(base).hostname !== "127.0.0.1") {
  throw new Error("Supply before or after and a loopback URL.");
}
const output = `test-results/motion/${phase}`;
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
const profiles = [
  { name: "desktop", width: 1440, touch: false, cpu: 1, reduced: false },
  { name: "mobile-4x", width: 390, touch: true, cpu: 4, reduced: false },
  { name: "mobile-reduced", width: 390, touch: true, cpu: 1, reduced: true },
];
const results = [];
const openPath = async (page, path) => {
  const response = await page.goto(base + path, { waitUntil: "load" });
  assert.equal(response.status(), 200);
};
const visible = (locator) => locator.waitFor({ state: "visible", timeout: 3500 });

try {
  for (const profile of profiles) {
    const context = await browser.newContext({
      viewport: { width: profile.width, height: profile.touch ? 844 : 900 },
      hasTouch: profile.touch,
      reducedMotion: profile.reduced ? "reduce" : "no-preference",
    });
    const page = await context.newPage();
    page.setDefaultTimeout(4500);
    const protocol = await context.newCDPSession(page);
    await protocol.send("Emulation.setCPUThrottlingRate", { rate: profile.cpu });
    await page.addInitScript(() => {
      window.motionAudit = { shifts: 0, frames: [] };
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) window.motionAudit.shifts += entry.value;
      }).observe({ type: "layout-shift" });
    });
    await context.tracing.start({ screenshots: true, snapshots: true });
    const activate = (locator) => profile.touch ? locator.tap() : locator.click();
    const scenario = async (name, path, test) => {
      const row = { profile: profile.name, name };
      results.push(row);
      await context.tracing.group(name);
      try {
        await openPath(page, path);
        await page.evaluate(() => document.fonts.ready.then(() => null));
        await page.evaluate(() => {
          window.motionAudit.shifts = 0;
          window.motionAudit.frames = [];
          const start = performance.now();
          let previous;
          window.motionAudit.sample = new Promise((resolve) => {
            function tick(now) {
              if (previous !== undefined) window.motionAudit.frames.push(now - previous);
              previous = now;
              if (now - start < 1200) requestAnimationFrame(tick);
              else resolve();
            }
            requestAnimationFrame(tick);
          });
        });
        row.evidence = await test();
        row.passed = true;
      } catch (error) {
        row.passed = false;
        row.error = error.message.split("\n").slice(0, 6).join("\n");
      } finally {
        row.metrics = await page.evaluate(async () => {
          await window.motionAudit?.sample;
          const { shifts, frames } = window.motionAudit ?? { shifts: 0, frames: [] };
          return { layoutShiftSum: Number(shifts.toFixed(4)), intervals: frames.length,
            intervalsOver40Ms: frames.filter((ms) => ms > 40).length, longestIntervalMs: Math.round(Math.max(0, ...frames)) };
        }).catch(() => null);
        await context.tracing.groupEnd();
      }
    };
    await scenario("Navigation: open-close-open and Escape", "/", async () => {
      const trigger = profile.touch
        ? page.getByRole("button", { name: /^(Buka|Tutup) Menu$/ })
        : page.getByRole("button", { name: "Pusat Unggulan", exact: true });
      if (profile.touch) await activate(trigger);
      else await trigger.press("Enter");
      assert.equal(await trigger.getAttribute("aria-expanded"), "true");
      await trigger.press("Enter");
      await trigger.press("Enter");
      assert.equal(await trigger.getAttribute("aria-expanded"), "true");
      if (profile.touch) await trigger.press("Tab");
      else await visible(page.getByRole("link", { name: "Semua Pusat Unggulan" }));
      await page.keyboard.press("Escape");
      assert.equal(await trigger.getAttribute("aria-expanded"), "false");
      assert.ok(await trigger.evaluate((el) => el === document.activeElement));
      return { final: "closed", triggerFocus: true };
    });
    await scenario("Filter: rapid changes retain caret, focus and search position", "/cari-dokter", async () => {
      const input = page.locator("main input[type='search']").first();
      await input.focus();
      const before = await input.boundingBox();
      await input.fill("zzz-no-match");
      await visible(page.getByText("Jadwal dokter tidak ditemukan untuk filter ini"));
      await input.fill("Dibiya");
      await input.press("Home");
      await input.press("ArrowRight");
      await input.press("ArrowRight");
      await input.press("ArrowRight");
      await input.press("Delete");
      assert.equal(await input.inputValue(), "Dibya");
      await visible(page.locator("main a[href='/dokter/dibya-arfianda']").first());
      const after = await input.boundingBox();
      const state = await input.evaluate((el) => ({ active: document.activeElement === el, caret: el.selectionStart }));
      assert.equal(state.active, true);
      assert.equal(state.caret, 3);
      assert.ok(Math.abs(before.y - after.y) < 2);
      return { ...state, searchDriftPx: Math.abs(before.y - after.y) };
    });
    await scenario("Booking: Escape during entry and immediate reopen", "/dokter/dibya-arfianda", async () => {
      const trigger = page.getByRole("button", { name: /Buat Janji|Daftar|Booking/ }).first();
      await activate(trigger);
      const dialog = page.getByRole("dialog");
      await visible(dialog);
      const panel = await dialog.elementHandle();
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      const exit = await panel.evaluate((el) => ({
        connected: el.isConnected,
        open: el.open,
        pointerEvents: getComputedStyle(el).pointerEvents,
      }));
      assert.ok(await trigger.evaluate((el) => el === document.activeElement));
      await trigger.press("Enter");
      await visible(dialog);
      const samePanel = await dialog.evaluate((el, original) => el === original, panel);
      const style = await dialog.evaluate((el) => ({ duration: getComputedStyle(el).transitionDuration, animation: getComputedStyle(el).animationName }));
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      assert.equal(samePanel, true);
      if (profile.reduced) assert.match(style.duration, /^0s(?:, 0s)*$/);
      assert.deepEqual(exit, { connected: true, open: false, pointerEvents: "none" });
      return { samePanel, ...style, exit, triggerFocus: await trigger.evaluate((el) => el === document.activeElement) };
    });
    await scenario("Command menu: immediate focus, empty search and Escape", "/", async () => {
      if (profile.touch) await activate(page.getByRole("button", { name: "Buka Menu" }));
      const trigger = profile.touch
        ? page.locator("#mobile-navigation button[type='submit']")
        : page.getByRole("button", { name: "Buka pencarian cepat (Ctrl+K)" });
      await activate(trigger);
      const dialog = page.getByRole("dialog", { name: "Pencarian cepat RSIA Melinda DHAI" });
      const input = dialog.locator("input");
      await visible(input);
      assert.ok(await input.evaluate((el) => el === document.activeElement));
      await input.fill("zzz-no-match");
      await visible(dialog.getByText(/Tidak ditemukan hasil/));
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      assert.ok(await trigger.evaluate((el) => el === document.activeElement));
      return { triggerFocus: true };
    });
    await scenario("Tabs: sequential keyboard selection", "/", async () => {
      const list = page.getByRole("tablist", { name: "Filter pencarian beranda" });
      await list.getByRole("tab", { name: "Semua" }).press("ArrowRight");
      await page.keyboard.press("ArrowRight");
      const selected = list.getByRole("tab", { name: "Layanan" });
      assert.equal(await selected.getAttribute("aria-selected"), "true");
      assert.ok(await selected.evaluate((el) => el === document.activeElement));
      if (profile.reduced) {
        assert.equal(await list.locator("span[aria-hidden='true']").first().evaluate((el) => getComputedStyle(el).transitionDuration), "0s");
      }
      return { selection: "Layanan", tabFocus: true };
    });
    await scenario("FAQ: reverse accordion without moving focus", "/faqs", async () => {
      const question = page.locator("main button[aria-expanded]").nth(1);
      await question.press("Enter");
      await question.press("Enter");
      await question.press("Enter");
      assert.equal(await question.getAttribute("aria-expanded"), "true");
      assert.ok(await question.evaluate((el) => el === document.activeElement));
      return { final: "expanded" };
    });
    await scenario("Gallery and carousel: use image controls without scroll jump", "/", async () => {
      const carousel = page.getByRole("button", { name: "Halaman ulasan 2", exact: true });
      await carousel.scrollIntoViewIfNeeded();
      const scroll = await page.evaluate(() => scrollY);
      await activate(carousel);
      assert.equal(await carousel.getAttribute("aria-current"), "true");
      const delta = Math.abs(await page.evaluate(() => scrollY) - scroll);
      assert.ok(delta < 2);
      await openPath(page, "/rumah-sakit");
      await visible(page.getByRole("heading", { name: "Galeri Fasilitas RSIA Melinda DHAI Kediri" }));
      assert.ok(await page.locator("main img").count());
      return { scrollDeltaPx: delta, facilityGallery: "static" };
    });
    await scenario("NEST: stage selection then navigate while active", "/nest", async () => {
      const stage = page.getByRole("region", { name: "Empat tahapan pendampingan ibu dan bayi" }).getByRole("button").nth(1);
      await stage.press("Enter");
      assert.equal(await stage.getAttribute("aria-pressed"), "true");
      const homeLink = page.locator("header a[href='/']").filter({ hasText: "RSIA Melinda DHAI" }).first();
      await homeLink.click({ force: true });
      await page.waitForURL(`${base}/`);
      assert.equal(await stage.count(), 0);
      return { route: "/" };
    });
    await context.tracing.stop({ path: `${output}/${profile.name}.zip` });
    await context.close();
  }
} finally {
  await browser.close();
  await writeFile(`${output}/results.json`, JSON.stringify(results, null, 2));
}
const failed = results.filter((row) => !row.passed);
console.log(JSON.stringify({ scenarios: results.length, passed: results.length - failed.length, failed }));
if (failed.length) process.exitCode = 1;
