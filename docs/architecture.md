# Architecture — `healthcare/melindasite`

## Stack & Structure
- **Framework**: Next.js 16 App Router (`src/app/**`) with React 19 Server + Client components.
- **Styling**: Tailwind CSS v4 with design tokens as CSS custom properties in `src/app/globals.css`.
- **Data Layer**: Strongly typed pure TypeScript modules under `src/data/` (`doctors.ts`, `coe.ts`, `mcu.ts`, `hospitals.ts`, `articles.ts`, `news.ts`, `reviews.ts`) with zero external runtime DB requirement so offline/extracted builds always succeed.
- **Server Integration**: `src/app/api/google-reviews/route.ts` is the only one. It calls Google Places when its two environment variables are set and otherwise returns the curated list in `reviews.ts`.
- **Isolation**: Zero imports outside capsule root; dedicated `pnpm-workspace.yaml` and `pnpm-lock.yaml`.
