#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const result = spawnSync("pnpm", process.argv.slice(2), {
  cwd: ROOT,
  stdio: "inherit",
  shell: true,
});
process.exit(result.status ?? 1);
