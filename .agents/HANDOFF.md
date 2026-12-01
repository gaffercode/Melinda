# HANDOFF — `healthcare/melindasite`

Last updated: 2026-12-01 (Claude Code, `main`, domains attached on Vercel; DNS change pending)

## Current state
- **2026-12-01, cutover (G5) started; DNS NOT changed yet (supersedes the bullets below where they differ).**
  - Gaffer's "Ya, tambahkan": `melinda.co.id` and `www.melinda.co.id` (307 redirect to the apex; the agent chose 307 over Vercel's permanent default until the cutover is verified) are attached to Vercel project `melinda` (`vercel api POST /v10/projects/…/domains`). Both came back `verified: true` with no ownership challenge and show `misconfigured: true`, as expected while DNS points at Hostinger.
  - Vercel asks for: apex `A` `216.150.1.1` and `216.150.16.1` (second choice `76.76.21.21`); `www` `CNAME` `f16d5c764cc1ab92.vercel-dns-016.com.` (second choice `cname.vercel-dns.com.`).
  - After attaching: `https://melinda.co.id/` still answers 200 from Hostinger (`Server: hcdn`, `platform: hostinger`), `https://melinda-six.vercel.app/` 200, and the zone read back from the Hostinger API is identical to the snapshot (apex `ALIAS`, `www` `CNAME`, `MX`).
  - Hostinger API `dns_records_validate` (validates only, changes nothing) accepted the two proposed record sets (apex `A` ×2 and `www` `CNAME`, TTL 300, `overwrite: true`). It does not answer two things: whether the apex `ALIAS` must be deleted before or after the `A` records are added, and whether the builder site or Hosting CDN writes the old records back.
  - Next, on Gaffer's word only: the DNS change itself (apex `ALIAS` → the two `A` records, `www` `CNAME` → the Vercel value), then Task 6 step 9 (verify) and step 10 (rollback from the snapshot if a check fails). Rollback values: apex `ALIAS` `melinda.co.id.cdn.hstgr.net.` and `www` `CNAME` `www.melinda.co.id.cdn.hstgr.net.`, both TTL 300; undoing the Vercel side is removing the two domains from the project.
