import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { findLeaks, SERVER_ONLY } from "../scripts/deploy-dry-run.mjs";

const ROOT = fileURLToPath(new URL("../", import.meta.url));

test("SERVER_ONLY lists the env names this site keeps on the server", () => {
  assert.deepEqual(SERVER_ONLY, [
    "GOOGLE_PLACES_API_KEY",
    "GOOGLE_PLACE_ID",
    "MELINDAOS_NEWS_FEED_URL",
    "MELINDAOS_MCP_URL",
    "MELINDAOS_MCP_TOKEN",
    "GEMINI_API_KEY",
    "GEMINI_MODEL",
    "INDEXNOW_KEY",
    "INDEXNOW_ADMIN_TOKEN",
  ]);
});

test("findLeaks reports a server-only name found in a client bundle", () => {
  assert.deepEqual(findLeaks('x="GOOGLE_PLACES_API_KEY"', "a.js"), [
    "GOOGLE_PLACES_API_KEY in a.js",
  ]);
});

test("findLeaks returns nothing for a clean bundle", () => {
  assert.deepEqual(findLeaks("const ok = 1;", "b.js"), []);
});

test("the CLI always reports an outcome and its exit code matches it (never silent)", () => {
  const run = spawnSync(process.execPath, ["scripts/deploy-dry-run.mjs"], {
    cwd: ROOT,
    encoding: "utf8",
  });
  const lines = `${run.stdout}${run.stderr}`.split(/\r?\n/).filter(Boolean);
  const failed = lines.some((line) => line.startsWith("FAIL "));
  const passed = lines.some((line) => line.startsWith("Deploy dry-run passed"));
  assert.notEqual(failed, passed, `expected exactly one outcome, got: ${lines.join(" | ")}`);
  assert.equal(run.status, failed ? 1 : 0);
});
