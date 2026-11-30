# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

`AGENTS.md` is the canonical policy for this capsule; this file only adds what it lacks. Read `.agents/HANDOFF.md` and `.agents/CONTEXT.md` before working.

## Commands

Run everything from the capsule root. `scripts/pnpm.mjs` only spawns `pnpm` with the capsule as `cwd`, so `node scripts/pnpm.mjs run <script>` and `pnpm run <script>` are equivalent.

- `dev` serves on port 4350; `start` serves the production build on `127.0.0.1:4350`.
- `lint` is `biome lint src scripts tests`. The Biome formatter is disabled, so there is no format step.
- `test` is `node --test tests/*.test.mjs`. One file: `node --test tests/melinda-ssot-and-ui.test.mjs`. One case: `node --test --test-name-pattern="11 Gaffer" tests/*.test.mjs`.
- `deploy:dry-run` needs a finished `build`: it checks `.next/BUILD_ID` and scans `.next/static/**/*.js` for server-only variable names. It deploys nothing.
- `check` runs lint, typecheck, test and build in that order.
- Playwright is a dev dependency, but there is no Playwright config and no spec file, so no browser test runs from a script.

If `pnpm run …` aborts with `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`, `node_modules` was copied from another checkout and pnpm wants to rebuild it. The tools still run directly (`node --test tests/*.test.mjs`, `node_modules/.bin/biome lint src scripts tests`, `node_modules/.bin/tsc --noEmit`). A fresh install fixes it but deletes and recreates `node_modules`.

## Architecture

**A static content site.** There is no database, CMS, session or login. Every fact on the site is a typed constant in `src/data/*.ts` (a `readonly` array plus a `get…BySlug` helper). Pages are server components that import those modules, and each dynamic route (`dokter`, `berita`, `pusat-unggulan`, `rumah-sakit`, `mcu/paket`, `informasi-siloam/artikel`) lists its slugs in `generateStaticParams`, so those pages are generated at build time. The homepage reads `searchParams` (`?tab=`). Changing content means editing a data module, not a page.

**The one server-side integration** is `src/app/api/google-reviews/route.ts`. It calls Google Places only when `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` are set, caches for an hour, masks reviewer names, and otherwise returns the curated list in `src/data/reviews.ts`. Follow this pattern for any new external source: optional by environment variable, with a local fallback, so an offline or extracted build still succeeds.

**The shell.** `src/app/layout.tsx` wraps every page in `PortalProvider` (client context: `id`/`en` locale, booking draft, and the open state of the two modals), then `TopBarAndHeader`, `SiteFooter` and `FloatingAndModals`.

- The booking and "Daftar Online" flows are not real transactions. They collect a few fields in the browser and end in a prefilled WhatsApp link from `buildWhatsAppUrl` (`src/data/hospitals.ts`). No backend receives patient data; keep it that way unless Gaffer decides otherwise (SAFRS R3).
- The locale toggle is client state. English copy is written inline in the components (`isEn ? … : …`); there is no i18n routing or message catalogue.
- `TopBarAndHeader` derives the highlighted nav item from the pathname (`activeRouteKey`). A new top-level route must be added there or it will highlight nothing.
- The homepage is one client component, `src/components/home/SiloamHomepageExact.tsx`. Its section ids are asserted by the tests.

**Styling.** Tailwind CSS v4 with design tokens as CSS custom properties in `src/app/globals.css`: teal primary (`--primary: #0b646b`), red-orange secondary (`--secondary: #ee6225`), and Inter loaded through `next/font`. Text uses the `.melinda-eyebrow`, `.melinda-h1`–`.melinda-h3`, `.melinda-lead`, `.melinda-body`, `.melinda-caption` and `.melinda-meta` classes, which live in `@layer components` so utilities can override their color. `src/components/easyui/` holds zero-dependency local adaptations of EasyUI components; import them from its `index.ts` (inventory in `docs/easyui-component-mapping.md`).

**Media.** `next.config.ts` sets `images.unoptimized`, components use plain `<img>`, and every asset is a local file under `public/media/**`. A test fails when any `/media/…` string in `src` has no file on disk.

**Legacy "Siloam" identifiers.** The site began as a layout study of another hospital portal. Technical names kept that word: the homepage component, the `.siloam-*` CSS classes, three section ids, and the routes `/informasi-siloam/artikel` and `/mysiloam`. No visitor-facing text may contain it. `tests/melinda-ssot-and-ui.test.mjs` strips an explicit allowlist of those identifiers and fails on any other occurrence, so a new identifier with that word needs an allowlist entry, and new copy must never use it.

## What the tests pin

The tests read source files as text; they do not render anything. They assert:

- exactly 11 clinician slugs in `src/data/doctors.ts`, in a fixed order, each with its exact name and `verificationStatus`, and that two retired doctors never appear;
- the hospital identity strings in `src/data/hospitals.ts` and the 12 AdMedika partner codes in `src/data/articles.ts`;
- the homepage section ids, the list of route files, and the presence of the capsule documents.

A change to the roster, the identity facts or the routes therefore needs a deliberate test update, and the roster and identity facts need Gaffer's sign-off first.

## Relation to MelindaOS

`../melindaos` is a sibling capsule: the hospital's internal dashboard, with its own repository, risk tier and deployment. The two must not import from each other. The facts in `src/data` were copied from MelindaOS records by hand.

`/berita` here is public hospital news from `src/data/news.ts`. `/berita` in MelindaOS is the Director's internal daily edition, built from internal task and occupancy data. It is not a source for public news.

## Known drift

- `AGENTS.md`, `README.md`, `docs/` and `.agents/` still name the capsule `healthcare/melinda`; `project.contract.json` says `healthcare/melindasite`, which matches the folder.
- The color and font line in `AGENTS.md` (navy, gold, Nunito Sans, Mulish) describes the first phase. `globals.css` is authoritative.
- `docs/architecture.md` lists `src/data/navigation.ts`, which does not exist. Navigation is defined inside `TopBarAndHeader.tsx`.
