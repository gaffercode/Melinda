# DECISIONS — `healthcare/melindasite`

## 2026-11-29 — Faithful `www.siloamhospitals.com` Reference Portal Baseline
- **Context**: Two prior experimental builds failed visual quality expectations due to chaotic layouts. Gaffer directed building the `www.siloamhospitals.com` portal cleanly first as the main reference foundation.
- **Decision**: Adopt Siloam's exact light-only clinical design tokens (`#1c2674`, `#173b9f`, `#ffcf00`, `#039187`, `#ff5c5d`, `#f9fbfe`, `Nunito Sans` + `Mulish`), 2-tier sticky header + mega-menu, `?tab=all` omni-search hero, structured 12-column grids, and full interactive patient journeys inside a 100% standalone Next.js 16 SAFRS capsule.

## 2026-11-29 — Phase 2 RSIA Melinda DHAI Kediri Content & Asset Adaptation
- **Context**: With the 1:1 clinical layout verified in `284c0fc1`, Gaffer ordered adapting all public content, clinicians, services, rooms, articles, and local photography to RSIA Melinda DHAI Kediri without altering the layout, grid, or card proportions.
- **Decision**: Extract only verified SSOT data and 130 local media files (`public/media/**`) from `3c48071a` and `melindaos` (never UI/Three.js components from rejected prior builds), enforce exact 11 confirmed clinicians + 0 `"Siloam"` public UI leakage via automated Node tests and live Playwright assertions, and keep the `#healthCalculator` maternal guide explicitly educational and non-diagnostic within SAFRS R3 boundaries.

## 2026-11-29 — Phase 2B Melinda Teal × Red-Orange Brand Identity, Berita Melinda & 1-Page Fast Referral
- **Context**: During live IDE preview review (`http://localhost:4350/`), Gaffer directed adopting Inter Variable smooth typography, softer heading weights, Melinda's dual Teal + Red-Orange palette, verbatim Director welcome prose, Partner Kami (`BPJS Kesehatan`, `AdMedika`, `Owlexa`, `Prudential`, `Mandiri Inhealth`, `BRI Life`, `+159 Asuransi Swasta Lain`), Editorial 4-Statement services, PrimeCare MCU with upscaled `dr. Al Imroatus Sholihah, Sp.PD`, 3D cartoon-realistic Blog illustrations, and replacing redundant promos with 4 `Berita Melinda` items plus a simple 1-page referral portal.
- **Decision**: Implement `src/data/news.ts`, `/berita`, `/berita/[slug]`, and zero-login administrative handoff `/rujukan-cepat` (strictly non-diagnostic per SAFRS R2/R3 boundaries) while preserving all core DOM landmarks and standalone capsule sovereignty.

## 2026-11-30 — Phase 3 EasyUI Standalone Suite, Uniform Inter Scale, Plain Indonesian Copy & Swiss Style Pusat Unggulan
- **Context**: Gaffer directed removing all heartbeat/ECG wave animations, purging generic decorative icons (especially in Headbar `"Pusat Unggulan"`), adopting components from EasyUI (`https://easyui.site`) with an explicit mapping inventory, enforcing uniform typography sizing across all pages, rewriting bureaucratic/medical-jargon copy into short plain Indonesian, and styling Pusat Unggulan (`01 Persalinan & ERACS` through `06 Anestesi & KIC`) with Swiss Style architectural grid lines without altering the Inter font or Melinda color palette.
- **Decision**: Build 12 zero-dependency React 19 + Tailwind v4 EasyUI adaptations in `src/components/easyui/` (transparently documenting that EasyUI has no standalone icon pack beyond `MorphingIcon`), place canonical `.melinda-*` typography classes inside `@layer components` so Tailwind utilities override color cleanly on dark/orange surfaces, eliminate `CoeIcon.tsx` and `HeroEditorialMotionLine`, rewrite verbose SSOT copy while preserving Gaffer's verbatim 5-paragraph *Sambutan Direktur Utama*, and implement orthogonal `1px` Swiss grid lines across all Pusat Unggulan views.

## 2026-11-30 — Capsule renamed to `healthcare/melindasite`; MelindaOS joined by link and HTTP feed
- **Context**: The website existed twice (`melinda` on a branch, `melindasite` untracked on `main`). Gaffer decided to rename on the branch and merge once, to link the site to MelindaOS from the top bar, and to show MelindaOS-published news on the site without Director approval per item.
- **Decision**: One capsule, `healthcare/melindasite`. The website and MelindaOS stay separate repositories and deployments. The site pulls `GET /api/public/news` (contract public-news v1) on the server and falls back to `src/data/news.ts`. No code is shared.

## 2026-11-30 — Melindasite UI audit

- The audit baseline uses the active `healthcare/melindasite` contract and capsule-local lockfile, captured as standalone Git snapshot `1536090`.
- Keep the active Inter and teal/orange identity. Apply role-specific contrast tokens and native interaction semantics.
- Use GSAP only for the NEST stage sequence. Adapt easeUI Alert, Copy Button and Progress against existing dependencies and preserve the upstream MIT notice.
- Limit the Anatomy illustration to a sourced, generic transmissive sensor on the child/perinatology detail page. Preserve the existing room gallery until validated 3D geometry is available.

