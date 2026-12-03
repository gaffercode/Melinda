# Melindasite motion polish

> **Historical Snapshot (Superseded)**: This document records an earlier audit. For the current design system, see [Architecture](./architecture.md#design-system--typography-ssot).

## Baseline and scope

The active untracked capsule at `D:/DEV/monorepo/projects/healthcare/melindasite` matched 222 source, asset, test, and configuration blobs in snapshot `1536090` with no mismatches. The subsequent UI audit commit `74886d1` is the comparison build at port 4350. The motion work starts from that commit on the isolated branch `codex/melindasite-motion-polish`. The candidate production build uses port 4352.

## Motion treatment

| Surface | Baseline and treatment |
|---|---|
| Shared utility header, desktop mega-menu and mobile drawer | Desktop submenu combined a measured-height animation, delayed unmount and an entrance replay. Mobile Escape could leave the drawer open. One persistent shell now transitions opacity and a 6 px offset. Closed panels are inert. Escape returns focus when it closes a panel. The desktop search keeps its width on focus, and scrollbar space is reserved only for desktop fine pointers. |
| Booking, Admission, registration, command palette and homepage dialogs | Booking discarded its dialog on close. The command palette moved focus on a timeout and lost the trigger on dismissal. Shared native dialogs retain the shell for reversible entry/exit in Chromium, focus immediately and restore the trigger. Native form validation, patient submission destinations and educational content use their existing paths. |
| Doctor and MCU filters, tabs and search | Whole result grids used a key that changed as the query changed. Keep stable keyed cards and give newly inserted cards subtle opacity feedback. Short or empty results have a shared minimum footprint, and the command palette holds its list area steady. Clearing search restores focus. Tabs measure the indicator before paint, use the final selection and scroll only the horizontal tab list on arrow navigation. |
| FAQ and touch/mouse feedback | The accordion keeps one mounted panel per item, uses a reversible grid-row transition, and excludes collapsed content from the keyboard tree. Hover effects run for a hover-capable fine pointer. Pointer movement updates CSS without rerendering the whole card or button subtree. |
| Home, service, facility and editorial images | First-render text and logos are stable. Home slides and review cards use short opacity feedback for new items. Real facility photography remains a static gallery. Photo hover is a small scale change. Anchor navigation uses immediate scroll and derives its offset from the sticky header height. |
| NEST and informational counters | NEST keeps the scoped GSAP sequence. A press during an active tween leaves that tween in place. The scope and media cleanup stop motion when the page is left. Counters start at their actual value and only animate when source data changes, cancelling frames on cleanup or reduced motion. |
| Contact, IGD, booking, referral, insurance and schedules | The first paint exposes the action. Feedback is limited to the interaction and subsequent state. Contact destinations, form data and schedule/service sources remain the existing ones. |

Local tokens define 140 ms for hover/press, 200 ms for state and 260 ms for panels. The displacement is 1 px for press and 6 px for panel entry. Entrance uses cubic-bezier(0.23, 1, 0.32, 1), and sliding indicators use ease-in-out. Reduced motion sets the durations and offsets to zero and retains semantic state, colors and borders. [easeUI Playground](https://easeui.dev/playground)

## Browser evidence

- [Baseline scenarios](../test-results/motion/before/results.json) and [candidate scenarios](../test-results/motion/after/results.json). The trace groups identify menu reversal, doctor query and booking as well as command search, tabs, FAQ, gallery/reviews and NEST navigation.
- Desktop trace [baseline](../test-results/motion/before/desktop.zip) and [candidate](../test-results/motion/after/desktop.zip).
- Mobile 390 px with 4× CPU throttling [baseline](../test-results/motion/before/mobile-4x.zip) and [candidate](../test-results/motion/after/mobile-4x.zip).
- Mobile reduced motion [baseline](../test-results/motion/before/mobile-reduced.zip) and [candidate](../test-results/motion/after/mobile-reduced.zip).
- [Route crawl](../test-results/ui-audit/after/results.json) and [patient-flow regression](../test-results/ui-audit/after/interactions.json).
- [Calculator and online registration parity](../test-results/motion/after/patient-modal-parity.json). Synthetic input produced the same calculator output and registration destination on both builds. Escape restored focus on the candidate. No external message was sent.
- [Supplemental checks](../test-results/motion/after/supplemental.json) and [doctor filter probe without tracing](../test-results/motion/after/filter-without-tracing.json).

| Chromium profile | Scenarios passed before → after | Frame intervals over 40 ms before → after |
|---|---:|---:|
| Desktop 1440 px | 6/8 → 8/8 | 4 → 5 |
| Mobile 390 px, 4× CPU slowdown | 5/8 → 8/8 | 10 → 11 |
| Mobile 390 px, reduced motion | 4/8 → 8/8 | 0 → 0 |

The nine baseline failures concerned mobile Escape, command menu trigger focus, booking shell replacement on reopen, and the reduced-motion tab indicator still transitioning. All 24 final scenarios passed. The doctor filter preserved its caret and input position across query changes. The schedule note moved 0 px between zero and one result in the supplemental desktop probe. The first article anchor on mobile moved from 83 px behind the sticky header to 12 px below it. The site passed 320 CSS px reflow checks on seven patient entry pages. The carousel photo changed and decoded on touch, the editorial photo transition affected scale only over 140 ms, and the informational counter showed only its actual value in the sample.

Timing samples are animation-frame intervals in a 1.2 second lab window during tracing. Layout shift sums include input-associated observations such as FAQ expansion. The longest final traced interval was 146 ms on the desktop filter path. The isolated three-run desktop filter probe without tracing recorded no frame intervals over 40 ms for the candidate and a maximum of 12 ms. Traced samples still contain intermittent long frames on the 4× profile. The data do not establish a consistent frame-rate improvement. It does not cover a physical phone or an engine outside Chromium.

## Verification

| Command | Exit | Observed result |
|---|---:|---|
| `node scripts/pnpm.mjs install --frozen-lockfile` | 0 | Clean capsule-local install |
| `node scripts/pnpm.mjs run lint` | 0 | 80 files checked |
| `node scripts/pnpm.mjs run typecheck` | 0 | TypeScript passed |
| `node scripts/pnpm.mjs run test` | 0 | 7/7 tests passed |
| `node scripts/pnpm.mjs run build` | 0 | 65/65 build entries |
| `node scripts/ui-motion-smoke.mjs before http://127.0.0.1:4350` | 1 | 15/24, the observed baseline failures above |
| `node scripts/ui-motion-smoke.mjs after http://127.0.0.1:4352` | 0 | 24/24 |
| `node scripts/ui-audit.mjs after http://127.0.0.1:4352` | 0 | 201 observations spanning 22 templates, all 46 slug URLs, 404 and four query variants. Zero overflow or local asset/runtime faults and zero axe findings in 134 observations. |
| `node scripts/ui-interaction-smoke.mjs after http://127.0.0.1:4352` | 0 | 13/13. Booking validation and success, pending and loaded reviews, search, filters, phone/IGD, BPJS, synthetic referral, FAQ, article progress, no-WebGL photos, and other shared controls. |
| `git diff --check` | 0 | Patch whitespace check |

[Changed files](../test-results/motion/changed-files.txt).
