import { chromium } from "@playwright/test";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const [phase, base] = process.argv.slice(2);
if (!["before", "after"].includes(phase) || new URL(base).hostname !== "127.0.0.1") {
  throw new Error("Usage: node scripts/ui-audit.mjs before|after http://127.0.0.1:PORT");
}

const buildRoutes = JSON.parse(await readFile(".next/app-path-routes-manifest.json", "utf8"));
const prerender = JSON.parse(await readFile(".next/prerender-manifest.json", "utf8"));
const templates = Object.values(buildRoutes).filter((path) => !path.startsWith("/_") && !path.startsWith("/api/")).sort();
const routes = [
  ...templates.filter((path) => !path.includes("[")),
  ...Object.keys(prerender.routes).filter((path) => templates.some((template) => {
    if (!template.includes("[slug]")) return false;
    const prefix = template.slice(0, -6);
    return path.startsWith(prefix) && !path.slice(prefix.length).includes("/");
  })),
  "/audit-page-not-found",
];
const cases = [{ path: "/?tab=doctor", label: "doctor-tab" }, { path: "/?tab=location", label: "service-tab" },
  { path: "/cari-dokter?q=zz-audit-empty", label: "no-doctors" },
  { path: "/mcu?q=zz-audit-empty", label: "no-packages" }];
const widths = [390, 768, 1440];
const out = join("test-results", "ui-audit", phase);
await mkdir(out, { recursive: true });
await writeFile(join(out, "coverage.json"), JSON.stringify({ templates, routes, cases, widths }, null, 2));

const axe = await readFile("test-results/audit-vendor/package/axe.min.js", "utf8");
const browser = await chromium.launch({ channel: "msedge", headless: true });
const results = [];
const jobs = widths.flatMap((width) => [
  ...routes.map((path) => ({ width, path, label: path === "/" ? "home" : path.slice(1).replaceAll("/", "--") })),
  ...cases.map((entry) => ({ width, ...entry })),
]);
const pending = [...jobs];

try {
  await Promise.all(Array.from({ length: 5 }, async () => {
    while (pending.length) {
      const { width, path, label } = pending.shift();
      const context = await browser.newContext({
        viewport: { width, height: width === 390 ? 844 : 900 },
        reducedMotion: "reduce",
        hasTouch: width < 1024,
      });
      const page = await context.newPage();
      const faults = [];
      page.on("pageerror", (error) => faults.push(`pageerror: ${error.name}`));
      page.on("response", (response) => {
        if (response.status() >= 400 && response.url().startsWith(base) && response.request().resourceType() !== "document") {
          faults.push(`HTTP ${response.status()} ${new URL(response.url()).pathname}`);
        }
      });
      const row = { width, path, label, faults };
      results.push(row);
      try {
        const response = await page.goto(base + path, { waitUntil: "load", timeout: 30000 });
        row.status = response.status();
        await page.evaluate(() => document.fonts.ready.then(() => null));
        row.layout = await page.evaluate(() => {
          const root = document.documentElement;
          const main = document.querySelector("main");
          const heading = main?.querySelector("h1");
          const style = heading && window.getComputedStyle(heading);
          return {
            overflow: root.scrollWidth - root.clientWidth,
            headings: main?.querySelectorAll("h1").length ?? 0,
            title: heading?.textContent?.trim(),
            font: style?.fontFamily,
            headingSize: style?.fontSize,
            headingWeight: style?.fontWeight,
            headingLineHeight: style?.lineHeight,
            links: main?.querySelectorAll("a").length ?? 0,
            buttons: main?.querySelectorAll("button").length ?? 0,
            missingAlt: document.querySelectorAll("img:not([alt])").length,
          };
        });
        const screenshot = `${width}-${label}.jpg`;
        await page.screenshot({ path: join(out, screenshot), type: "jpeg", quality: 65, animations: "disabled", fullPage: true, timeout: 20000 });
        row.screenshot = screenshot;
        if (width === 1440 || width === 390) {
          await page.addScriptTag({ content: axe });
          row.accessibility = await page.evaluate(async () => {
            const results = await window.axe.run({ runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] } });
            return results.violations.map(({ id, impact, nodes }) => ({
              id, impact, targets: nodes.map((node) => node.target),
            }));
          });
        }
      } catch (error) {
        row.error = error.message;
      } finally {
        await context.close();
      }
    }
  }));
} finally {
  await browser.close();
  results.sort((a, b) => a.width - b.width || a.path.localeCompare(b.path));
  await writeFile(join(out, "results.json"), JSON.stringify(results, null, 2));
}
const failed = results.filter((row) => row.error || row.status !== (row.path === "/audit-page-not-found" ? 404 : 200));
console.log(JSON.stringify({ phase, templates: templates.length, routes: routes.length, observations: results.length, failed: failed.map(({ width, path, status, error }) => ({ width, path, status, error })) }));
if (failed.length) process.exitCode = 1;
