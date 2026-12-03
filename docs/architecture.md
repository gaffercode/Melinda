# Architecture — `healthcare/melindasite`

## Stack & Structure
- **Framework**: Next.js 16 App Router (`src/app/**`) with React 19 Server + Client components.
- **Styling**: Tailwind CSS v4 with design tokens as CSS custom properties in `src/app/globals.css`.
- **Data Layer**: Strongly typed pure TypeScript modules under `src/data/*.ts` (`doctors.ts`, `coe.ts`, `mcu.ts`, `hospitals.ts`, `articles.ts`, `news.ts`, `reviews.ts`) with zero external runtime DB requirement so offline/extracted builds always succeed.
- **Server Integrations**: two, both off until their environment variables are set. `src/app/api/google-reviews/route.ts` calls Google Places when its two variables are set and otherwise returns the curated list in `reviews.ts`. `src/lib/news.ts` reads the MelindaOS public news feed when `MELINDAOS_NEWS_FEED_URL` is set (`docs/data.md`, News feed).
- **Isolation**: Zero imports outside capsule root; dedicated `pnpm-workspace.yaml` and `pnpm-lock.yaml`.

## Design System & Typography SSOT

The single source of truth is [src/app/globals.css](../src/app/globals.css) for design tokens and [src/app/layout.tsx](../src/app/layout.tsx) for font loading. The layout loads Plus Jakarta Sans via `next/font/google` and exposes it as `--font-plus-jakarta`.

- Brand colors use primary `#078d8f`, accessible primary ink `#067577`, primary dark `#055f61`, secondary `#f97316`, and high-contrast accent text `#ce3e0b`.
- Borders use `#e2e8f0`, titles use `#0f172a`, and surfaces use `#ffffff`, `#f7fafb`, `#f0f6f8`, and `#f6fbfb`.
- UI component motion uses `--motion-fast` (140 ms), `--motion-standard` (200 ms), and `--motion-panel` (260 ms).
- Page ViewTransition motion uses `--motion-page-exit` (240 ms) for the outgoing page and `--motion-page-enter` (320 ms) for the incoming page.
