# Testing — `healthcare/melindasite`

## Automated Suites
1. **Lint (`pnpm run lint`)**: Biome static analysis and accessibility checks (`useButtonType`, semantic markup).
2. **Typecheck (`pnpm run typecheck`)**: Strict TypeScript (`tsc --noEmit`).
3. **Unit & Data Integrity (`pnpm run test`)**: Node 24 `node --test tests/*.test.mjs` verifying route integrity, slug uniqueness, doctor-to-hospital/COE cross-references, and zero broken asset references.
4. **Build & Deploy Dry-Run (`pnpm run build && pnpm run deploy:dry-run`)**: Verifies static/SSR compilation of every route and absence of secret leakage.

## Test Policy
New and touched tests import and exercise the code under test (call the function, render the module, run the parser). Regex-on-source assertions are allowed only as absence guards, for example "this string must not appear in `src/`". Do not add new regex-on-JSX checks for presence or structure; cover those behaviours with a behavioural unit test or a Playwright scenario.

## Automated CI
Standalone `gaffercode/Melinda` runs `.github/workflows/ci.yml` on pull requests, pushes to `main`, and manual `workflow_dispatch` triggers (using 40-hex SHA-pinned GitHub Actions, read-only `contents: read` permissions, and zero repository secrets):
1. **Git LFS Checkout & PNG Binary Check**: Checks out the repository with `lfs: true` and recursively validates that every `*.png` under `public/` starts with PNG magic bytes (`89 50 4E 47`) so unresolved Git LFS pointer files fail fast.
2. **Quality Gate (`pnpm run check`)**: Runs Biome lint, TypeScript `tsc --noEmit`, Node 24 test suites (`tests/*.test.mjs`), and Next.js production build after `pnpm install --frozen-lockfile`.
3. **Deploy Dry-Run (`pnpm run deploy:dry-run`) vs Vercel Preview/Production**: Runs as a dedicated CI step to verify `.next/BUILD_ID` exists and scan `.next/static/**/*.js` for the 3 server-only variable names the site actually reads (`GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID`, `MELINDAOS_NEWS_FEED_URL`), independent from Vercel Preview and Production deployments (which build and inject live runtime environment variables on Vercel).

## Browser E2E Suite (Playwright)
Real-browser end-to-end tests live in `e2e/` and are configured via `playwright.config.ts`, completely decoupled from `pnpm run test` and `pnpm run check`.

### Prerequisites & Local Execution
1. **Build Prerequisite**: Run `pnpm run build` first. Playwright starts an isolated Next.js production server (`pnpm exec next start --hostname 127.0.0.1 --port 4350`, configurable via `PLAYWRIGHT_PORT` / `PLAYWRIGHT_BASE_URL`) with external data sources neutralized (`GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACES_LOCATION_ID`, `GOOGLE_PLACE_ID`, `MELINDAOS_NEWS_FEED_URL` cleared) so `/api/google-reviews` deterministically serves `curated-live-stream`.
2. **Windows Local Channel**: Set `PLAYWRIGHT_CHANNEL=msedge` (e.g., `$env:PLAYWRIGHT_CHANNEL='msedge'; pnpm run test:e2e`) to run against the preinstalled Microsoft Edge binary without downloading Chromium. Leave `PLAYWRIGHT_CHANNEL` unset on Ubuntu CI to use bundled Playwright Chromium. Use `pnpm run test:e2e:headed` for interactive debugging.

### Project Split & Coverage
- **`desktop-chromium` (`1440x900`)**: Excludes `@mobile-only` tests. Covers homepage reviews/images/tablist keyboard switching, desktop mega-menu (`Pusat Unggulan`), `Ctrl+K` Command Menu navigation, doctor search & MCU empty-state reset, doctor profile booking validation and WhatsApp hand-off, header `Daftar Online` modal, `Chat Admission` focus trap, `#melinda-chat` consent/validation paths, `/rujukan-cepat` privacy gate, and skip-link/FAQ/contact smoke checks.
- **`mobile-chromium` (`390x844`, `hasTouch: true`, `isMobile: true`)**: Excludes `@desktop-only` tests. Covers mobile navigation drawer open/`inert` close restoration, 320px reflow checks across all 7 patient entry routes (`/`, `/cari-dokter`, `/jadwal-dokter`, `/mcu`, `/hubungi-kami`, `/bpjs`, `/rujukan-cepat`) inspecting interactive controls against both viewport edges and clipping ancestors (`overflow-x: hidden`/`clip`, `contain: paint`, and nested horizontal scrollers), plus shared patient flows.
- **WebGL stage and smooth scroll (`e2e/stage-and-scroll.spec.ts`)**:
  - Both projects: the stage boots on a window route with one live canvas. These tests skip when the browser has no WebGL2.
  - Desktop:
    - A tier change rebuilds the stage on a fresh canvas.
    - During wheel inertia, a same-page hash link lands and the next wheel notch continues from the target, also for a click in the very frame where Lenis' easing completes, for both a plain hash link and a `next/link` to the current page; the homepage scroll cue lands; and `Home` reaches the top.
    - No shader links mid-scroll after a boot inside the COE track.
    - The tier-change and shader tests report 8 cores. CI runners have 2–4, which would pick the lite tier, and these two tests need the full tier.
- **Taps before hydration (`e2e/early-tap.spec.ts`)**: The spec holds the JS chunks back and taps an admission button before React listens: Chat Admission on both projects, and Daftar Online and Konsultasi & IGD on desktop. It expects the dialog once React is ready. A tap under the homepage opening curtain is not replayed, a later tap elsewhere cancels the replay, and a tap after hydration opens the dialog exactly once.
- **Homepage opening**: While the opening plays, a tap skips it and its click is swallowed by design. A test on `/` that is not about the opening calls `page.addInitScript(skipOpening)` from `e2e/helpers/portal.ts` before `goto`. Without it, a slow runner turns the test's first click into a skip.
- **Browser Guards (`e2e/helpers/portal.ts`)**: Every scenario blocks non-same-origin outbound requests, asserts zero `pageerror`, `console.error`, `requestfailed`, same-origin HTTP >= 400 responses, non-GET server mutations, or PII token leakage (covering URL paths, percent- and form-encoded `+` queries, request bodies, headers, and all synthetic form inputs including the referral summary).

### Standalone E2E CI & Legacy Scripts
- **Standalone E2E Workflow (`.github/workflows/e2e.yml`)**: Runs on pull requests, pushes to `main`, and `workflow_dispatch` on `ubuntu-24.04` with 40-hex SHA-pinned actions, `contents: read`, `lfs: true`, PNG magic-byte verification, `pnpm exec playwright install --with-deps chromium`, `pnpm run build`, `pnpm run test:e2e`, and failure-only HTML report upload (`playwright-report`, 7-day retention) with zero repository secrets.
- **Deploy Dry-Run Scope (`pnpm run deploy:dry-run`)**: Validates `.next/BUILD_ID` presence and confirms `.next/static/**/*.js` contains none of the 3 server-only variable names the site actually reads (`GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID`, `MELINDAOS_NEWS_FEED_URL`).
- **Legacy `scripts/ui-*.mjs` Scripts**: Retained for archival reference (`ui-audit.mjs`, `ui-interaction-smoke.mjs`, `ui-lab.mjs`, `ui-motion-smoke.mjs`) until the Playwright E2E suite stabilizes across repeated CI runs.
