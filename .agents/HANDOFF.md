# HANDOFF — `healthcare/melindasite`

Last updated: 2026-11-30 (Claude Code, branch `feat/melindasite-launch-prep`, worktree `melindasite-launch-prep`)

## Current state
- **Capsule name**: the folder was renamed from `melinda` to `melindasite` on `feat/siloam-website-rebuild` (tip `ba5182c8`). That branch touches only this capsule. It is not merged into `main` yet. `main` still holds an identical untracked copy, backed up at `D:\DEV\Monorepo.backup\melindasite-untracked-2026-11-30` (241 files).
- **This branch** is cut from that tip and holds the launch preparation, all committed here and not merged:
  - Capsule documents name `healthcare/melindasite`, describe the current design tokens and list the real data modules.
  - "Portal MelindaOS" link in the top bar and the mobile drawer, from `HOSPITAL_INFO.staffPortalUrl` (`https://melindaos.app`).
  - News: `/berita` and `/berita/[slug]` read `src/lib/news.ts`, which merges the MelindaOS public feed (contract public-news v1) with `src/data/news.ts` when `MELINDAOS_NEWS_FEED_URL` is set. Nothing serves that feed yet; the MelindaOS side is a separate plan and is not started.
  - Launch readiness: `HOSPITAL_INFO.websiteUrl` (`https://melinda.co.id`), `metadataBase`, `/sitemap.xml`, `/robots.txt`, and 21 temporary redirects from the paths of the old site in `next.config.ts`.
- **Site**: the Phase 3 overhaul is complete. `.agents/DECISIONS.md` has the history.

## Work in flight
- **Merge of `feat/siloam-website-rebuild` into `main`**: Gaffer approved it on 2026-11-30. It waits for Gaffer to write `.safrs/reviews/verification-integrity.json` with `base_sha` `03e3406d25bbc29ef4884952b825866f2aa55cfb` and `change_set_sha256` `17b4621d5fa62bf19525305417b0e016a09d63cb339370cbe81d531cf73636a3`. Both values go stale when `main` or that branch moves. The merge commit also needs a root `.agents/HANDOFF.md` entry and the lease `TASK-20261130-MELINDASITE-MERGE` (previewed, not claimed).
- **Merge of this branch into `main`**: not requested yet. It comes after the merge above and needs its own approval, lease and integrity review.

## Verification observed (2026-11-30)
- On `feat/siloam-website-rebuild`: `install --frozen-lockfile` exit 0; `check` exit 0 (lint `68 files`, tests `7/7`, build `65` pages); `deploy:dry-run` exit 0.
- Merge rehearsals on a detached copy of `main` (`03e3406d`): no conflict; `check_sensitive_changes` prints `approved` for the two values above; `check_handoff` passes once the root handoff has an entry.
- On this branch, with `MELINDAOS_NEWS_FEED_URL` unset: `check` exit 0 (lint `76 files`, tests `17/17`, `tsc` clean, build `67` pages including `/sitemap.xml` and `/robots.txt`, no request to MelindaOS); `deploy:dry-run` exit 0.
- Browser, dev server on port 4361, 1440 px and 390 px: the portal link shows in the top bar and in the drawer, opens in a new tab, no horizontal overflow.
- Production build served on port 4362: `/layanan-nipt` answers `307` to `/mcu/paket/skrining-genetik-m-nipt-hpv`; a query string is carried over; `/robots.txt` names `https://melinda.co.id/sitemap.xml`; the sitemap lists 62 URLs.
- News feed on a production build (`next build` and `next start`, stand-in feed serving the test fixture, 18:04 to 18:16 WIB):
  - Feed up: `/berita` lists 6 items, the 2 feed items first; a feed-only item page answers 200.
  - Feed down, 310 s later, two requests: `/berita` and the item page still show the feed items; `/` answers 200 and also still shows them, because Next serves the last good fetch result.
  - First item withdrawn, 310 s later: the first request still shows it; from the second request `/berita` lists 5 items and the item page answers 404.
  - Fresh build with the variable set and the feed down: exit 1 (`news_feed_unavailable`). Fresh build with the variable unset: exit 0.

## Blockers
- `pnpm run governance` on `main` already stops at `check_topology` and also fails `check_project_independence`. Both are caused by other capsules (`corporate/tropisip`, `healthcare/balowerti`, `healthcare/balowerti-os`).
- `projects/healthcare/README.md` does not list this capsule. That file is leased to `TASK-20261110-SAFRS-GATE-REPAIR`, so the row is a root-scope follow-up.
- Port 4350 was in use by another process during this session, so local checks ran on ports 4361 and 4362.

## Next action
- Gaffer writes the review file; then the merge of `feat/siloam-website-rebuild` runs.
- Gaffer approves the merge of this branch into `main`.
- Then, each behind its own approval: the MelindaOS public news feed; the repository, Vercel project and domain move for this site.
- Open questions for Gaffer: the roles that may publish news in MelindaOS; whether the public routes `/informasi-siloam/artikel` and `/mysiloam` keep their names on `melinda.co.id` (5 of the 21 redirects point at them, which is why all 21 stay temporary); repository name and visibility, and the Vercel team; the Director's name, which this site and MelindaOS spell differently.
- The two implementation plans are local only (`**/docs/superpowers/` is git-ignored at the monorepo root): `docs/superpowers/plans/2026-11-30-melindasite-consolidation-and-launch.md` here and `docs/superpowers/plans/2026-11-30-public-news-feed.md` in MelindaOS.
