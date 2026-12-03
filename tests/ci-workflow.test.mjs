import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const ROOT = path.resolve(import.meta.dirname, "..");
const CI_WORKFLOW_PATH = path.join(ROOT, ".github/workflows/ci.yml");
const PUBLIC_DIR = path.join(ROOT, "public");
const PNG_MAGIC_BYTES = [0x89, 0x50, 0x4e, 0x47];

function collectPngFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectPngFiles(fullPath, out);
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".png")) {
      out.push(fullPath);
    }
  }
  return out;
}

test("GitHub Actions CI workflow exists with pinned actions, LFS check, and quality gates", () => {
  assert.ok(fs.existsSync(CI_WORKFLOW_PATH), "Missing .github/workflows/ci.yml");
  const workflow = fs.readFileSync(CI_WORKFLOW_PATH, "utf8");

  for (const expected of [
    "actions/checkout@08c6903cd8c0fde910a37f88322edcfb5dd907a8",
    "pnpm/action-setup@73e46992e05b19abd31f2f3c20e0e7370d762115",
    "actions/setup-node@49933ea5288caeca8642d1e84afbd3f7d6820020",
    "lfs: true",
    "persist-credentials: false",
    "contents: read",
    "pnpm install --frozen-lockfile",
    "pnpm run check",
    "pnpm run deploy:dry-run",
  ]) {
    assert.ok(workflow.includes(expected), `CI workflow missing required entry: ${expected}`);
  }

  assert.match(
    workflow,
    /node-version:\s*["']24\.18\.0["']/,
    "CI workflow must pin node-version to 24.18.0",
  );

  for (const forbidden of [
    "MELINDAOS_NEWS_FEED_URL",
    "GOOGLE_PLACES_API_KEY",
    "secrets.",
  ]) {
    assert.equal(
      workflow.includes(forbidden),
      false,
      `CI workflow must not reference ${forbidden}`,
    );
  }
});

test("Every PNG under public/ is a real PNG binary rather than a Git LFS pointer", () => {
  assert.ok(fs.existsSync(PUBLIC_DIR), "Missing public/ directory");
  const pngFiles = collectPngFiles(PUBLIC_DIR);

  assert.ok(pngFiles.length > 0, "Expected at least one PNG file under public/");

  for (const filePath of pngFiles) {
    const buffer = fs.readFileSync(filePath);
    const hasPngMagic =
      buffer.length >= PNG_MAGIC_BYTES.length &&
      PNG_MAGIC_BYTES.every((byte, index) => buffer[index] === byte);

    assert.ok(
      hasPngMagic,
      `${path.relative(ROOT, filePath)} does not start with PNG magic bytes (possible Git LFS pointer)`,
    );
  }
});
