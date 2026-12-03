# Testing — `healthcare/melindasite`

## Automated Suites
1. **Lint (`pnpm run lint`)**: Biome static analysis and accessibility checks (`useButtonType`, semantic markup).
2. **Typecheck (`pnpm run typecheck`)**: Strict TypeScript (`tsc --noEmit`).
3. **Unit & Data Integrity (`pnpm run test`)**: Node 24 `node --test tests/*.test.mjs` verifying route integrity, slug uniqueness, doctor-to-hospital/COE cross-references, and zero broken asset references.
4. **Build & Deploy Dry-Run (`pnpm run build && pnpm run deploy:dry-run`)**: Verifies static/SSR compilation of every route and absence of secret leakage.

## Automated CI
Standalone `gaffercode/Melinda` runs `.github/workflows/ci.yml` on pull requests, pushes to `main`, and manual `workflow_dispatch` triggers (using 40-hex SHA-pinned GitHub Actions, read-only `contents: read` permissions, and zero repository secrets):
1. **Git LFS Checkout & PNG Binary Check**: Checks out the repository with `lfs: true` and recursively validates that every `*.png` under `public/` starts with PNG magic bytes (`89 50 4E 47`) so unresolved Git LFS pointer files fail fast.
2. **Quality Gate (`pnpm run check`)**: Runs Biome lint, TypeScript `tsc --noEmit`, Node 24 test suites (`tests/*.test.mjs`), and Next.js production build after `pnpm install --frozen-lockfile`.
3. **Deploy Dry-Run (`pnpm run deploy:dry-run`) vs Vercel Preview/Production**: Runs as a dedicated CI step to validate `.next/BUILD_ID` and confirm zero server-only secret leakage in client bundles, independent from Vercel Preview and Production deployments (which build and inject live runtime environment variables on Vercel).
