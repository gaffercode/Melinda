import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";

const [phase, base] = process.argv.slice(2);
if (!["before", "after"].includes(phase) || new URL(base).hostname !== "127.0.0.1") {
  throw new Error("Supply before or after and a loopback URL.");
}
const out = `test-results/ui-audit/${phase}`;
await mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: "msedge", args: ["--disable-webgl"] });
const runs = [];
try {
  for (const path of ["/", "/cari-dokter", "/nest"]) {
    for (let sample = 0; sample < 3; sample++) {
      const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
      const page = await context.newPage();
      const cdp = await context.newCDPSession(page);
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      await page.addInitScript(() => {
        window.auditVitals = { lcp: null, shifts: [], events: [] };
        new PerformanceObserver((list) => {
          window.auditVitals.lcp = list.getEntries().at(-1)?.startTime ?? null;
        }).observe({ type: "largest-contentful-paint", buffered: true });
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (!entry.hadRecentInput) window.auditVitals.shifts.push([entry.startTime, entry.value]);
          }
        }).observe({ type: "layout-shift", buffered: true });
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.interactionId) window.auditVitals.events.push(entry.duration);
          }
        }).observe({ type: "event", buffered: true, durationThreshold: 16 });
      });
      if (path === "/nest" && sample === 0) await context.tracing.start({ screenshots: true, snapshots: true });
      const response = await page.goto(base + path, { waitUntil: "load" });
      if (response.status() !== 200) throw new Error(`${path}: ${response.status()}`);
      await page.evaluate(() => document.fonts.ready.then(() => null));
      await page.waitForTimeout(650);
      if (path === "/nest") {
        const stage = page.getByRole("region", { name: "Empat tahapan pendampingan ibu dan bayi" }).getByRole("button").nth(1);
        await stage.tap();
        if (phase === "after" && await stage.getAttribute("aria-pressed") !== "true") {
          throw new Error("NEST stage did not activate.");
        }
      } else {
        await page.getByRole("button", { name: "Chat Admission", exact: true }).tap();
      }
      await page.waitForTimeout(350);
      const vitals = await page.evaluate(() => {
        const { lcp, shifts, events } = window.auditVitals;
        let cls = 0;
        let sessionValue = 0;
        let first = -Infinity;
        let last = -Infinity;
        for (const [at, value] of shifts) {
          if (at - first >= 5000 || at - last >= 1000) {
            first = at;
            sessionValue = 0;
          }
          last = at;
          sessionValue += value;
          cls = Math.max(cls, sessionValue);
        }
        return { lcpMs: lcp === null ? null : Math.round(lcp), cls: Number(cls.toFixed(4)), observedMaxEventMs: events.length ? Math.max(...events) : null };
      });
      runs.push({ path, sample: sample + 1, ...vitals });
      if (path === "/nest" && sample === 0) await context.tracing.stop({ path: `${out}/nest-motion.zip` });
      await context.close();
    }
  }
} finally {
  await browser.close();
  await writeFile(`${out}/lab.json`, JSON.stringify({ cpuSlowdown: 4, viewportWidth: 390, runs }, null, 2));
}
console.log(JSON.stringify({ phase, runs }));
