import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const ROOT = path.resolve(import.meta.dirname, "..");

const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

test("Typography loads Plus Jakarta Sans variable with true italic and enforces better-typography tokens", () => {
  const layout = read("src/app/layout.tsx");
  const css = read("src/app/globals.css");
  const articleCss = read("src/app/jurnal-kesehatan/article-editorial.module.css");
  const widgetCss = read("src/components/layout/MelindaChatWidget.module.css");

  // Variable Plus Jakarta Sans with normal + italic and display swap
  assert.match(layout, /import\s*\{\s*Plus_Jakarta_Sans\s*\}\s*from\s*"next\/font\/google"/);
  assert.match(layout, /style:\s*\[\s*"normal"\s*,\s*"italic"\s*\]/);
  assert.match(layout, /variable:\s*"--font-plus-jakarta"/);
  assert.match(layout, /display:\s*"swap"/);

  // Global tokens use --font-plus-jakarta without Inter-only cv feature tags
  assert.match(css, /--font-sans:\s*var\(--font-plus-jakarta\)/);
  assert.doesNotMatch(css, /"cv02"/);
  assert.match(css, /::selection\s*\{/);
  assert.match(css, /text-underline-position:\s*from-font;/);

  // Descending heading weights and >= 400 weight on lead text
  const weightOf = (selector) => {
    const m = css.match(new RegExp(`\\.${selector}\\s*\\{[\\s\\S]*?font-weight:\\s*(\\d+);`));
    assert.ok(m, `Expected font-weight on .${selector}`);
    return Number(m[1]);
  };
  const h1w = weightOf("melinda-h1");
  const h2w = weightOf("melinda-h2");
  const h3w = weightOf("melinda-h3");
  const leadW = weightOf("melinda-lead");
  assert.ok(h1w >= h2w && h2w >= h3w, `Expected descending heading weights (${h1w} >= ${h2w} >= ${h3w})`);
  assert.ok(leadW >= 400, `Expected .melinda-lead weight >= 400, got ${leadW}`);

  // Long-form article measure capped at 65ch and 1rem reading size
  assert.match(articleCss, /\.prose\s*\{[\s\S]*?max-width:\s*65ch;/);
  assert.match(articleCss, /\.prose\s*\{[\s\S]*?font-size:\s*1rem;/);

  // Chat widget uses unified --font-sans and 16px mobile inputs
  assert.match(widgetCss, /font-family:\s*var\(--font-sans\);/);
  assert.doesNotMatch(widgetCss, /--font-inter/);
  assert.match(widgetCss, /\.followupInput\s*\{[\s\S]*?font-size:\s*16px;/);
  assert.match(widgetCss, /\.composeInput\s*\{[\s\S]*?font-size:\s*16px;/);
});
