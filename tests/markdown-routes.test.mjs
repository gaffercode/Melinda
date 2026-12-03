import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const base = join(ROOT, "src", specifier.slice(2));
      for (const candidate of [base, `${base}.ts`, `${base}.tsx`, join(base, "index.ts")]) {
        if (existsSync(candidate)) {
          return nextResolve(pathToFileURL(candidate).href, context);
        }
      }
    }
    return nextResolve(specifier, context);
  },
});

const { renderRouteMarkdown } = await import("../src/lib/markdown.ts");

// Mirrors STATIC_PATHS in src/app/sitemap.ts ("" is the homepage).
const STATIC_PATHS = [
  "",
  "/berita",
  "/bpjs",
  "/cari-dokter",
  "/daftar-online",
  "/faqs",
  "/hubungi-kami",
  "/kebijakan-privasi",
  "/mcu",
  "/nest",
  "/pusat-unggulan",
  "/rujukan-cepat",
  "/rumah-sakit",
  "/tentang-kami",
];

test("every static sitemap route renders agent Markdown with status 200", () => {
  for (const path of STATIC_PATHS) {
    const route = path || "/";
    const result = renderRouteMarkdown(route);
    assert.equal(result.status, 200, `${route} must return 200`);
    assert.ok(result.body.startsWith("# "), `${route} body must start with "# "`);
  }
});

test("unknown route returns 404 Markdown status", () => {
  assert.equal(renderRouteMarkdown("/tidak-ada").status, 404);
});