- **2026-12-01, route names (G2a decided; supersedes the bullets below where they differ).**
  - Gaffer's "Diganti", then his choice of names: `/mysiloam` → `/daftar-online`, `/informasi-siloam/artikel` → `/jurnal-kesehatan`, `/informasi-siloam/artikel/[slug]` → `/jurnal-kesehatan/[slug]`.
  - Gaffer's "Ya, merge": `feat/melindasite-route-names` merged into monorepo `main` as `9e3313f4` (local, unpushed); lease `TASK-20261201-MELINDASITE-ROUTE-NAMES` walked VERIFYING, REVIEW, MERGED and closed. Published and deployed later the same day (see the release bullets below).
  - Gates before the merge: `check_sensitive_changes.py` on the branch classified the change set R1 with no integrity review required (capsule tests are not registered verification controls). `pnpm run governance` exits 1 on `check_topology.py` for `healthcare/balowerti` (6 missing capsule paths), the same on `main` before the merge; nothing in it names this capsule.
  - On `main` after the merge: lint exit 0 (95 files), tests 22/22, build exit 0 (66 static pages), typecheck exit 0, `deploy:dry-run` exit 0.
  - Release pushed on Gaffer's "Ya, split dan push" and "Sudah login, push"; no PR yet, production unchanged: local branch `melindasite-split` → `bf7c4066` (4 commits on top of `f92666f8`; its tree equals the capsule on `main` at `5898dae8`). `gaffercode/Melinda` `main` is still `5c70aac7`, whose tree equals `f92666f8`, so this tip merges without the merge-commit step of the design release.
    - Fresh clone of `bf7c4066`: 5 LFS PNGs real, install (frozen), lint, build (66 static pages), typecheck, test 22/22 and `deploy:dry-run` exit 0.
    - Scan of the 70 added lines: no phone-like numbers, 16-digit numbers, token patterns, e-mail addresses or new files; no `@g.us` anywhere in the split history.
    - Pushed `bf7c4066` to `gaffercode/Melinda` branch `release/route-names-20261201` over HTTPS after Gaffer re-ran `gh auth login` (the `gaffercode` token had expired; the SSH key is account `drferdi`, which cannot see the repository). `main` there is still `5c70aac7`.
    - Vercel preview `melinda-e9pntv0vh` (commit `bf7c406`) Ready, 66 static pages. Its pages sit behind Vercel Authentication (302 to SSO), so they were not requested from outside; the page checks are the local ones above.
    - Gaffer's "Ya, buka PR": https://github.com/gaffercode/Melinda/pull/6 is open (`release/route-names-20261201` → `main`, head `bf7c4066`). Devin Review passed with 2 flags that are only visible in the Devin app; they were not read (the agent's browser pane was not signed in) and Gaffer set them aside.
    - PR #6 merged on GitHub by `gaffercode` at 2026-12-01T09:38:24Z as `d89bef2b` (parents `5c70aac7`, `bf7c4066`; tree equals the split tree). The agent found it already merged when it went to merge on Gaffer's "Ya, merge".
    - Production `melinda-9k4b5pk5p` Ready. On `https://melinda-six.vercel.app`: 61/61 sitemap routes answer (60 with 200, `/jurnal-kesehatan` 307 to the journal feed), none carries the old word; `/daftar-online` and two article pages 200; a retired slug, `/pendaftaran-online`, `/blog-post`, `/red-flag-pada-kehamilan` and `/layanan-nipt` 307 to their destinations; the three old names 404; the homepage has no link to an old name and links `https://melindaos.app`.
    - Next, on Gaffer's word: the cutover (G5). `d89bef2b` is not in monorepo history; the next split still descends from `bf7c4066`, which `main` there contains. The handoff commits made after `5898dae8` are not in `bf7c4066`; they ride the next split.
  - Changed: the two route folders, every link to them, `activeRouteKey` checks in `TopBarAndHeader`, the sitemap, the destinations of three old-site redirects and the source of the retired-article redirects in `next.config.ts`, `scripts/ui-interaction-smoke.mjs`, and the documents that name the routes.
  - Tests changed with the implementation (integrity review needed before merge): `tests/siloam-portal.test.mjs` lists the new route files; `tests/melinda-ssot-and-ui.test.mjs` no longer strips the two route paths, so the word in any `.tsx` path now fails.
  - Agent's assumption, reported to Gaffer before the merge with an offer to add redirects; he approved the merge without asking for one: no redirect from the old names, because they were only ever served on `melinda-six.vercel.app`, never on `melinda.co.id`. They answer 404.
  - Kept as they are: the CSS classes `.siloam-*`, the section ids, the component `SiloamHomepageExact`, and all 21 old-site redirects as temporary (Task 6 step 11 makes them permanent after the cutover).
  - Verified in the worktree: lint exit 0 (95 files), typecheck exit 0, tests 22/22, build exit 0 (66 static pages), `deploy:dry-run` exit 0. `next start` on port 4364: `/daftar-online` 200; `/jurnal-kesehatan` 307 to `/berita?rubrik=jurnal#jurnal-kesehatan`; two article pages 200; a retired slug 307 to the journal feed; `/pendaftaran-online`, `/blog-post` and `/red-flag-pada-kehamilan` 307 to the new names; the three old names 404; sitemap 61 URLs with none carrying the old word.
  - Next, each on Gaffer's word: split, push and PR to `gaffercode/Melinda` (the merge-commit step from the design release applies again), then the cutover (G5).
