# EasyUI Component Mapping — RSIA Melinda DHAI Kediri

> **Icon Pack Note**: Verified directly against `https://easyui.site/components` and `https://easyui.site/llms.txt` (`Surajmaurya1/easyui`). EasyUI is a React + Tailwind UI component registry (141 components), not a standalone icon pack; its sole icon primitive is `morphing-icon`. All generic decorative icon boxes across RSIA Melinda (including the `Pusat Unggulan` mega-menu, homepage shortcut tiles, and section cards) have been removed in favor of Swiss typographic numbering (`01`–`08`) and minimalist geometric controls powered by `MorphingIcon`.

## Adapted Components (`src/components/easyui/`)

1. `MorphingIcon` (`easyui.site/components/morphing-icon`) — geometric state cross-morph (`menu↔close`, `plus↔minus`, `search↔close`, `play↔pause`).
2. `AnimatedTabs` (`easyui.site/components/animated-tabs`) — gliding shared-indicator tab navigation (`underline`, `pill`, `swiss`).
3. `SmoothAccordion` (`easyui.site/components/smooth-accordion`) — fluid grid-row expandable accordion with `MorphingIcon` toggle.
4. `SpotlightCard` (`easyui.site/components/spotlight-card`) — quiet-luxury cursor-tracked subtle teal sheen.
5. `MagneticButton` (`easyui.site/components/magnetic-button`) — restrained micro-magnetic pull (max 3px) on primary CTAs.
6. `AnimatedNumber` (`easyui.site/components/animated-number`) — IntersectionObserver smooth rolling KPI counter.
7. `Breadcrumb` (`easyui.site/components/breadcrumb`) — minimalist slash-separated editorial breadcrumb.
8. `ExpandableSearch` (`easyui.site/components/expandable-search`) — expanding focus-ring search input with clear toggle.
9. `InteractiveTimeline` (`easyui.site/components/interactive-timeline`) — orthogonal Swiss-ruled interactive timeline (`vertical` and `swiss-grid`).
10. `Stepper` (`easyui.site/components/stepper`) — Swiss-ruled numbered step rail (`01`–`03`).
11. `ScrollProgressNav` (`easyui.site/components/scroll-progress-nav`) — 120fps GPU-composited scroll progress hairline.
12. `CommandMenu` (`easyui.site/components/command-menu`) — keyboard-first `Ctrl+K` / `⌘K` clinical finder modal.

## Page Mapping

- **Global Headbar** (`TopBarAndHeader.tsx`): `MorphingIcon`, `ScrollProgressNav`, `CommandMenu` (zero `CoeIcon` generic boxes in `Pusat Unggulan`).
- **Global Footer** (`SiteFooter.tsx`): `Stepper`, `MagneticButton`.
- **Homepage** (`/`): `AnimatedTabs`, `MagneticButton`, `SpotlightCard`, `AnimatedNumber`, `MorphingIcon` + Swiss grid-line `#siloamCoes`.
- **Centers of Excellence** (`/pusat-unggulan`, `/pusat-unggulan/[slug]`, `/nest`): Swiss Style orthogonal grid lines (`01 Persalinan & ERACS` through `06 Anestesi & KIC`, plus `07–08`) + `Breadcrumb`, `InteractiveTimeline`, `MagneticButton`, `SpotlightCard`.
- **Doctors** (`/cari-dokter`, `/dokter/[slug]`): `AnimatedTabs`, `ExpandableSearch`, `Breadcrumb`, `MagneticButton`.
- **MCU & Packages** (`/mcu`, `/mcu/paket/[slug]`): `AnimatedTabs`, `ExpandableSearch`, `SpotlightCard`, `MagneticButton`, `Breadcrumb`.
- **Facilities & Rooms** (`/rumah-sakit`, `/rumah-sakit/[slug]`): `AnimatedTabs`, `ExpandableSearch`, `SpotlightCard`, `Breadcrumb`.
- **About Us** (`/tentang-kami`): `AnimatedNumber`, `InteractiveTimeline`, `Breadcrumb`.
- **FAQs & Contact** (`/faqs`, `/hubungi-kami`): `SmoothAccordion`, `SpotlightCard`, `Breadcrumb`.
- **Fast Referral, BPJS, News, Articles, Patient Stories, Hay Melinda**: `Stepper`, `SpotlightCard`, `MagneticButton`, `Breadcrumb`, `ScrollProgressNav`.
