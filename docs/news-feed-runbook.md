# News Feed Preflight & Outage Runbook — `healthcare/melindasite`

Operates the MelindaOS public news feed integration (`src/lib/news.ts`, `src/lib/news-feed.ts`, contract `public-news v1`) without weakening `/berita`'s fail-closed `getNews()` behavior.

## Commands & Environment Injection

- `pnpm run preflight:news` — optional check; skips cleanly (exit `0`, `category=unset`) when `MELINDAOS_NEWS_FEED_URL` is unset or whitespace.
- `pnpm run preflight:release` — release gate (`--require-url`); fails (exit `1`, `category=missing_required_url`) if `MELINDAOS_NEWS_FEED_URL` is missing.
- Local loopback smoke check only: `node scripts/preflight-news-feed.mjs --require-url --allow-insecure-local --timeout-ms 4000`. Unknown flags exit `2` (`invalid_args`).

> **Important (Node `.env` loading):** Plain `node` does **not** auto-load `.env.production` or `.env.production.local` the way `next build` does. Always inject the production `MELINDAOS_NEWS_FEED_URL` into the shell/CI environment before running `pnpm run preflight:release`, and run the preflight **as close as possible before the production build** so cold-cache `generateStaticParams()` / ISR prerendering sees a live, valid feed.

## Strict Transport & Redaction Policy

- **Strict `redirect: 'manual'` policy:** Preflight requests never follow HTTP redirects (`redirect: 'manual'`, `cache: 'no-store'`). Any `3xx` status or `opaqueredirect` fails immediately as `redirect_not_allowed`. Configure `MELINDAOS_NEWS_FEED_URL` to point directly at the canonical HTTPS endpoint so production builds never depend on redirect chains or inadvertently forward requests across origins.
- **Strict redaction:** Preflight output and return values never print or return raw URLs, credentials/userinfo, response headers, response bodies, raw `error.cause.message`, or stack traces. Every outcome maps to a bounded, safe category string.

## Safe Category Triage

| Category / Warning | Meaning | Triage & Action |
| --- | --- | --- |
| `unset` (`skip`) | `MELINDAOS_NEWS_FEED_URL` not set (non-release mode) | Expected for local builds using bundled `src/data/news.ts` only. |
| `missing_required_url` | `MELINDAOS_NEWS_FEED_URL` empty under `--require-url` | Inject the production env var explicitly before `pnpm run preflight:release`. |
| `invalid_url` / `userinfo_not_allowed` / `insecure_protocol` | Malformed URL, embedded `user:pass@`, or non-HTTPS protocol | Fix `MELINDAOS_NEWS_FEED_URL` to a plain `https://` URL without credentials. |
| `redirect_not_allowed` | Upstream answered `3xx` or opaque redirect | Update `MELINDAOS_NEWS_FEED_URL` to the final canonical HTTPS URL (check apex vs `www` or trailing-slash redirects). |
| `timeout` / warning `latency_near_timeout` | Exceeded 4000 ms timeout or crossed 2500 ms warning threshold | Check Singapore (`sin1`) edge-to-origin latency, cold starts, and MelindaOS database query time before deploying. |
| `http_status_<NNN>` | Upstream returned non-200 HTTP status | For `403` / `429`, inspect **Vercel Firewall** / WAF / Bot Protection rules blocking build/server requests; for `5xx`, investigate MelindaOS health before retrying release. |
| `invalid_json` | HTTP 200 body could not be parsed as JSON | Commonly an upstream HTML maintenance page or Vercel Firewall challenge page returning 200/non-JSON; inspect origin response outside logs. |
| `invalid_contract:<field>` | JSON violated `public-news v1` at `<field>` | Coordinate with MelindaOS to fix the reported contract field (`schemaVersion`, `generatedAt`, `items[n].slug`, `image.url`, etc.) before release. |
| `network_error` | DNS, TLS, or TCP failure | Verify origin DNS, TLS certificate validity, and egress reachability from the build runner. |
| Warning `empty_feed_items_verify_canary` | HTTP 200 valid envelope, but `items: []` | Run a **canary slug smoke check** before shipping: confirm whether MelindaOS intentionally has zero active public posts or whether a known published canary slug vanished due to upstream filtering/regression. |

## Production Outage Policy

- **NEVER unset `MELINDAOS_NEWS_FEED_URL` in production as an outage workaround.** Unsetting it drops every MelindaOS-sourced item from `getNews()` and causes previously live `/berita/<slug>` URLs to answer **404**.
- Keep `MELINDAOS_NEWS_FEED_URL` configured during an upstream outage:
  - Warm cache: `unstable_cache` continues serving the last good validated feed across `/`, `/berita`, and `/berita/<slug>`.
  - Cold cache: `getNews()` stays fail-closed and `/berita` renders the patient-friendly error boundary (`src/app/berita/error.tsx`) with Retry, Home, and IGD 24 Jam contact while the homepage (`getNewsOrLocal()`) falls back cleanly to local news.

## Next.js Upgrade Check

- `unstable_cache` stale-on-error retention and cold-cache fail-closed behavior were verified on **Next.js 16.4.6**. Re-verify both behaviors (warm stale retention on refresh failure + cold-cache error boundary) after every Next.js upgrade.
