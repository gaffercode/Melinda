# Architecture — `healthcare/melinda`

## Stack & Structure
- **Framework**: Next.js 16 App Router (`src/app/**`) with React 19 Server + Client components.
- **Styling**: Tailwind CSS v4 + Siloam CSS custom properties extracted from `www.siloamhospitals.com` (`src/app/globals.css`).
- **Data Layer**: Strongly typed pure TypeScript modules under `src/data/` (`doctors.ts`, `coe.ts`, `mcu.ts`, `hospitals.ts`, `articles.ts`, `navigation.ts`) with zero external runtime DB requirement so offline/extracted builds always succeed.
- **Isolation**: Zero imports outside capsule root; dedicated `pnpm-workspace.yaml` and `pnpm-lock.yaml`.
