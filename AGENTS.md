# AGENTS.md — Capsule `healthcare/melindasite` (RSIA Melinda DHAI Kediri Official Website)

## Inheritance & Sovereignty
Read `.agents/HANDOFF.md` and `.agents/CONTEXT.md` first. This capsule is a 100% standalone SAFRS v1.1 project under `projects/healthcare/melindasite/`. It owns its own `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `tsconfig.json`, `biome.jsonc`, and `project.contract.json`, with zero runtime, build, or test dependencies on the monorepo root or sibling capsules.

## Commands (run from capsule root)
- Install: `node scripts/pnpm.mjs install`
- Lint: `node scripts/pnpm.mjs run lint`
- Typecheck: `node scripts/pnpm.mjs run typecheck`
- Unit & Data Integrity Tests: `node scripts/pnpm.mjs run test`
- Production Build: `node scripts/pnpm.mjs run build`
- Production Start (Smoke Port 4350): `node scripts/pnpm.mjs run start`
- Deploy Dry-Run: `node scripts/pnpm.mjs run deploy:dry-run`

## Design & Clinical Governance Rules
- Preserve 1:1 clinical layout clarity. `src/app/globals.css` is the source of truth for design tokens: Melinda brand palette: Deep Teal primary `#078d8f` (teal text `#067577`), Neon Orange secondary `#f97316`, Soft Lavender lines `#e2e8f0`, Obsidian Black titles `#0f172a`, emergency red `#ff5c5d`, surfaces `#ffffff` and `#f6fbfb`, and Inter through `next/font`.
- Keep all health calculators and medical articles explicitly educational and non-diagnostic per SAFRS R3 boundaries.
- Never commit real patient PII, credentials, or `.env` secrets.