- **2026-12-01, launch follow-ups (supersedes the bullets below where they differ).**
  - Node: on Gaffer's "Lanjutkan … Node 24.x", Vercel project `melinda` Node.js setting changed `26.x` → `24.x` (`vercel api PATCH /v9/projects/…`; the Vercel connector answers 404 for this project, the CLI works). Read back with `vercel project ls`: `24.x`. No deployment was triggered; the setting applies from the next build.
  - `melinda-feed-stub`: not found in team Sentraverse Technology, the only scope the CLI identity has (`vercel teams ls`), so the agent deleted nothing. `vercel project inspect melinda-feed-stub --scope sentraverse` answers `project_not_found` and `https://melinda-feed-stub.vercel.app/` answers 404 `DEPLOYMENT_NOT_FOUND`. Who removed it is not recorded here.
  - Domain, Task 6 step 6 done (read-only): zone snapshot at `D:\DEV\Monorepo.backup\melinda.co.id-zone-2026-12-01.txt` (17 record sets, Hostinger API `dns_records_list`). Hostinger also keeps its own snapshots; the newest is id `200568851` (2026-11-29, "Hosting CDN enabled").
  - The zone differs from the table in the launch plan:
    - The apex is one `ALIAS` to `melinda.co.id.cdn.hstgr.net.` (TTL 300), not `A`/`AAAA` records; the addresses a lookup shows are synthesised and rotate. The cutover therefore changes two records: apex `ALIAS` → the `A` Vercel shows, `www` `CNAME` → the value Vercel shows. There is no `AAAA` to delete.
    - Step 7 has nothing to lower: both records already have TTL 300 in the zone. The nameserver (`ns1.dns-parking.com`) still serves both the synthesised apex `A` and the `www` `CNAME` with TTL 3600, so allow up to an hour for either name. The served TTL differing from the zone TTL on exactly these two records suggests Hostinger's CDN layer controls them.
    - Records the table lacks, all to stay unchanged: `cdds` and `api.cdds` `A` `31.97.105.85`, `staff` `A` `72.60.78.188`, `h1`/`h2`/`h3` `CNAME` `connect.hostinger.com`, `autodiscover`/`autoconfig` `CNAME`, four DKIM records, `openai-business-claim` `TXT`. The apex has no SPF `TXT` and there is no `_dmarc` record.
    - The Hostinger site on the domain is a Website Builder site (`website_type: builder`) with Hosting CDN enabled. Not verified, and the open cutover risk: whether the apex and `www` records can be edited, and stay edited, while the CDN and the builder site remain connected to the domain.
  - `D:\DEV\Monorepo.backup` did not exist before this snapshot, so the backup `melindasite-untracked-2026-11-30` named further down is not at that path.
  - Not done, needs Gaffer's word: the cutover (G5: add `melinda.co.id` and `www.melinda.co.id` to the Vercel project, then the two record changes). `melinda.co.id` was attached to the Vercel project later the same day (top bullet).