## 2026-11-30 — Motion polish

- Use local 140/200/260 ms motion tokens and a shared native dialog lifecycle. Keep hover feedback to fine pointers and use reduced-motion media state across CSS and JavaScript.
- Keep result and command shells stable across changes, derive anchor offset from the sticky header height, and keep GSAP scoped to the existing NEST sequence.

## 2026-11-30 - Jurnal Kesehatan editorial preview

- Preserve the six DOCX manuscripts as source text for local editorial review. Keep guidance notes separate from the manuscript and avoid inherited doctor-review credits for replacement articles.
- Keep the existing article index URL and the matching pregnancy warning article URL. Route the five retired article URLs temporarily to the index.

## 2026-11-30 - Unified news and education index

- Use /berita for both editorial sections and deep-link journal filters to #jurnal-kesehatan. Preserve the four news and six current article detail URLs. Redirect the old journal index to the matching section.
- Apply the standard site typography and white surface to the unified index and journal details. The combined index carries noindex during local review of the health manuscripts.

## 2026-11-30 - Combined editorial feed

- Supersede the two stacked editorial sections with a single default feed. Alternate the existing editorial orders without assigning dates to manuscripts. Section and topic filters are shareable URL state.

## 2026-11-30 - Stationary imagery on hover

- Keep image geometry and crop fixed while browsing. Use color, border, opacity, or underline for passive pointer feedback. Reserve motion for intentional interactions.

## 2026-12-01 - Public route names without the legacy word

- **Context**: Gate G2a of the launch plan. Two public routes still carried the name of the portal the layout was studied from, and the site is about to take over `melinda.co.id`.
- **Decision** (Gaffer): `/mysiloam` becomes `/daftar-online`; `/informasi-siloam/artikel` and its `[slug]` become `/jurnal-kesehatan` and `/jurnal-kesehatan/[slug]`. CSS classes, section ids and the homepage component keep their names.
- **Assumption** (agent; reported to Gaffer before the merge, who approved the merge without asking for a redirect): the old names get no redirect, because they were only ever served on `melinda-six.vercel.app`, never on the public domain.

## 2026-12-01 - Melinda brand palette

- **Decision** (Gaffer, with the brand sheet): Deep Teal `#078d8f`, Neon Orange `#f97316`, Soft Lavender `#e2e8f0`, Obsidian Black `#0f172a` replace the teal `#0b646b` / orange `#ee6225` family.
- **Mapping** (agent): Deep Teal for fills, borders, icons and SVG art; `--primary-ink` `#067577` (same hue) for teal text and hover fills, because Deep Teal is 4.03:1 on white and text needs 4.5:1; `#055f61` for dark teal surfaces; Obsidian Black for titles and the patient-stories overlay; Soft Lavender for the two line tokens. The teal-tinted near-white surfaces keep their values.
- **White text on teal** (Gaffer: "Pakai #067577"): every teal fill, gradient, overlay or avatar that carries white text uses `#067577` (5.5:1) instead of Deep Teal (4.03:1); its hover goes to `#055f61`. Deep Teal stays on fills without text (indicators, bars, dots, SVG art, image placeholders).
- **Text on Neon Orange** (Gaffer, 2026-12-01: dark text was offered, then "Saya rasa bagus putih susu"): text on orange fills is milk white `#fdf8f0`, not pure white and not dark. Only two places carry it: the homepage calculator section (orange gradient) and the hover state of its topic chips. Accepted limit: `#fdf8f0` is 2.66:1 on `#f97316` (3.98:1 on the `#d74e15` gradient stop, 2.58:1 on `#f47840`), below WCAG AA 4.5:1 for body text; Gaffer chose the look.

## 2026-12-01 - Management roster from MelindaOS `/hrd`

- **Decision** (Gaffer: "Itu ketinggalan, ini yg benar: https://melindaos.app/hrd", "Ganti dr Novia menjadi PLT Heri Cahyono"): the management section of `/tentang-kami` follows the 7 structural officials on MelindaOS `/hrd` (read 2026-12-01, last changed there 19 November 2026). dr. Novia Dwi Anggraini is replaced by Heri Cahyono as Plt. Wakil Direktur Operasional; he also holds Kepala Bagian Pelayanan Penunjang, shown as one card. The four Kepala Bagian/Kepala Keuangan get the new group `Manajemen`.
- **Kept** (Gaffer): Komisaris (Hj. Eva Meliandri, dr. Dibya Arfianda) and Komite Medik (dr. Boyong Baskoro, dr. Dedi Wahyu Indrawijaya), which `/hrd` does not list.
- **Director's name** (Gaffer: "untuk situs (non document) Gunakan dr Ferdi Iskandar sh, mkn etc"): the public site keeps "dr. Ferdi Iskandar, S.H., M.Kn., C.L.M., CMCD"; MelindaOS documents use "dr. Ferdi Andriska". The difference is intended.
- **Agent's choices**: Widya Putimelinda's name follows `/hrd`; her card keeps "& Komisaris" from the previous site entry. "(Bu Yuni)" is dropped from Rahayu Wahyuni. No phone number from `/hrd` is published.
