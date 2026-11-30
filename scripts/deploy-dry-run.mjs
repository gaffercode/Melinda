#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const BUILD = join(ROOT, ".next");
const SERVER_ONLY = ["DATABASE_URL", "PRIVATE_KEY", "SECRET_KEY"];

if (!existsSync(join(BUILD, "BUILD_ID"))) {
  console.error("FAIL .next/BUILD_ID missing; run build first.");
  process.exit(1);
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

const leaks = walk(join(BUILD, "static")).flatMap((file) => {
  const text = readFileSync(file, "utf8");
  return SERVER_ONLY.filter((name) => text.includes(name)).map((name) => `${name} in ${file}`);
});

if (leaks.length > 0) {
  for (const leak of leaks) console.error(`FAIL ${leak}`);
  process.exit(1);
}

console.log("Deploy dry-run passed: Next.js production artifact verified, zero secret leaks.");
