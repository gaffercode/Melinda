import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const ROOT = path.resolve(import.meta.dirname, "..");
const PACKAGE_JSON_PATH = path.join(ROOT, "package.json");
const LOCKFILE_PATH = path.join(ROOT, "pnpm-lock.yaml");
const MIN_NEXT_VERSION = [16, 4, 6];
const EXACT_SEMVER_RE = /^(\d+)\.(\d+)\.(\d+)$/;

function compareSemver(actual, minimum) {
  for (let i = 0; i < 3; i += 1) {
    if (actual[i] !== minimum[i]) {
      return actual[i] - minimum[i];
    }
  }
  return 0;
}

test("package.json pins next to an exact semver >= 16.4.6", () => {
  const pkg = JSON.parse(fs.readFileSync(PACKAGE_JSON_PATH, "utf8"));
  const nextVersion = pkg.dependencies?.next;

  assert.equal(typeof nextVersion, "string", "dependencies.next must be a string");

  const match = EXACT_SEMVER_RE.exec(nextVersion);
  assert.ok(
    match,
    `dependencies.next must be an exact X.Y.Z semver without range/tag (received: ${nextVersion})`,
  );

  const parsed = [Number(match[1]), Number(match[2]), Number(match[3])];
  assert.ok(
    compareSemver(parsed, MIN_NEXT_VERSION) >= 0,
    `dependencies.next must be >= 16.4.6 to close GHSA-2464-fhr4-w9xw through GHSA-mfr8-8qww-v76h (received: ${nextVersion})`,
  );
});

test("pnpm-lock.yaml contains no vulnerable next@16.3.x or next@16.4.0..16.4.4 entries", () => {
  assert.ok(fs.existsSync(LOCKFILE_PATH), "Missing pnpm-lock.yaml");
  const lockfile = fs.readFileSync(LOCKFILE_PATH, "utf8");

  assert.equal(
    /next@16\.3\./.test(lockfile),
    false,
    "pnpm-lock.yaml must not contain any next@16.3. entries",
  );

  assert.equal(
    /next@16\.4\.[0-4](?!\d)/.test(lockfile),
    false,
    "pnpm-lock.yaml must not contain any next@16.4.0..next@16.4.4 entries",
  );
});
