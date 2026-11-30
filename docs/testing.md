# Testing — `healthcare/melindasite`

## Automated Suites
1. **Lint (`pnpm run lint`)**: Biome static analysis and accessibility checks (`useButtonType`, semantic markup).
2. **Typecheck (`pnpm run typecheck`)**: Strict TypeScript (`tsc --noEmit`).
3. **Unit & Data Integrity (`pnpm run test`)**: Node 24 `node --test tests/*.test.mjs` verifying route integrity, slug uniqueness, doctor-to-hospital/COE cross-references, and zero broken asset references.
4. **Build & Deploy Dry-Run (`pnpm run build && pnpm run deploy:dry-run`)**: Verifies static/SSR compilation of every route and absence of secret leakage.