- **2026-12-01, design release (supersedes everything below where it differs).**
  - Gaffer's "Ya, merge dan publish": `feat/melindasite-design-merge` merged into monorepo `main` as `3d926ea1`; lease `TASK-20261201-MELINDASITE-DESIGN-MERGE` walked VERIFYING, REVIEW, MERGED and closed.
  - README edits made directly on `gaffercode/Melinda` (PRs #1–#4 and the direct pushes `2c539796`, `6b9026e2`) were copied back verbatim: `2f25088d`, `0559a4e5`, `9bda3520`.
  - Split `f92666f8`; fresh clone: LFS PNGs real, install (frozen), lint, typecheck, test 22/22, build exit 0. Pushed to branch `release/design-content-20261201`; `main` there had moved, so a merge commit `a66e4897` with `gaffercode/Melinda` `main` as second parent (its tree equals the split tree) resolved the conflict. PR https://github.com/gaffercode/Melinda/pull/5 merged as `5c70aac7` after the Vercel preview passed.
  - Production `melinda-bzywuptx7` (commit `5c70aac7`) Ready. On `https://melinda-six.vercel.app`: 61/61 sitemap routes 200 with the same `/media/` set as the design preview (port 4353, `next/font` file hashes excluded); homepage shows the LARS, Medify, SATUSEHAT and BPJS logos and the Portal MelindaOS link; 24/24 homepage media 200; `/rasayana`, `/poli-obgyn-sabtu` and retired articles 307 to their new destinations.
  - Process risk: anything pushed straight to `gaffercode/Melinda` `main` makes the next split diverge. Edit the capsule in the monorepo only, then split and merge by PR. Next release needs the same merge-commit step because `5c70aac7` is not in monorepo history.
- **2026-12-01, launch (supersedes the bullets below where they differ).**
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
    - Closed on 2026-12-01 (see the top bullet): `melinda-feed-stub` is not found in the team and project `melinda` is on Node 24.x. Still true: a feed-down cold build still fails by design, so a website deploy during a MelindaOS outage fails and the live deployment stays.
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

## Design and content line (`melindasite-motion-polish`, integrated 2026-12-01)

Made in a separate local repository (8 commits, `1536090`..`6a11410`) and brought into the monorepo on branch `feat/melindasite-design-merge`. Its handoff, as written there:

Updated 2026-11-30.

### Current state

The MelindaOS article includes a responsive two-path architecture diagram and technical sections covering document governance, scheduled Medify snapshots, and AI source selection with human review. The source is the public MelindaOS README. Edge verified nine diagram steps, the direct section link, 14 px copy, and no overflow at 390, 768, and 1440 px. Lint, typecheck, tests (7/7), and build passed.

The MelindaOS news article now credits dr. Ferdi's 14-month build and describes the documented knowledge pipeline, dashboard, scheduled Medify integration, and AI authority boundaries. It links to the public MelindaOS repository. Edge verified the updated detail, homepage card, and news feed at 390 and 1440 px. Lint, typecheck, tests (7/7), and build passed.

News and journal descriptions and body copy use the site's 14 px body typography. Edge measured 14 px across ten detail pages and three feed views at 390, 768, and 1440 px. Lint, typecheck, tests (7/7), and build passed.

Health article details use the standard editorial header, typography classes, and news-width content columns on a white surface. Homepage blog cards use the same heading and category typography as the default site. Edge compared computed typography, header width, and banner width across all six articles against the existing site at 390, 768, and 1440 px. Interaction smoke (13/13), lint, typecheck, tests (7/7), and build passed.

Five blog illustrations were regenerated with GPT Image to vary Melinda's pose and framing. The child-fever kneeling scene remains. All six articles now display the owner-specified author attribution across the feed, homepage, and detail pages. Edge verified the images and exact credits at 390, 768, and 1440 px. Lint, typecheck, tests (7/7), and build passed.

A shared static 16:9 banner adds a red-orange BLOG label to all six health articles. Each article uses a distinct GPT Image illustration based on the supplied Melinda character reference. The illustrations are local WebP assets under public/media/blog. Edge verified all six images, matching labels, and placement across both feeds, homepage topic filters, and article detail pages at 390, 768, and 1440 px. Lint, typecheck, tests (7/7), and build passed.

Images remain stationary on pointer hover across the public site. Removed image zoom, pointer-tracked card lighting, and magnetic CTA translation. NEST selection still works with keyboard and click. Edge scanned 60 public routes with 79 representative image hover checks, plus header logo, CTA and NEST checks. The interaction smoke passed 13/13 and the motion smoke passed 24/24. Capsule lint, typecheck, tests (7/7), and build passed.

MelindaOS and Sky Bridge news use local WebP artwork generated with the built-in GPT Image tool. The MelindaOS lockup takes its emblem and palette from the hospital header asset. The Sky Bridge artwork transforms the previous concept render into a blueprint and carries a concept caption on the article. Edge verified both images on the articles, news feed, and homepage at 390, 768, and 1440 px. Capsule lint, typecheck, tests (7/7), and build passed.

Berita & Edukasi at /berita uses one editorial feed with a lead story and a responsive grid. The default feed alternates four hospital news stories with six DOCX-based health articles and preserves the order within each source. Section and topic filters use the URL. Legacy journal links open the relevant filter and current detail URLs are preserved. Lint, typecheck, tests (7/7), and build passed. Edge at 390, 768, and 1440 px verified the ten unique stories, image decoding, section and topic filters, old deep links, article return links, and no horizontal overflow. Preview: http://127.0.0.1:4353/berita.

The About page pairs vertical timelines with isometric archive cabinets drawn using the vendored MIT-licensed Anatomy kit. Selecting a date opens its corresponding drawer. History has five milestones, Management has three, and the leadership roster follows. Lint, typecheck, tests (7/7), and build passed. Edge verified both timelines on desktop and mobile, keyboard and touch selection, and reduced motion with JavaScript disabled. Local preview is at port 4353.

The facilities directory and detail pages use the supplied Poliklinik Spesialis and Paviliun Persalinan & Rawat Inap Keluarga photos. The landscape Tulip photo is the main room photo across room grids and NEST. The portrait Tulip photo replaces the VIP Tulip gallery tile. All four photos are local WebP assets with no EXIF metadata. Lint, tests (7/7), build and typecheck passed. Edge confirmed image decoding and responsive layout at 390 px and 1440 px on the local preview.

Saturday Clinic is retired from the public catalogue and navigation. Its dedicated page returns 404, and only its provisional Saturday schedule entry was removed. Dapur Sehat Jawa replaces Rasayana as an informational programme with three missions and a WhatsApp information link. The old Rasayana URL returns a 308 redirect. Capsule lint, typecheck, tests (7/7), and build passed. Edge verified the new copy at 390 px and 1440 px, and the existing public UI smoke passed 13/13 on the updated local preview.

The homepage accreditation and network row follows Warta RSIA Melinda on the motion-polish baseline `60a59de`. It displays five larger logos in their original colors: LARS DHP, BPJS Kesehatan, SATUSEHAT, Medify and PERSI Jawa Timur. The LARS DHP artwork matches the accreditor that lists RSIA Melinda Kediri (hospital code `3571148`) and has a separate 14 px bold text label. The original 348 × 304 image covers native device pixels at up to 3× density in the tested layouts. The [asset credits](../public/media/brand/accreditation-network-sources.txt) record provenance. The MelindaOS Medify feed returned a current snapshot received on 2026-11-30 at 06:00 WIB. The [Kemenkes integration dashboard](https://satusehat.kemkes.go.id/data/dashboard/7afbe4cf-32df-4738-a833-2ab378271300) identifies SATUSEHAT Production as its data source and lists successful November 2026 submissions for RS Ibu dan Anak Melinda, Kota Kediri, facility ID `1000278102`.

The final logo revision passed capsule lint, typecheck, unit tests (7/7) and production build (65 static pages generated). Edge checks at 390, 768 and 1440 px verified section order, five larger full-color logos, accessible names, no horizontal overflow or failed images, and stable placement while logo requests were delayed. The existing patient/UI smoke script passed 13/13 checks on the initial logo-row revision. Local preview is `http://127.0.0.1:4353/`.

The motion-polish candidate is in the isolated worktree `D:/DEV/Monorepo.worktrees/melindasite-motion-polish` on `codex/melindasite-motion-polish`, based on `74886d1`. The clean baseline remains at port 4350 and the candidate production build runs at port 4352. See [the motion audit](../docs/ui-motion-polish.md) for changed files, before/after traces and remaining measurement limits.

The motion candidate passed the capsule lint, typecheck, test and build gates, 24/24 motion checks, 13/13 patient-flow checks, 201 route/viewport observations and 134 axe observations. Calculator and registration results matched the baseline with synthetic inputs. The intermittent long traced frames on the 4× profile remain recorded in the audit.

The UI audit and implementation use the standalone local snapshot `1536090` on branch `codex/melindasite-ui-audit`. The original untracked capsule is the source of truth for this working baseline. Worktree `siloam-rebuild-185c` remains historical and belongs to this capsule under its name before the rename to `melindasite`.

The audited UI updates include direct hero links, improved contrast and focus, compact tablet navigation, native shared dialogs, doctor/MCU filter feedback, three adapted easeUI patterns, a scoped NEST GSAP sequence, and one server-rendered educational oximeter Figure. The GSAP versions are pinned in the capsule lockfile. Patient and service catalogs, clinical calculator rules, and the reviews route source were preserved.

### Observed verification

- Capsule wrapper install, lint, typecheck, unit tests (7/7), production build and deployment dry-run exited 0.
- Playwright ran 201 viewport/route observations per phase and 13 local patient and UI interactions on production mode port 4350. The final crawl had zero HTTP or local asset/runtime faults. 134 axe observations had zero reported violations.
- Two NEST client-navigation cycles removed two of three attached listener instances; one current instance remained. Oximeter server art also rendered with JavaScript disabled.
- The local reviews endpoint returned the curated fallback and the homepage displayed it. Google Places live mode remains unverified.
- See `docs/ui-audit.md`, `docs/easeui-component-inventory.md`, and `docs/ui-motion-and-visual-decisions.md` for detailed evidence and scope.

### Open decisions

The active Inter and teal/orange identity was retained. Aligning the brand with inherited Nunito Sans/Mulish and navy/royal blue/gold needs Gaffer’s decision. Room photos remain the verified facility view; a 3D prototype requires a validated measured plan or model. Spoken screen-reader output, native browser zoom and field Core Web Vitals have no verification in this audit. Publication actions require separate Gaffer authorization.
