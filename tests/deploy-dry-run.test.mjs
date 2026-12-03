import test from "node:test";
import assert from "node:assert/strict";
import { findLeaks, SERVER_ONLY } from "../scripts/deploy-dry-run.mjs";

test("SERVER_ONLY lists the env names this site keeps on the server", () => {
  assert.deepEqual(SERVER_ONLY, [
    "GOOGLE_PLACES_API_KEY",
    "GOOGLE_PLACE_ID",
    "MELINDAOS_NEWS_FEED_URL",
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
