#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, realpathSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const BUILD = join(ROOT, ".next");
export const SERVER_ONLY = [
  "GOOGLE_PLACES_API_KEY",
  "GOOGLE_PLACE_ID",
  "MELINDAOS_NEWS_FEED_URL",
  "MELINDAOS_MCP_URL",
  "MELINDAOS_MCP_TOKEN",
  "GEMINI_API_KEY",
  "GEMINI_MODEL",
  "INDEXNOW_KEY",
  "INDEXNOW_ADMIN_TOKEN",
];

export function findLeaks(text, file) {
  return SERVER_ONLY.filter((name) => text.includes(name)).map((name) => `${name} in ${file}`);
}

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (full.endsWith(".js")) out.push(full);
  }
  return out;
}

function main() {
  if (!existsSync(join(BUILD, "BUILD_ID"))) {
    console.error("FAIL .next/BUILD_ID missing; run build first.");
    process.exit(1);
  }

  const leaks = walk(join(BUILD, "static")).flatMap((file) =>
    findLeaks(readFileSync(file, "utf8"), file),
  );

  if (leaks.length > 0) {
    for (const leak of leaks) console.error(`FAIL ${leak}`);
    process.exit(1);
  }

  console.log("Deploy dry-run passed: Next.js production artifact verified, zero secret leaks.");
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) main();
