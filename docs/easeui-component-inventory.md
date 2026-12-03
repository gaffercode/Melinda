# easeUI component inventory

> **Historical Snapshot (Superseded)**: This document records an earlier audit. For the current design system, see [Architecture](./architecture.md#design-system--typography-ssot).

Inventory snapshot 2026-11-30. The [official registry](https://easeui.dev/r) returned 54 entries, and all 54 detail endpoints supplied file contents and dependency lists. Complete raw detail responses are cached under test-results/audit-vendor. The [upstream MIT license](https://github.com/rjcuff/easeui/blob/main/LICENSE) is included with adapted source at [LICENSE.md](../src/components/easeui/LICENSE.md).

The Playground supplies Easing, Spring, Press, Popover, Modal and Stagger profiles. The portal uses short ease-out feedback for disclosure and status, with static initial content and a reduced-motion profile. New components use existing React, CSS and lucide-react. Upstream dependencies below describe the registry source. No registry installer was run.

Retained denotes reuse of an existing local implementation. Skipped rows were evaluated for the stated reasons. Integrated rows have matching passed scenarios in [the browser smoke results](../test-results/ui-audit/after/interactions.json).

| Component | Official source | License | Upstream dependencies | Local file or pattern | URL use | Status | Evidence or decision |
|---|---|---|---|---|---|---|---|---|
| Accordion | [detail](https://easeui.dev/r/accordion) | MIT | clsx, lucide-react, react, tailwind-merge | [SmoothAccordion.tsx](../src/components/easyui/SmoothAccordion.tsx) | /faqs, /hubungi-kami | retained | Shared keyboard-capable accordion already serves both routes |
| Alert | [detail](https://easeui.dev/r/alert) | MIT | clsx, lucide-react, react, tailwind-merge | [ Alert.tsx ](../src/components/easeui/Alert.tsx) | /mcu?q=zz-audit-empty | integrated | Empty package result and reset action. Browser smoke: MCU empty alert and reset |
| Avatar | [detail](https://easeui.dev/r/avatar) | MIT | clsx, react, tailwind-merge | [ MelindaLocationAndReviews.tsx ](../src/components/home/MelindaLocationAndReviews.tsx) | / | retained | Existing initials preserve reviewer privacy and layout |
| Badge | [detail](https://easeui.dev/r/badge) | MIT | clsx, react, tailwind-merge | [ DoctorCard.tsx ](../src/components/hospital/DoctorCard.tsx) | /cari-dokter | retained | Existing schedule verification labels already carry the necessary status |
| Button | [detail](https://easeui.dev/r/button) | MIT | clsx, lucide-react, motion, react, tailwind-merge | [ MagneticButton.tsx ](../src/components/easyui/MagneticButton.tsx) | /bpjs, /nest | retained | Shared CTA already preserves native button and anchor semantics |
| Card | [detail](https://easeui.dev/r/card) | MIT | clsx, motion, react, tailwind-merge | [ SpotlightCard.tsx ](../src/components/easyui/SpotlightCard.tsx) | /hubungi-kami, /mcu | retained | Use existing cards and local visual primitives |
| Checkbox | [detail](https://easeui.dev/r/checkbox) | MIT | clsx, lucide-react, react, tailwind-merge | — | — | skipped | No audited flow needs a new independent boolean field |
| Command Palette | [detail](https://easeui.dev/r/command-palette) | MIT | clsx, lucide-react, motion, react, tailwind-merge | [ CommandMenu.tsx ](../src/components/easyui/CommandMenu.tsx) | Shared header | retained | Existing search destinations and shortcut |
| Copy Button | [detail](https://easeui.dev/r/copy-button) | MIT | clsx, lucide-react, react, tailwind-merge | [ CopyButton.tsx ](../src/components/easeui/CopyButton.tsx) | /hubungi-kami | integrated | Copies the hospital address with localized success/failure feedback. Browser smoke: BPJS, referral, contact and IGD links; clipboard asserted |
| Diff View | [detail](https://easeui.dev/r/diff-view) | MIT | clsx, lucide-react, tailwind-merge | — | — | skipped | No side-by-side text diff task |
| Drawer | [detail](https://easeui.dev/r/drawer) | MIT | clsx, lucide-react, motion, react, tailwind-merge | [ TopBarAndHeader.tsx ](../src/components/layout/TopBarAndHeader.tsx) | Shared mobile header | retained | Existing navigation panel now has disclosure state and inert when closed |
| Dropdown Menu | [detail](https://easeui.dev/r/dropdown-menu) | MIT | clsx, lucide-react, motion, react, tailwind-merge | [ TopBarAndHeader.tsx ](../src/components/layout/TopBarAndHeader.tsx) | Shared header | retained | Existing language and mega-menu actions |
| Dynamic Island | [detail](https://easeui.dev/r/dynamic-island) | MIT | clsx, lucide-react, motion, react, tailwind-merge | — | — | skipped | Floating Admission already gives the needed route to help |
| Expandable Tabs | [detail](https://easeui.dev/r/expandable-tabs) | MIT | clsx, lucide-react, motion, react, tailwind-merge | [ AnimatedTabs.tsx ](../src/components/easyui/AnimatedTabs.tsx) | /, /mcu | retained | Existing controls already express the needed layout |
| File Upload | [detail](https://easeui.dev/r/file-upload) | MIT | clsx, lucide-react, motion, react, tailwind-merge | — | — | skipped | No upload workflow in audited public UI |
| Gradient Text | [detail](https://easeui.dev/r/gradient-text) | MIT | clsx, react, tailwind-merge | — | — | skipped | Insufficient patient utility for potential contrast cost |
| Hold to Confirm | [detail](https://easeui.dev/r/hold-to-confirm) | MIT | clsx, lucide-react, react, tailwind-merge | — | — | skipped | Patient entry links require immediate activation |
| Input | [detail](https://easeui.dev/r/input) | MIT | clsx, react, tailwind-merge | [ ExpandableSearch.tsx ](../src/components/easyui/ExpandableSearch.tsx) | /cari-dokter, /mcu | retained | Native labeled fields already support validated form actions |
| Insight Card | [detail](https://easeui.dev/r/insight-card) | MIT | clsx, lucide-react, react, tailwind-merge | — | — | skipped | No separate analytics insight interface |
| Modal | [detail](https://easeui.dev/r/modal) | MIT | clsx, lucide-react, motion, react, tailwind-merge | [ PortalDialog.tsx ](../src/components/layout/PortalDialog.tsx) | Shared booking, login and Admission | retained | Use native modality and a shared keyboard focus cycle |
| Morphing Search | [detail](https://easeui.dev/r/morphing-search) | MIT | clsx, lucide-react, motion, react, tailwind-merge | [ ExpandableSearch.tsx ](../src/components/easyui/ExpandableSearch.tsx) | /cari-dokter, /mcu | retained | Keep existing search and reset semantics without Motion runtime |
| Notification Stack | [detail](https://easeui.dev/r/notification-stack) | MIT | clsx, motion, react, tailwind-merge | — | — | skipped | No multi-notification workflow |
| Number Ticker | [detail](https://easeui.dev/r/number-ticker) | MIT | clsx, motion, react, tailwind-merge | [ AnimatedNumber.tsx ](../src/components/easyui/AnimatedNumber.tsx) | `/` via `MelindaLocationAndReviews.tsx` | retained | Existing value remains available with reduced motion |
| OTP Input | [detail](https://easeui.dev/r/otp-input) | MIT | clsx, lucide-react, motion, react, tailwind-merge | — | — | skipped | Current login handoff uses WhatsApp, without OTP entry |
| Popover | [detail](https://easeui.dev/r/popover) | MIT | clsx, lucide-react, motion, react, tailwind-merge | [ TopBarAndHeader.tsx ](../src/components/layout/TopBarAndHeader.tsx) | Shared header | retained | Existing navigation disclosure patterns cover the relevant interaction |
| Progress | [detail](https://easeui.dev/r/progress) | MIT | clsx, react, tailwind-merge | [ Progress.tsx ](../src/components/easeui/Progress.tsx), [ ArticleProgress.tsx ](../src/components/easeui/ArticleProgress.tsx) | /jurnal-kesehatan/[slug] | integrated | One labeled read-progress indicator for articles with three or more sections. Browser smoke: article progress follows reading and survives repeat navigation |
| Pull to Refresh | [detail](https://easeui.dev/r/pull-to-refresh) | MIT | clsx, lucide-react, react, tailwind-merge | — | — | skipped | Native browser refresh is sufficient |
| Range Slider | [detail](https://easeui.dev/r/range-slider) | MIT | clsx, react, tailwind-merge | — | — | skipped | No continuous range control is required by the current filters |
| Rating | [detail](https://easeui.dev/r/rating) | MIT | clsx, lucide-react, react, tailwind-merge | [ MelindaLocationAndReviews.tsx ](../src/components/home/MelindaLocationAndReviews.tsx) | / | retained | Reviews use a read-only score rather than a rating form |
| Select | [detail](https://easeui.dev/r/select) | MIT | clsx, lucide-react, motion, react, tailwind-merge | [ FloatingAndModals.tsx ](../src/components/layout/FloatingAndModals.tsx), [ FastReferralClient.tsx ](../src/components/hospital/FastReferralClient.tsx) | Booking dialog, /rujukan-cepat | retained | Native selects preserve mobile and assistive input behavior |
| Selection Actions | [detail](https://easeui.dev/r/selection-actions) | MIT | clsx, lucide-react, motion, react, tailwind-merge | — | — | skipped | No bulk actions in the portal |
| Skeleton | [detail](https://easeui.dev/r/skeleton) | MIT | clsx, lucide-react, motion, react, tailwind-merge | — | — | skipped | Routes present server-rendered content and reviews already have real curated values |
| Stepper | [detail](https://easeui.dev/r/stepper) | MIT | clsx, lucide-react, motion, react, tailwind-merge | [ Stepper.tsx ](../src/components/easyui/Stepper.tsx) | /rujukan-cepat, shared footer | retained | Existing referral steps retain stable numbering and CTA |
| Switch | [detail](https://easeui.dev/r/switch) | MIT | clsx, react, tailwind-merge | — | — | skipped | No persistent public settings toggle |
| Table | [detail](https://easeui.dev/r/table) | MIT | clsx, lucide-react, react, tailwind-merge | — | — | skipped | Existing roster groups improve narrow-screen schedule scanning; a table would require a tested small-screen pattern |
| Tabs | [detail](https://easeui.dev/r/tabs) | MIT | clsx, motion, react, tailwind-merge | [ AnimatedTabs.tsx ](../src/components/easyui/AnimatedTabs.tsx) | /, /cari-dokter, /mcu, /rumah-sakit | retained | Existing treatment of filters and keyboard state |
| Tag Input | [detail](https://easeui.dev/r/tag-input) | MIT | clsx, lucide-react, motion, react, tailwind-merge | — | — | skipped | Current filters are predefined and single-purpose |
| Text Animation | [detail](https://easeui.dev/r/text-animation) | MIT | clsx, motion, react, tailwind-merge | — | — | skipped | Key information should render without a text reveal |
| Textarea | [detail](https://easeui.dev/r/textarea) | MIT | clsx, react, tailwind-merge | [ FastReferralClient.tsx ](../src/components/hospital/FastReferralClient.tsx) | /rujukan-cepat | retained | Native required/prompted referral fields |
| Theme Toggle | [detail](https://easeui.dev/r/theme-toggle) | MIT | clsx, lucide-react, motion, next-themes, react, tailwind-merge | — | — | skipped | The approved active interface is light only |
| Toast | [detail](https://easeui.dev/r/toast) | MIT | clsx, lucide-react, motion, react, tailwind-merge | — | — | skipped | In-context status announcements provide action feedback without an overlay |
| Tooltip | [detail](https://easeui.dev/r/tooltip) | MIT | clsx, lucide-react, react, tailwind-merge | — | — | skipped | Use visible labels for patient actions and named icon controls |
| Agent Loading States | [detail](https://easeui.dev/r/agent-loading-states) | MIT | clsx, motion, react, tailwind-merge | — | — | skipped | Public site does not show agent execution |
| Code Block | [detail](https://easeui.dev/r/code-block) | MIT | clsx, lucide-react, react, tailwind-merge | — | — | skipped | No source-code presentation workflow |
| Flowchart | [detail](https://easeui.dev/r/flowchart) | MIT | clsx, lucide-react, motion, react, tailwind-merge | — | — | skipped | Native stepper and timeline are sufficient for current patient flows |
| Message Bubble | [detail](https://easeui.dev/r/message-bubble) | MIT | clsx, motion, react, tailwind-merge | — | — | skipped | Contact opens the existing external WhatsApp channel |
| Pixel Loader | [detail](https://easeui.dev/r/pixel-loader) | MIT | clsx, motion, react, tailwind-merge | — | — | skipped | No assistant loading surface |
| Prompt Input | [detail](https://easeui.dev/r/prompt-input) | MIT | clsx, lucide-react, motion, react, tailwind-merge | — | — | skipped | No agent prompt surface |
| Reasoning Disclosure | [detail](https://easeui.dev/r/reasoning-disclosure) | MIT | clsx, lucide-react, motion, react, tailwind-merge | — | — | skipped | No reasoning surface in the public portal |
| Streaming Response | [detail](https://easeui.dev/r/streaming-response) | MIT | clsx, lucide-react, motion, react, tailwind-merge | — | — | skipped | No streamed model response |
| Streaming Text | [detail](https://easeui.dev/r/streaming-text) | MIT | clsx, motion, react, tailwind-merge | — | — | skipped | No generative output |
| Todo List | [detail](https://easeui.dev/r/todo-list) | MIT | clsx, lucide-react, motion, react, tailwind-merge | — | — | skipped | No task administration flow |
| Tool Approval | [detail](https://easeui.dev/r/tool-approval) | MIT | clsx, lucide-react, motion, react, tailwind-merge | — | — | skipped | No tool execution or approval surface |
| Tool Chip | [detail](https://easeui.dev/r/tool-chip) | MIT | clsx, lucide-react, react, tailwind-merge | — | — | skipped | No agent activity in the public portal |

## Existing components from easyui.site

These baseline adaptations are documented in the [existing mapping](./easyui-component-mapping.md). Existing attribution is preserved. The license listed above applies to easeui.dev; upstream license for this legacy subset was outside the copy operation.

| Component | Origin | Legacy license | Local dependencies | Local file | URL use | Status |
|---|---|---|---|---|---|
| MorphingIcon | [easyui.site](https://easyui.site/components/morphing-icon) | Unverified legacy provenance | React and local components/CSS | [MorphingIcon](../src/components/easyui/MorphingIcon.tsx) | Shared header, homepage, reviews, dialogs | retained |
| AnimatedTabs | [easyui.site](https://easyui.site/components/animated-tabs) | Unverified legacy provenance | React and local components/CSS | [AnimatedTabs](../src/components/easyui/AnimatedTabs.tsx) | /, /cari-dokter, /mcu, /rumah-sakit | retained |
| SmoothAccordion | [easyui.site](https://easyui.site/components/smooth-accordion) | Unverified legacy provenance | React and local components/CSS | [SmoothAccordion](../src/components/easyui/SmoothAccordion.tsx) | /faqs, /hubungi-kami | retained |
| SpotlightCard | [easyui.site](https://easyui.site/components/spotlight-card) | Unverified legacy provenance | React and local components/CSS | [SpotlightCard](../src/components/easyui/SpotlightCard.tsx) | /, /hubungi-kami, /mcu and listing templates | retained |
| MagneticButton | [easyui.site](https://easyui.site/components/magnetic-button) | Unverified legacy provenance | React and local components/CSS | [MagneticButton](../src/components/easyui/MagneticButton.tsx) | /bpjs, /nest, shared footer and CTA variants | retained |
| AnimatedNumber | [easyui.site](https://easyui.site/components/animated-number) | Unverified legacy provenance | React and local components/CSS | [AnimatedNumber](../src/components/easyui/AnimatedNumber.tsx) | `/` via `MelindaLocationAndReviews.tsx` | retained |
| Breadcrumb | [easyui.site](https://easyui.site/components/breadcrumb) | Unverified legacy provenance | React and local components/CSS | [Breadcrumb](../src/components/easyui/Breadcrumb.tsx) | `/tentang-kami` and other editorial and service templates | retained |
| ExpandableSearch | [easyui.site](https://easyui.site/components/expandable-search) | Unverified legacy provenance | React and local components/CSS | [ExpandableSearch](../src/components/easyui/ExpandableSearch.tsx) | /cari-dokter, /mcu, /rumah-sakit | retained |
| InteractiveTimeline | [easyui.site](https://easyui.site/components/interactive-timeline) | Unverified legacy provenance | React and local components/CSS | [InteractiveTimeline](../src/components/easyui/InteractiveTimeline.tsx) | `/nest` (`src/app/nest/page.tsx`) | retained |
| Stepper | [easyui.site](https://easyui.site/components/stepper) | Unverified legacy provenance | React and local components/CSS | [Stepper](../src/components/easyui/Stepper.tsx) | /rujukan-cepat and shared footer | retained |
| ScrollProgressNav | [easyui.site](https://easyui.site/components/scroll-progress-nav) | Unverified legacy provenance | React and local components/CSS | [ScrollProgressNav](../src/components/easyui/ScrollProgressNav.tsx) | Shared header outside article detail routes | retained |
| CommandMenu | [easyui.site](https://easyui.site/components/command-menu) | Unverified legacy provenance | React and local components/CSS | [CommandMenu](../src/components/easyui/CommandMenu.tsx) | Shared header desktop or Ctrl+K | retained |
