# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

`AGENTS.md` is the canonical policy for this capsule; this file only adds what it lacks. Read `.agents/HANDOFF.md` and `.agents/CONTEXT.md` before working.

## Commands

Run everything from the capsule root. `scripts/pnpm.mjs` only spawns `pnpm` with the capsule as `cwd`, so `node scripts/pnpm.mjs run <script>` and `pnpm run <script>` are equivalent.

- `dev` serves on port 4350; `start` serves the production build on `127.0.0.1:4350`.
- `lint` runs `biome lint src scripts tests`. With PR #29, it runs `biome lint src scripts tests e2e playwright.config.ts`. The Biome formatter is disabled.
- `pnpm run test` runs the fast, non-browser suite (`node --test tests/*.test.mjs`). One file: `node --test tests/melinda-ssot-and-ui.test.mjs`. One case: `node --test --test-name-pattern="11 Gaffer" tests/*.test.mjs`.
- `deploy:dry-run` needs a finished `build`: it checks `.next/BUILD_ID` and scans `.next/static/**/*.js` for server-only variable names. It deploys nothing.
- `check` runs lint, typecheck, test and build in that order.
- With PR #29, `pnpm run test:e2e` runs the Playwright browser suite defined by `playwright.config.ts` and `e2e/*.spec.ts`.

If `pnpm run …` aborts with `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`, `node_modules` was copied from another checkout and pnpm wants to rebuild it. The tools still run directly (`node --test tests/*.test.mjs`, `node_modules/.bin/biome lint src scripts tests`, `node_modules/.bin/tsc --noEmit`). A fresh install fixes it but deletes and recreates `node_modules`.

## Architecture

**A content site with one optional live source.** There is no database, CMS, session or login. Every fact on the site is a typed constant in `src/data/*.ts` (a `readonly` array plus a `get…BySlug` helper); only news can also come from outside (next paragraph). Pages are server components that import those modules, and each dynamic route (`dokter`, `berita`, `pusat-unggulan`, `rumah-sakit`, `mcu/paket`, `jurnal-kesehatan`) lists its slugs in `generateStaticParams`, so those pages are generated at build time. The homepage reads `searchParams` (`?tab=`). Changing content means editing a data module, not a page.

**Two server-side integrations**, both off until their environment variables are set.

- `src/app/api/google-reviews/route.ts` calls Google Places only when `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` are set, caches for an hour, masks reviewer names, and otherwise returns the curated list in `src/data/reviews.ts`. Follow this pattern for any new external source: optional by environment variable, with a local fallback, so an offline or extracted build still succeeds.
- `src/lib/news.ts` reads the MelindaOS public news feed when `MELINDAOS_NEWS_FEED_URL` is set and puts its items in front of `src/data/news.ts`. It is stricter on purpose: with the variable set, a build fails while the feed is unreachable. The contract and the failure behaviour are in `docs/data.md` (News feed).

**The shell.** `src/app/layout.tsx` wraps every page in `PortalProvider` (client context: `id`/`en` locale, booking draft, and the open state of the two modals), then `TopBarAndHeader`, `SiteFooter` and `FloatingAndModals`.

- The booking and "Daftar Online" flows are not real transactions. They collect a few fields in the browser and end in a prefilled WhatsApp link from `buildWhatsAppUrl` (`src/data/hospitals.ts`). No backend receives patient data; keep it that way unless Gaffer decides otherwise (SAFRS R3).
- The locale toggle is client state. English copy is written inline in the components (`isEn ? … : …`); there is no i18n routing or message catalogue.
- `TopBarAndHeader` derives the highlighted nav item from the pathname (`activeRouteKey`). A new top-level route must be added there or it will highlight nothing.
- The homepage is one client component, `src/components/home/MelindaHomepageExact.tsx`. Its section ids are asserted by the tests.

**Styling.** Tailwind CSS v4 uses design tokens defined in `src/app/globals.css`. The palette uses primary `#078d8f`, primary ink `#067577`, secondary `#f97316`, accessible accent text `#ce3e0b`, border lines `#e2e8f0`, title ink `#0f172a`, and surfaces `#ffffff`, `#f7fafb`, `#f0f6f8`, and `#f6fbfb`. Plus Jakarta Sans is loaded through `next/font` as `--font-plus-jakarta` in `src/app/layout.tsx`. Text uses the `.melinda-eyebrow`, `.melinda-h1`–`.melinda-h3`, `.melinda-lead`, `.melinda-body`, `.melinda-caption` and `.melinda-meta` classes, which live in `@layer components` so utilities can override their color. `src/components/easyui/` holds zero-dependency local adaptations of EasyUI components; import them from its `index.ts` (inventory in `docs/easyui-component-mapping.md`).

**Media.** `next.config.ts` sets `images.unoptimized`, components use plain `<img>`, and every asset named in `src` is a local file under `public/media/**`. The one exception is the cover of a news item from the feed, which may be a remote `https` image. A test fails when any `/media/…` string in `src` has no file on disk.

**Legacy "Siloam" identifiers.** The site began as a layout study of another hospital portal. The remaining technical names with that word are the `.siloam-*` CSS classes and three section ids. No visitor-facing text may contain it. `tests/melinda-ssot-and-ui.test.mjs` strips an explicit allowlist of those identifiers and fails on any other occurrence, so a new identifier with that word needs an allowlist entry, and new copy must never use it.

## What the tests pin

Most unit tests read source files as text. `tests/news-feed.test.mjs` also exercises the feed parser and reader in `src/lib/news-feed.ts`. With PR #29, `e2e/*.spec.ts` exercises rendered browser flows via `pnpm run test:e2e`.

The unit suite pins the following:

- exactly 11 clinician slugs in `src/data/doctors.ts`, in a fixed order, each with its exact name and `verificationStatus`, and that two retired doctors never appear;
- the hospital identity strings in `src/data/hospitals.ts` and the 12 AdMedika partner codes in `src/data/articles.ts`;
- the homepage section ids, the list of route files, and the presence of the capsule documents.

A change to the roster, the identity facts or the routes therefore needs a deliberate test update, and the roster and identity facts need Gaffer's sign-off first.

## Relation to MelindaOS

`../melindaos` is a sibling capsule: the hospital's internal dashboard, with its own repository, risk tier and deployment. The two must not import from each other. The facts in `src/data` were copied from MelindaOS records by hand.

`/berita` here is public hospital news: the local list in `src/data/news.ts` plus, when `MELINDAOS_NEWS_FEED_URL` is set, the items staff publish through the MelindaOS public news feed. `/berita` in MelindaOS is the Director's internal daily edition, built from internal task and occupancy data. It is not a source for public news.
