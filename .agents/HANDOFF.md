# HANDOFF — `healthcare/melindasite`

Last updated: 2026-11-30 (Claude Code, branch `feat/melindasite-launch-prep`, worktree `melindasite-launch-prep`)

## Current state
- **Capsule name**: the folder was renamed from `melinda` to `melindasite` on `feat/siloam-website-rebuild` (tip `ba5182c8`). That branch touches only this capsule. It is not merged into `main` yet. `main` still holds an identical untracked copy, backed up at `D:\DEV\Monorepo.backup\melindasite-untracked-2026-11-30` (241 files).
- **This branch** is cut from that tip and holds the launch preparation. Done so far: the capsule documents name `healthcare/melindasite`, describe the current design tokens and list the real data modules.
- **Site**: the Phase 3 overhaul is complete (EasyUI components, uniform Inter scale, plain Indonesian copy, Swiss-style Pusat Unggulan). `.agents/DECISIONS.md` has the history.

## Work in flight
- **Merge of `feat/siloam-website-rebuild` into `main`**: Gaffer approved it on 2026-11-30. It waits for Gaffer to write `.safrs/reviews/verification-integrity.json` with `base_sha` `03e3406d25bbc29ef4884952b825866f2aa55cfb` and `change_set_sha256` `17b4621d5fa62bf19525305417b0e016a09d63cb339370cbe81d531cf73636a3`. Both values go stale when `main` or that branch moves. The merge commit also needs a root `.agents/HANDOFF.md` entry and the lease `TASK-20261130-MELINDASITE-MERGE` (previewed, not claimed).
- **Launch preparation on this branch**: the MelindaOS portal link, the public news feed, and the domain, sitemap and redirect work are not started.

## Verification observed (2026-11-30)
- On `feat/siloam-website-rebuild`: `install --frozen-lockfile` exit 0; `check` exit 0 (lint `68 files`, tests `7/7`, build `65` pages); `deploy:dry-run` exit 0.
- Merge rehearsals on a detached copy of `main` (`03e3406d`): no conflict; `check_sensitive_changes` prints `approved` for the two values above; `check_handoff` passes once the root handoff has an entry.
- On this branch: `node --test tests/*.test.mjs` passes `8/8` after the document update.

## Blockers
- `pnpm run governance` on `main` already stops at `check_topology` and also fails `check_project_independence`. Both are caused by other capsules (`corporate/tropisip`, `healthcare/balowerti`, `healthcare/balowerti-os`).
- `projects/healthcare/README.md` does not list this capsule. That file is leased to `TASK-20261110-SAFRS-GATE-REPAIR`, so the row is a root-scope follow-up.

## Next action
- Gaffer writes the review file; then the merge of `feat/siloam-website-rebuild` runs.
- Finish the launch preparation on this branch and ask Gaffer to approve its single merge into `main`.
- Open questions for Gaffer: the roles that may publish news in MelindaOS; whether the public routes `/informasi-siloam/artikel` and `/mysiloam` keep their names on `melinda.co.id`; repository name and visibility, and the Vercel team; the Director's name, which this site and MelindaOS spell differently.
- The two implementation plans are local only (`**/docs/superpowers/` is git-ignored at the monorepo root): `docs/superpowers/plans/2026-11-30-melindasite-consolidation-and-launch.md` here and `docs/superpowers/plans/2026-11-30-public-news-feed.md` in MelindaOS.
