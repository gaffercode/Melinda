# UI motion and visual decisions

> **Historical Snapshot (Superseded)**: This document records an earlier audit. For the current design system, see [Architecture](./architecture.md#design-system--typography-ssot).

The route list follows the production build. Every detail URL inherits its template decision unless specified below. Screenshots and automated reflow results are in `test-results/ui-audit/{before,after}`. Interaction and trace coverage is limited to the scenarios named in the audit report.

| Template | Motion decision | Anatomy and 3D decision |
|---|---|---|
| `/` | Keep the real hospital photo in the initial HTML. Use color feedback on the three patient links. Keep the review carousel user-controlled when reduced motion is enabled. | Use the existing map and photos. The main job is route selection. |
| `/nest` | Sequence the active stage rail and marker on activation using scoped GSAP. All four stages are readable in initial HTML and the selected state remains available with reduced motion. | The timeline explains the journey without a medical device diagram. |
| `/pusat-unggulan` | Use navigation and card focus/hover feedback. Keep the roster in the initial HTML. | Service cards and photos are adequate for comparing units. |
| `/pusat-unggulan/[slug]` | Keep the unit switcher and care links stable. Use short opacity feedback on the single educational figure toggle. | Use the sensor figure only on `anak-perinatologi`. Defer ultrasound on `obgyn-fetomaternal` pending a clearly scoped editorial explanation and validated probe/equipment reference. Other units use existing photography. |
| `/rumah-sakit` | Keep search and filter feedback local and preserve the photo-led list. | An interactive scene adds friction to directory browsing. |
| `/rumah-sakit/[slug]` | Keep room photos, captions and information available without WebGL. | `paviliun-persalinan-dan-rawat-inap-melinda` and its VIP Tulip photography were the strongest candidate for illustrating room layout. The stills lack calibrated views, dimensions and a validated model; retain the gallery. Request an approved model or measured plan and reference views, plus room/privacy approval, before prototyping. |
| `/cari-dokter` | Add 160 ms transform/opacity feedback on a changed roster and announce the filtered count. | Leave clinical discovery focused on names, specialty, schedules and contact. |
| `/jadwal-dokter` | Use the same filtered-roster feedback and native controls. | Keep dates and statuses in text. |
| `/dokter/[slug]` | Use CTA and shared dialog feedback. | The clinician photo and booking information answer the page's purpose. |
| `/mcu` | Use filter/result feedback and a labeled empty state with one reset action. | Keep package comparison text and imagery. |
| `/mcu/paket/[slug]` | Use the shared booking dialog and CTA feedback. | Existing package information is sufficient; a device figure needs a separate editorial use case. |
| `/berita` | Keep listing stable. Use link and card feedback. | Use verified news photos. |
| `/berita/[slug]` | Keep body available on first paint. Use link focus and hover. | Preserve journalism and attribution. |
| `/jurnal-kesehatan` | Preserve link/card feedback and stable layout. | Use the existing cover images. |
| `/jurnal-kesehatan/[slug]` | Show reading progress for articles with three or more sections. Use one transform-based progress display in the article; listeners and animation frames are cleaned up. | Current articles do not establish a better device teaching candidate than Perinatology. |
| `/tentang-kami` | Preserve timeline feedback and original attribution; avoid animating the official message itself. | Existing photos and official wording carry the page. |
| `/cerita-pasien` | Preserve card and link feedback; keep narrative text stable. | Preserve the existing approved story material. |
| `/faqs` | Preserve the existing expandable panels with keyboard access. | Text answers the questions directly. |
| `/hubungi-kami` | Add copy feedback with polite status. Maintain direct tel, WhatsApp and maps links. | Street address and maps are sufficient. |
| `/bpjs` | Keep action and link feedback; instructions remain immediately readable. | Keep patient steps in text. |
| `/rujukan-cepat` | Keep the stepper and native validation; use accessible form focus styling. | Keep the referral flow and contact actions unchanged. |
| `/daftar-online` | Keep entry actions simple and use the shared dialog. | Navigation and patient-access information are sufficient. |
| 404 | Use link focus/hover only. | Return users to useful routes. |

## Figure and room assets

- The selected Anatomy figure follows the `examples/test-rig` split between server-rendered art and a small live control. The custom SVG uses a bounded viewBox, depth-ordered surfaces, and labeled emitter, tissue and detector. The keyboard/touch test checks bounds and toggle state with reduced motion and WebGL disabled. There is no saturation value, patient input, diagnostic advice or facility-specific device claim. The wavelengths and optical mechanism are described by the [NIH/NHLBI pulse oximeter article](https://www.nhlbi.nih.gov/news/2023/updating-pulse-oximeters) and [FDA device guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/pulse-oximeters-premarket-notification-submissions-510ks-guidance-industry-and-food-drug).
- Comparing candidates, sensor transmission has a narrow explainable mechanism and a small render footprint. An ultrasound acquisition explainer has higher editorial and geometry verification needs. A clinical journey has a strong timeline use case and no single device mechanism.
- Room evidence consists of `public/media/rooms/vip-tulip*.webp`, other room stills, and `public/media/facilities/hospital-galeri-*.webp`. There was no model, measured plan, approved 360-degree capture or verified camera pose in the baseline assets. No Three.js scene was created. The no-WebGL smoke profile uses the existing photo gallery.

## Motion tokens and cleanup

`globals.css` defines 160 ms and 220 ms motion durations, an 8 px travel limit for surface entry feedback, a CSS ease-out curve, and a GSAP ease. The easeUI Playground's Easing and Press demonstrations were used to choose short opacity/transform feedback. NEST uses `useGSAP` with a scope, `contextSafe` click activation and cleanup on unmount or reduced-motion preference change. Article progress disconnects its observer and detaches scroll/resize listeners. No UI action depends on an animation completing.

## Page transition

Route changes fade the old page out (`--motion-page-exit`, 240 ms) and then fade the new page in (`--motion-page-enter`, 320 ms, starting after the exit), after the opacity-only fade on anthropic.com. `src/app/template.tsx` wraps each page in React's `<ViewTransition>`; a template remounts on every route change, while a wrapper in the layout would never get enter or exit. The root snapshot does not animate, so the header and footer stay still. Not animated: `?tab=` and `?rubrik=` changes (same route), hash links, and browser back/forward (React restores those synchronously). Browsers without the View Transitions API and visitors with reduced motion get an instant swap.
