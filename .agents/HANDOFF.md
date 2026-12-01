# HANDOFF — `healthcare/melindasite`

Last updated: 2026-12-01 (Claude Code, `main`, repository and first push to `gaffercode/Melinda`)

## Current state
- **2026-12-01 (supersedes the bullets below where they differ).**
  - Launch prep is merged into monorepo `main` (`9b28fed5`). The MelindaOS side is merged too (`08ab3d05`); its migration `202611300001` is applied in production; its public pull request is https://github.com/gaffercode/MelindaOs/pull/17 (open; Gaffer adds the Vercel Firewall rule on `/api/public/news`, then merges = production deploy).
  - Repository: Gaffer chose the private `gaffercode/Melinda`. `project.contract.json` declares it and a capsule `.gitattributes` repeats the root rules (LFS for the two brand PNGs, `eol=lf`): commit `4cee8fa6` (R1 in ref mode).
  - capsule-extract: root attributes 248 `eol: lf` and 2 `filter: lfs`, now also in the capsule; ignored local path only `docs/superpowers/` (plans, not read by tests or build); 0 `i/crlf`. `pnpm project:status` fails on other capsules without a contract (`corporate/slave-barbershop`, `healthcare/balowerti`, `healthcare/balowerti-os`), not on this one.
  - Split proof: `git subtree split --prefix=projects/healthcare/melindasite -b split/melindasite` → `c30ca9b1` (11 commits). Fresh clone of that branch: LFS PNGs smudged; install (frozen lockfile), lint, typecheck, test (22/22) and build (67 static pages) exit 0. History scan: no secret files or token patterns, no 16-digit numbers.
  - Pushed on Gaffer's word ("Ya, push"): `split/melindasite` → `gaffercode/Melinda` `main` (`c30ca9b1`, 2 LFS objects uploaded). A fresh clone of GitHub shows both PNGs as real images; the repository is private.
  - Vercel (Task 6 step 4, created by Gaffer in team Sentraverse Technology; the agent's Vercel connector got 403 on create, its CLI sees the project): project `melinda`, Git `gaffercode/Melinda` `main`, framework Next.js, project Node setting `26.x` while `package.json` `engines` says `>=24 <25` (the build log does not show which ran; set the project to 24.x to match the contract). First production deployment `melinda-ahvmwxxoa-sentraverse.vercel.app` Ready in 22 s (pnpm 11.21.0, 67 static pages); production URL `https://melinda-six.vercel.app`. No variables set, so `/berita` shows the local items only.
  - Step 5 verified on `https://melinda-six.vercel.app` (2026-12-01): all 62 `/sitemap.xml` routes 200; all 21 old paths 307 to their mapped destination; `/robots.txt` names `https://melinda.co.id/sitemap.xml` and disallows `/api/`; the page links `https://melindaos.app`; `/berita` lists 4 local items.
  - Feed live on production (2026-12-01, on Gaffer's "Ya, lanjut" and "Ya, pindah ke sin1"):
    - Vercel outage check PASSED on a preview (`melinda-3urcrgg82`) fed by a throwaway static project `melinda-feed-stub` (fictional fixture): with the stub answering 404, the refresh at 01:31:33Z failed (`[news] feed unavailable: status 404` in the runtime log) and the pages rendered at 01:31:54Z and 01:32:21Z still listed both stub items. The Vercel data cache keeps the last good feed as `next start` does.
    - First production redeploy with `MELINDAOS_NEWS_FEED_URL=https://melindaos.app/api/public/news` FAILED: `feed unavailable: timeout after 4000 ms` while prerendering. Cause: MelindaOS functions ran in `iad1` while Supabase is in `ap-southeast-1`, so one feed call took 2.0–3.9 s. The live site stayed on the previous deployment.
    - Fix: MelindaOS function region set to `sin1` (Vercel API, `resourceConfig.functionDefaultRegions`), MelindaOS redeployed (`X-Vercel-Id sin1::sin1`); feed latency 0.24–1.2 s, also with 8 concurrent calls. Website redeployed: production `melinda-jj30hijfp` Ready; no feed error in build or runtime logs; `/berita` 200 with the 4 local items (the feed has no published item yet).
    - Open: delete `melinda-feed-stub` (Gaffer's word); set project `melinda` Node to 24.x (contract); a feed-down cold build still fails by design, so a website deploy during a MelindaOS outage fails and the live deployment stays.
  - Next, each behind its own approval: the Vercel project for this repository (team, build settings; `MELINDAOS_NEWS_FEED_URL` unset until PR #17 is live and the preview outage check passes), the route names `/informasi-siloam/artikel` and `/mysiloam`, then the DNS steps of the launch plan (Task 6, steps 5–9). Later updates reach `gaffercode/Melinda` by re-running the split on `main` and pushing it.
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
