# HANDOFF — `healthcare/melindasite`

Last updated: 2026-11-30 (Claude Code, branch `feat/melindasite-launch-prep`, worktree `melindasite-launch-prep`)

## Current state
- **Capsule on `main`**: the rename from `melinda` to `melindasite` merged into `main` as `7a6121a7` (2026-11-30, approved by Gaffer, integrity review written by Gaffer). The untracked copy that `main` held before is backed up at `D:\DEV\Monorepo.backup\melindasite-untracked-2026-11-30` (241 files).
- **This branch** holds the launch preparation, committed here and not merged:
  - Capsule documents name `healthcare/melindasite`, describe the current design tokens, the real data modules and the news feed.
  - "Portal MelindaOS" link in the top bar and the mobile drawer, from `HOSPITAL_INFO.staffPortalUrl` (`https://melindaos.app`).
  - News: `/berita` and `/berita/[slug]` read `src/lib/news.ts`, which merges the MelindaOS public feed (contract public-news v1) with `src/data/news.ts` when `MELINDAOS_NEWS_FEED_URL` is set. The server keeps the last feed that passed validation (`unstable_cache`, 300 s) and gives up on a feed after 4 s. Behaviour on failure and the publish and withdrawal delay are in `docs/data.md` (News feed).
  - Launch readiness: `HOSPITAL_INFO.websiteUrl` (`https://melinda.co.id`), `metadataBase`, `/sitemap.xml`, `/robots.txt`, and 21 temporary redirects from the paths of the old site in `next.config.ts`.
- **MelindaOS side**: the feed (`GET /api/public/news`) and the staff editor (`/berita-publik`) are on `feat/melindaos-public-news`, not merged, and its migration is not applied. Until both happen, nothing serves the feed.

## Work in flight
- **Merge of this branch into `main`** (Gate G1b): needs Gaffer's approval, a lease that walks VERIFYING, REVIEW and MERGED before closing, a new integrity review written by Gaffer, and a root `.agents/HANDOFF.md` entry.

## Verification observed (2026-11-30)
- On this branch, variable unset: `check` exit 0 (lint `76 files`, `tsc` clean, tests `22/22`, build `67` pages); `deploy:dry-run` exit 0.
- Production builds (`next build`, `next start`) with the variable set and a stand-in feed serving the test fixture:
  - Feed down, hanging, or answering an invalid 200: the homepage, `/berita` and item pages nobody had opened keep the last good feed and answer 200; a junk slug answers 404. A hanging feed costs at most about 4 s on the first render of such an item page.
  - Item withdrawn: 310 s later the first request still shows it on `/`, `/berita` and its page; from the second request they drop it and its page answers 404. When the two 300 s timers are out of step this takes one more window. A page nobody opens keeps its old copy until its next visitor, so there is no immediate takedown.
  - Fresh build with the variable set and the feed down: exit 1 (`news_feed_unavailable`, cause `ECONNREFUSED`), observed again after the cache change. Variable unset: exit 0.
- Browser, dev server on port 4361, 1440 px and 390 px: the portal link shows in the top bar and in the drawer, opens in a new tab, no horizontal overflow.
- Production build on port 4362: `/layanan-nipt` answers `307` to `/mcu/paket/skrining-genetik-m-nipt-hpv`; `/robots.txt` names `https://melinda.co.id/sitemap.xml`; the sitemap lists 62 URLs.

## Open risks
- The last-good behaviour relies on Next.js 16.3.8 `unstable_cache`, which Next marks deprecated. Recheck the outage case after any Next.js upgrade.
- With the variable set, a deploy fails while the feed is down. Deploy only while MelindaOS answers; unsetting the variable makes every feed item answer 404.
- Not yet checked on Vercel: that its data cache returns the expired feed during an outage as `next start` does. Check this on a preview before the variable is set in production.
- Deferred minors (validator looseness, `image.alt` unused, remote images without `referrerPolicy`, sitemap drops feed URLs during an outage, no canonical tags yet, text used as React keys, unbounded lists, unused `getMelindaNewsBySlug`, narrow redirect tests) are listed in the plan ledger.

## Blockers
- `pnpm run governance` on `main` stops at `check_topology` and also fails `check_project_independence`, both caused by other capsules (`corporate/tropisip`, `healthcare/balowerti`, `healthcare/balowerti-os`).
- `projects/healthcare/README.md` does not list this capsule. That file is leased to `TASK-20261110-SAFRS-GATE-REPAIR`, so the row is a root-scope follow-up.
- Port 4350 was in use by another process, so local checks ran on ports 4361, 4362 and 4371.

## Next action
- Gaffer approves the merge of this branch into `main` and writes its integrity review.
- Then, each behind its own approval: the MelindaOS branch (review, merge, migration), the repository, Vercel project and domain move for this site, and the Vercel outage check above before setting `MELINDAOS_NEWS_FEED_URL`.
- Open questions for Gaffer: whether `/informasi-siloam/artikel` and `/mysiloam` keep their names on `melinda.co.id` (5 of the 21 redirects point at them, which is why all 21 stay temporary); repository name and visibility, and the Vercel team; the Director's name, which this site and MelindaOS spell differently.
- The implementation plans are local only (`**/docs/superpowers/` is git-ignored at the monorepo root).
