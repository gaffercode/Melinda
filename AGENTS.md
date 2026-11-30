# AGENTS.md — Capsule `healthcare/melinda` (RSIA Melinda DHAI Kediri Official Website)

## Inheritance & Sovereignty
Read `.agents/HANDOFF.md` and `.agents/CONTEXT.md` first. This capsule is a 100% standalone SAFRS v1.1 project under `projects/healthcare/melinda/`. It owns its own `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `tsconfig.json`, `biome.jsonc`, and `project.contract.json`, with zero runtime, build, or test dependencies on the monorepo root or sibling capsules.

## Commands (run from capsule root)
- Install: `node scripts/pnpm.mjs install`
- Lint: `node scripts/pnpm.mjs run lint`
- Typecheck: `node scripts/pnpm.mjs run typecheck`
- Unit & Data Integrity Tests: `node scripts/pnpm.mjs run test`
- Production Build: `node scripts/pnpm.mjs run build`
- Production Start (Smoke Port 4350): `node scripts/pnpm.mjs run start`
- Deploy Dry-Run: `node scripts/pnpm.mjs run deploy:dry-run`

## Design & Clinical Governance Rules
- Preserve 1:1 clinical layout clarity (`#1c2674` Navy, `#173b9f` Royal Blue, `#ffcf00` Gold CTA, `#039187` Turquoise, `#ff5c5d` Emergency Red, `#ffffff`/`#f9fbfe` surfaces, `Nunito Sans` + `Mulish` typography).
- Keep all health calculators and medical articles explicitly educational and non-diagnostic per SAFRS R3 boundaries.
- Never commit real patient PII, credentials, or `.env` secrets.
