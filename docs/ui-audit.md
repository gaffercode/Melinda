# RSIA Melinda DHAI Kediri UI audit

> **Historical Snapshot (Superseded)**: This document records an earlier audit. For the current design system, see [Architecture](./architecture.md#design-system--typography-ssot).

## Source and scope

The isolated UI working directory is `D:/DEV/Monorepo.worktrees/melindasite-ui-audit`, a standalone Git snapshot at `1536090` on `codex/melindasite-ui-audit`. It was copied from the user-selected untracked capsule `healthcare/melindasite` in the main checkout. The historical worktree at `eabdca3f` uses capsule ID `healthcare/melinda` and a different package name. Its `src` and `public` match the active source when end-of-line differences are ignored. The working snapshot includes the active capsule's lockfile, contract and source. It excludes local environment files, dependencies, caches and build artifacts.

The production build lists 22 page templates. The six dynamic families yield 46 URLs: 4 news, 11 clinician, 6 article, 13 package, 8 service and 4 facility details. Alongside 16 direct routes, the smoke crawl covers 62 valid pages, the 404, and four query variants. Both runs collect 390, 768 and 1440 CSS pixel screenshots, HTTP status, image-alt counts, document overflow, heading typography, browser exceptions, and local asset errors. Axe 4.11.1 runs at 390 and 1440; the WCAG tag set includes WCAG 2.0/2.1 A/AA and WCAG 2.2 AA checks supported by axe. The full route lists and individual selectors are in the evidence files.

## Prioritized findings

| Surface and evidence | Impact | Local change and remaining verification |
|---|---|---|
| Shared header, all 67 tested views at 768 px. Utility links overflowed by 12 px. | High for page reflow at tablet. | Use the compact utility composition below desktop. Links shown in mobile navigation remain available. |
| Homepage at 390 px. The hero headline and entry links competed with the photo and search; three review pager targets measured 6 px high. | High for finding the next step and touch. | Surface doctor, service and contact links in the first section, retain the real hospital image, and increase review targets to 32 px. |
| Shared booking, login and Admission overlays. Baseline keyboard probe reached outside the dialog. | High for keyboard access. | Shared native dialog, Tab and Shift+Tab cycle, Escape, and trigger focus restoration. Existing submission and contact destinations remain intact. |
| Light editorial surfaces and footer. Baseline axe identified recurring muted text, white-on-orange CTA and low-opacity footer contrast failures. | High for text readability. | Contrast-specific text and CTA tokens, darker shared footer using the existing primary teal, and retained decorative brand orange. Exact residual selectors are in the audit findings. |
| Doctor directory, schedule and MCU. Filters shared similar controls but the MCU empty case showed a zero count without guidance. | Medium for recovery. | Announce counts and use short result feedback; empty MCU state includes a reset. |
| Long-form articles and contact page. The reading action and copy-address task had no dedicated feedback. | Medium for orientation and action confirmation. | Introduce scoped article progress and localized copy feedback. Retain native map, WhatsApp and telephone actions. |
| NEST and service details. The journey and an educational device mechanism deserve separate treatments. | Medium for comprehension. | Scoped NEST stage feedback and an optional, keyboard-operable sensor illustration with static server art. |

## Tokens and identity

The active root layout uses Inter from `next/font/google`. The active CSS uses primary teal `#0b646b`, light teal `#0e7c86`, dark teal `#063d42`, decorative orange `#ee6225`, emergency red `#ff5c5d`, title `#11393e`, body `#525c73`, and white/light teal surfaces. The editorial scale uses 30–40 px H1, 22–26 px H2, 17 px H3, 14–15 px body/lead, 12.5 px caption and 11.5 px metadata. Representative heading weight and line-height values are recorded per screenshot in the JSON. The new role-specific tokens preserve the active palette and add darker accent text `#a43b13`, muted text `#526275`, focus `#07565d` and motion values.

The inherited capsule guidance mentions Nunito Sans/Mulish and navy `#1c2674`, royal blue `#173b9f` and gold `#ffcf00`. Moving the active identity to that typography and palette requires a brand decision from Gaffer. The current work uses the active visual identity.

## Evidence and decisions

- Paired visual indexes at [390 px](../test-results/ui-audit/comparison-390.jpg), [768 px](../test-results/ui-audit/comparison-768.jpg), and [1440 px](../test-results/ui-audit/comparison-1440.jpg). The pairings show one representative URL per template. All actual URLs have full-page captures in the phase directories.
- [Findings by URL, viewport, area and impact](../test-results/ui-audit/findings.csv), [summary counts](../test-results/ui-audit/summary.json), and [changed files](../test-results/ui-audit/changed-files.txt).
- [Baseline route list](../test-results/ui-audit/before/coverage.json), [baseline audit](../test-results/ui-audit/before/results.json), [candidate route list](../test-results/ui-audit/after/coverage.json), and [candidate audit](../test-results/ui-audit/after/results.json).
- [Browser interactions](../test-results/ui-audit/after/interactions.json), [interaction trace](../test-results/ui-audit/after/interactions.zip), and [NEST lifecycle check](../test-results/ui-audit/after/motion-lifecycle.json).
- [Baseline lab samples](../test-results/ui-audit/before/lab.json), [candidate lab samples](../test-results/ui-audit/after/lab.json), and [NEST trace](../test-results/ui-audit/after/nest-motion.zip).
- [Registry inventory](./easeui-component-inventory.md) and [template-level motion, Anatomy and 3D decisions](./ui-motion-and-visual-decisions.md).

## Verification results

| Command from the isolated capsule | Exit | Observed result |
|---|---:|---|
| `node scripts/pnpm.mjs install --frozen-lockfile` | 0 | Clean baseline install with the active capsule lockfile |
| `node scripts/pnpm.mjs add -E gsap@3.15.1 @gsap/react@2.1.2` | 0 | Pinned runtime dependencies for NEST only |
| `node scripts/pnpm.mjs run lint` | 0 | Biome checked 79 files |
| `node scripts/pnpm.mjs run typecheck` | 0 | TypeScript completed |
| `node scripts/pnpm.mjs run test` | 0 | 7/7 unit and data/source checks passed |
| `node scripts/pnpm.mjs run build` | 0 | Next generated 65/65 build entries, including its internal entries |
| `node scripts/pnpm.mjs run deploy:dry-run` | 0 | Production artifact check passed |
| `node scripts/pnpm.mjs run start` | Running | Production server listened on 127.0.0.1:4350; homepage smoke returned 200 |
| `node scripts/ui-audit.mjs before http://127.0.0.1:4351` | 0 | 201 observations, 62 pages and four variants returned 200, and the 404 case returned 404 |
| `node scripts/ui-audit.mjs after http://127.0.0.1:4350` | 0 | 201 observations with the same statuses, zero local asset/runtime faults |
| `node scripts/ui-interaction-smoke.mjs after http://127.0.0.1:4350` | 0 | 13/13 scenarios passed in Edge |
| `node scripts/ui-lab.mjs before http://127.0.0.1:4351` | 0 | Nine baseline samples |
| `node scripts/ui-lab.mjs after http://127.0.0.1:4350` | 0 | Nine final samples |
| `git diff --check` | 0 | Patch whitespace check passed |

Across the two axe viewport widths, observations with reported violations went from 134/134 to 0/134. Repeated target occurrences are counted per URL and viewport. Contrast targets went from 5,981 to 0, small interactive targets from 9 to 0, and document overflow from 67/201 to 0/201. The 320 CSS px reflow check passed on seven patient entry pages.

The interaction suite exercised mobile drawer, desktop mega-menu, keyboard skip and focus, FAQ expansion, reviews while pending and when loaded, doctor search and schedule, booking validation and success, MCU empty/reset, the referral handoff generated with synthetic data and intercepted before opening WhatsApp, address clipboard, phone, BPJS, article progress, and the medical Figure. Trace evidence includes booking/error/success and navigation states. The no-WebGL check loaded the VIP Tulip photo; the no-JavaScript check rendered the Figure static art. There is no dedicated route-level loading screen in the audited application. The local reviews API returned `curated-live-stream`, and live Google Places remains unverified.

## Lab performance comparison

Three fresh Edge contexts per URL, 390 × 844 CSS pixels, 4× CPU slowdown, loopback network and WebGL disabled. LCP shows the median of three samples. CLS and interaction time show the maximum of the same samples. Interaction duration is an Event Timing observation for the scripted tap, not a complete INP sample. NEST tap activates a stage; the other paths open Admission.

| URL | LCP median before → after | CLS max before → after | Observed event max before → after |
|---|---:|---:|---:|
| `/` | 436 → 432 ms | 0 → 0 | 128 → 128 ms |
| `/cari-dokter` | 472 → 488 ms | 0 → 0 | 72 → 96 ms |
| `/nest` | 524 → 552 ms | 0 → 0 | 208 → 200 ms |

The maximum final LCP across these samples was 808 ms. The final scripted events were 200 ms or less. Every sampled CLS was 0. Workload variance and loopback delivery limit the interpretation of small changes. The target values are 2.5 s LCP, 200 ms INP and 0.1 CLS for field p75. [Core Web Vitals thresholds](https://web.dev/articles/vitals)

The accessibility audit uses automated checks plus scripted keyboard, focus, touch and accessibility-tree checks. A 320 CSS px viewport approximates the reflow space available at high zoom. A native browser zoom session, spoken screen-reader output and field Core Web Vitals require separate evidence. The route crawl does not establish complete WCAG 2.2 AA conformance. See [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [Core Web Vitals](https://web.dev/articles/vitals).
