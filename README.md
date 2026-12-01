<table width="100%">
<tr>
<td width="34%" align="center" valign="middle">
<a href="https://melinda.co.id"><img src="https://melinda.co.id/media/brand/logo-melinda.webp" alt="Official RSIA Melinda DHAI Kediri logo" width="170" /></a>
<br /><br />
<sub><b><code>RSIA MELINDA DHAI KEDIRI</code></b></sub><br />
<sub>Maternal &amp; Child Healthcare · Public Hospital Portal</sub>
<br /><br />
<img src="https://img.shields.io/badge/DOMAIN-HEALTHCARE-5B8CFF?style=flat-square" alt="Healthcare domain" />
<img src="https://img.shields.io/badge/IMPLEMENTATION-REPOSITORY-14B8A6?style=flat-square" alt="Repository implementation" />
<img src="https://img.shields.io/badge/DEPLOYMENT-UNVERIFIED-F59E0B?style=flat-square" alt="Deployment unverified" />
</td>
<td width="66%" valign="top">
<br />
<p><img src="https://i.ibb.co.com/tpK6QhWw/melinda.jpg" alt="Waiting area at RSIA Melinda DHAI Kediri" width="100%" /></p>
<p><sub>The public website for RSIA Melinda DHAI Kediri, a maternal and child hospital in Kediri, East Java.</sub></p>
<p><sub>Architected and built by <b>dr. Ferdi Iskandar (the Gaffer)</b> · <a href="https://sentrahai.com/"><b>Sentra Artificial Intelligence</b></a></sub></p>
<p>
  <a href="https://github.com/gaffercode/Melinda" title="GitHub repository"><img src="https://cdn.simpleicons.org/github/8B949E" width="22" height="22" alt="GitHub" /></a>&nbsp;&nbsp;
  <a href="https://melinda.co.id" title="RSIA Melinda website"><img src="https://cdn.simpleicons.org/googlechrome/8B949E" width="22" height="22" alt="RSIA Melinda website" /></a>&nbsp;&nbsp;
  <a href="https://www.instagram.com/rsia.melinda/" title="Instagram"><img src="https://cdn.simpleicons.org/instagram/8B949E" width="22" height="22" alt="Instagram" /></a>&nbsp;&nbsp;
  <a href="https://www.tiktok.com/@rsia.melinda.kediri" title="TikTok"><img src="https://cdn.simpleicons.org/tiktok/8B949E" width="22" height="22" alt="TikTok" /></a>
</p>
</td>
</tr>
</table>

## 01 / ORIGIN SIGNAL

RSIA Melinda DHAI Kediri is a maternal and child hospital at Jl. Balowerti II No. 59, Kota Kediri, East Java. According to the data in this repository, it was established on 6 June 2001 and its legal entity is PT. Adianda Melinda Putri Iskandar.

This repository holds the hospital's public portal. It brings institutional information, clinician profiles, services, facilities, educational resources, and contact and referral routes together on one responsive website.

The application is the <code>healthcare/melindasite</code> capsule. It handles public information and navigation, and it does not operate the hospital's clinical or administrative core systems.

### The problem this product addresses

Information about the hospital is spread across service descriptions, clinician schedules, facility information, educational material, contact channels, and referral instructions. The portal gathers these on one site that visitors can navigate. Clinical decisions and patient care stay with the people responsible for them.

### Intended users

- Patients and families looking for hospital, service, facility, and clinician information.
- Pregnant women, parents, and caregivers who want maternal and child health education.
- Midwives, doctors, clinics, and puskesmas preparing a referral or contacting the receiving hospital.
- Members of the public looking for admission, emergency, BPJS, and contact information.

### Product scope

- Institutional profile, history, leadership, location, and contact information.
- Clinician directory, clinician profiles, and practice-schedule information.
- Centers of Excellence, hospital facilities, inpatient-room information, and care packages.
- Maternal-child educational articles and public hospital news.
- BPJS and insurance information.
- Fast referral pre-notification and WhatsApp-based admission/contact handoffs.
- Optional Google Places review retrieval and optional MelindaOS public-news feed integration.

### Explicit non-scope

- Electronic medical records (EMR), clinical documentation, or patient-record storage.
- A hospital information system (SIMRS), billing engine, or financial transaction platform.
- A real-time appointment inventory or confirmed appointment-booking engine.
- Automated diagnosis, treatment recommendation, clinical triage, or autonomous medical decision-making.
- A replacement for direct emergency communication with the hospital.
- The MelindaOS staff workspace itself. The staff portal is a separate service at <code>https://melindaos.app</code>.

### Repository-backed content inventory

> [!NOTE]
> The figures below come from the content and institutional data checked into this repository. None of them is a live reading of occupancy, staffing, appointments, or service availability.

| <sub>Repository evidence</sub> | <sub>Content represented</sub> |
|---|---|
| <sub>Institution profile</sub> | <sub>Founded 6 June 2001; 42 inpatient beds; 20 neonatal boxes; 2 NICU beds.</sub> |
| <sub>Clinician directory</sub> | <sub>11 clinician records with explicit KB, SK, or provisional WhatsApp-confirmation states.</sub> |
| <sub>Clinical units</sub> | <sub>8 Centers of Excellence and clinical units.</sub> |
| <sub>Care catalogue</sub> | <sub>13 medical-check-up packages and flagship programmes.</sub> |
| <sub>Inpatient information</sub> | <sub>8 room classes, from VIP to Kelas 3 KRIS, with neonatal and NICU information.</sub> |
| <sub>Education</sub> | <sub>6 maternal-child educational articles documented as doctor-reviewed.</sub> |
| <sub>Public news</sub> | <sub>4 local news records in the repository data module.</sub> |
| <sub>Insurance information</sub> | <sub>12 AdMedika partner entries in the institutional content dataset.</sub> |
| <sub>Media</sub> | <sub>130 local hospital media assets recorded in capsule context.</sub> |

<p align="center">
  <img src="https://img.shields.io/badge/SIGNAL-PATIENT%20ACCESS-F43F5E?style=flat-square" alt="Patient access" />
  <img src="https://img.shields.io/badge/SIGNAL-CLINICIAN%20DISCOVERY-F59E0B?style=flat-square" alt="Clinician discovery" />
  <img src="https://img.shields.io/badge/SIGNAL-REFERRAL%20NAVIGATION-8B5CF6?style=flat-square" alt="Referral navigation" />
</p>

<table width="100%">
<tr>
<td width="33%" valign="top">

<sub>$\color{#316FFF}{\textsf{LAYER I · PUBLIC EXPERIENCE}}$</sub><br />
<sub>Responsive Next.js pages for institutional information, clinician discovery, services, facilities, news, and referral navigation.</sub>

</td>
<td width="33%" valign="top">

<sub>$\color{#8959F6}{\textsf{LAYER II · CONTENT &amp; DOMAIN DATA}}$</sub><br />
<sub>Typed TypeScript datasets for hospital information, clinicians, clinical units, care packages, articles, news, and curated reviews.</sub>

</td>
<td width="33%" valign="top">

<sub>$\color{#0F887B}{\textsf{LAYER III · EXTERNAL HANDOFFS}}$</sub><br />
<sub>Optional server-side Google Places and MelindaOS news integrations, plus outbound WhatsApp contact and referral handoffs.</sub>

</td>
</tr>
</table>

**Product objective:** Give patients, families, and referring professionals one public point of access to the hospital. Clinical care, emergency response, and institutional operations stay in human hands.

## 02 / DOCTRINE

> [!IMPORTANT]
> The portal presents and organizes information and routes messages to the hospital. It does not diagnose, prescribe, or triage on its own, and it does not replace a clinician or hospital operator.

<table width="100%">
<tr>
<td width="50%" valign="top">

<sub>$\color{#316FFF}{\textsf{PUBLIC INFORMATION FIRST}}$</sub><br />
<sub>Show hospital information and navigation in a clear public interface. Anyone can use the fast-referral page without creating a website account.</sub>

</td>
<td width="50%" valign="top">

<sub>$\color{#8959F6}{\textsf{REPOSITORY-OWNED CONTENT}}$</sub><br />
<sub>Institutional and clinical catalogue content lives in typed local data modules. Optional external sources do not replace this local baseline.</sub>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<sub>$\color{#0F887B}{\textsf{HUMAN CLINICAL AUTHORITY}}$</sub><br />
<sub>Educational content is for information and does not diagnose. Clinical assessment, emergency decisions, and patient care remain with qualified human professionals.</sub>

</td>
<td width="50%" valign="top">

<sub>$\color{#A96C07}{\textsf{HONEST BOOKING BOUNDARY}}$</sub><br />
<sub>Contact and referral forms prepare WhatsApp messages. They do not create a confirmed appointment, reserve a bed, or prove that a receiving team has accepted a referral.</sub>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<sub>$\color{#E13B17}{\textsf{ONE PROBLEM, THEN DEPTH}}$</sub><br />
<sub>Keep the public portal to three jobs: helping people find the hospital, understand its services, and get in touch. It should not grow into an unbounded hospital operating system.</sub>

</td>
<td width="50%" valign="top">

<sub>$\color{#E7187E}{\textsf{INTEGRATION STATUS}}$</sub><br />
<sub>Local data, optional integrations, fallback behavior, and verification status are each documented on their own. An integration that is configured in code may still not be live.</sub>

</td>
</tr>
</table>

## 03 / PRODUCT TOPOLOGY

<p align="center">
  <img src="https://img.shields.io/badge/PUBLIC%20PORTAL-5B8CFF?style=flat-square" alt="Public portal" />
  <img src="https://img.shields.io/badge/CLINICAL%20CONTENT-8B5CF6?style=flat-square" alt="Clinical content" />
  <img src="https://img.shields.io/badge/INTEGRATION-22D3EE?style=flat-square" alt="Integration" />
  <img src="https://img.shields.io/badge/VERIFICATION-14B8A6?style=flat-square" alt="Verification" />
  <img src="https://img.shields.io/badge/HUMAN%20AUTHORITY-F59E0B?style=flat-square" alt="Human authority" />
</p>

<details open>
<summary><b><code>PRODUCT TOPOLOGY // PUBLIC EXPERIENCE &amp; HUMAN BOUNDARY</code></b></summary>

~~~mermaid
%%{init: {"flowchart": {"htmlLabels": false, "padding": 20}, "themeVariables": {"fontFamily": "monospace", "fontSize": "11px"}}}%%
flowchart TB
  VISITOR["PATIENT / FAMILY / REFERRER"]
  PORTAL["RSIA MELINDA PUBLIC PORTAL"]
  ROUTES["NEXT.JS APP ROUTER"]
  CONTENT["LOCAL TYPED CONTENT"]
  OPTIONAL["OPTIONAL EXTERNAL INTEGRATIONS"]
  HANDOFF["WHATSAPP CONTACT / REFERRAL"]
  TEAM["HOSPITAL STAFF / CLINICIAN"]
  SAFETY["NON-DIAGNOSTIC INFORMATION BOUNDARY"]
  STAFFPORTAL["SEPARATE MELINDAOS STAFF PORTAL"]

  VISITOR --> PORTAL
  PORTAL --> ROUTES
  ROUTES --> CONTENT
  ROUTES --> OPTIONAL
  ROUTES --> SAFETY
  SAFETY --> HANDOFF
  HANDOFF --> TEAM
  TEAM --> VISITOR
  PORTAL -. separate service link .-> STAFFPORTAL

  classDef authority fill:#0D1117,stroke:#F59E0B,color:#ffffff,stroke-width:2px;
  classDef agent fill:#0D1117,stroke:#8B5CF6,color:#ffffff,stroke-width:2px;
  classDef control fill:#0D1117,stroke:#14B8A6,color:#ffffff,stroke-width:2px;
  classDef core fill:#0D1117,stroke:#5B8CFF,color:#ffffff,stroke-width:2px;
  classDef surface fill:#0D1117,stroke:#22D3EE,color:#ffffff,stroke-width:1.5px;
  classDef shared fill:#0D1117,stroke:#64748B,color:#ffffff,stroke-width:1.5px;
  classDef danger fill:#0D1117,stroke:#EF4444,color:#ffffff,stroke-width:2px;
  classDef data fill:#0D1117,stroke:#0EA5E9,color:#ffffff,stroke-width:1.5px;

  class VISITOR,TEAM authority;
  class PORTAL,HANDOFF surface;
  class ROUTES core;
  class CONTENT data;
  class OPTIONAL agent;
  class SAFETY control;
  class STAFFPORTAL shared;
~~~

</details>

### Component map

<table width="100%">
<tr>
<td width="50%" valign="top">

<sub>$\color{#316FFF}{\textsf{01 · PUBLIC PAGE ROUTER}}$</sub><br />
<sub><b>Next.js App Router</b></sub><br />
<sub>Owns the public pages, dynamic detail pages, metadata, sitemap, robots output, and legacy redirects.</sub><br />
<sub>Implemented · <code>src/app/</code></sub>

</td>
<td width="50%" valign="top">

<sub>$\color{#8959F6}{\textsf{02 · DOMAIN DATA}}$</sub><br />
<sub><b>Typed TypeScript modules</b></sub><br />
<sub>Provides the hospital profile, clinicians, clinical units, care packages, articles, local news, and curated review data.</sub><br />
<sub>Implemented · <code>src/data/</code></sub>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<sub>$\color{#0F887B}{\textsf{03 · EXPERIENCE COMPONENTS}}$</sub><br />
<sub><b>Local EasyUI adaptations</b></sub><br />
<sub>Twelve documented local React components for navigation, search, tabs, timelines, cards, counters, and interaction patterns.</sub><br />
<sub>Implemented · <code>src/components/easyui/</code></sub>

</td>
<td width="50%" valign="top">

<sub>$\color{#A96C07}{\textsf{04 · HOSPITAL EXPERIENCE}}$</sub><br />
<sub><b>Hospital-specific components</b></sub><br />
<sub>Clinician directory, fast referral, MCU catalogue, hospital directory, and homepage sections.</sub><br />
<sub>Implemented · <code>src/components/hospital/</code> and <code>src/components/home/</code></sub>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<sub>$\color{#E13B17}{\textsf{05 · SERVER INTEGRATIONS}}$</sub><br />
<sub><b>Google Places and MelindaOS news</b></sub><br />
<sub>Optional server-side retrieval with local fallback paths and explicit environment configuration.</sub><br />
<sub>Configured in code · live upstream state requires verification</sub>

</td>
<td width="50%" valign="top">

<sub>$\color{#E7187E}{\textsf{06 · CONTACT HANDOFF}}$</sub><br />
<sub><b>WhatsApp-based communication</b></sub><br />
<sub>Admission and referral actions generate a prefilled WhatsApp URL for a human receiving team.</sub><br />
<sub>Implemented · outbound handoff, not an in-app transaction</sub>

</td>
</tr>
</table>

### Public route map

| <sub>Route</sub> | <sub>Responsibility</sub> |
|---|---|
| <sub><code>/</code></sub> | <sub>Homepage, hospital highlights, search entry points, and selected news.</sub> |
| <sub><code>/cari-dokter</code></sub> | <sub>Clinician directory and specialty search.</sub> |
| <sub><code>/jadwal-dokter</code></sub> | <sub>Clinician practice schedules.</sub> |
| <sub><code>/dokter/[slug]</code></sub> | <sub>Individual clinician profile.</sub> |
| <sub><code>/pusat-unggulan</code></sub> | <sub>Centers of Excellence directory.</sub> |
| <sub><code>/pusat-unggulan/[slug]</code></sub> | <sub>Clinical unit detail.</sub> |
| <sub><code>/nest</code></sub> | <sub>Maternal and child care experience page.</sub> |
| <sub><code>/mcu</code></sub> | <sub>MCU, services, and programme catalogue.</sub> |
| <sub><code>/mcu/paket/[slug]</code></sub> | <sub>Individual care package or programme detail.</sub> |
| <sub><code>/rumah-sakit</code></sub> | <sub>Hospital facilities and inpatient information.</sub> |
| <sub><code>/rumah-sakit/[slug]</code></sub> | <sub>Facility or unit detail.</sub> |
| <sub><code>/tentang-kami</code></sub> | <sub>Institutional profile, history, vision, mission, and leadership.</sub> |
| <sub><code>/berita</code></sub> | <sub>Hospital news index.</sub> |
| <sub><code>/berita/[slug]</code></sub> | <sub>Individual news item.</sub> |
| <sub><code>/informasi-siloam/artikel</code></sub> | <sub>Maternal-child educational article index.</sub> |
| <sub><code>/informasi-siloam/artikel/[slug]</code></sub> | <sub>Individual educational article.</sub> |
| <sub><code>/bpjs</code></sub> | <sub>BPJS information.</sub> |
| <sub><code>/mysiloam</code></sub> | <sub>External patient-service navigation page.</sub> |
| <sub><code>/rujukan-cepat</code></sub> | <sub>Fast referral pre-notification form.</sub> |
| <sub><code>/cerita-pasien</code></sub> | <sub>Patient-story surface.</sub> |
| <sub><code>/faqs</code></sub> | <sub>Frequently asked questions.</sub> |
| <sub><code>/hubungi-kami</code></sub> | <sub>Hospital contact information.</sub> |
| <sub><code>/api/google-reviews</code></sub> | <sub>Google Places review adapter with curated fallback.</sub> |

### Capability matrix

| <sub>Capability</sub> | <sub>Status</sub> | <sub>Repository evidence</sub> | <sub>Boundary</sub> |
|---|---|---|---|
| <sub>Institution profile and public pages</sub> | <sub>🟢 IMPLEMENTED</sub> | <sub><code>src/data/hospitals.ts</code>, <code>src/app/</code></sub> | <sub>Repository content; not a live hospital operations feed.</sub> |
| <sub>Clinician directory and schedules</sub> | <sub>🟢 IMPLEMENTED</sub> | <sub><code>src/data/doctors.ts</code>; verification badges are explicit.</sub> | <sub>Schedule changes require confirmation through the hospital.</sub> |
| <sub>Centers of Excellence and care catalogue</sub> | <sub>🟢 IMPLEMENTED</sub> | <sub><code>src/data/coe.ts</code>, <code>src/data/mcu.ts</code></sub> | <sub>Published catalogue does not guarantee real-time capacity.</sub> |
| <sub>Educational articles</sub> | <sub>🟢 IMPLEMENTED</sub> | <sub><code>src/data/articles.ts</code></sub> | <sub>Educational and non-diagnostic.</sub> |
| <sub>Local hospital news</sub> | <sub>🟢 IMPLEMENTED</sub> | <sub><code>src/data/news.ts</code></sub> | <sub>Four local records are checked in.</sub> |
| <sub>MelindaOS public-news feed</sub> | <sub>🟡 CONFIGURED / UPSTREAM UNVERIFIED</sub> | <sub><code>src/lib/news.ts</code>, <code>src/lib/news-feed.ts</code></sub> | <sub>Requires the upstream feed endpoint and environment variable.</sub> |
| <sub>Google Places reviews</sub> | <sub>🟡 CONFIGURED / OPTIONAL</sub> | <sub><code>src/app/api/google-reviews/route.ts</code></sub> | <sub>Requires both Google environment variables; curated fallback remains available.</sub> |
| <sub>Fast referral</sub> | <sub>🟢 IMPLEMENTED</sub> | <sub><code>src/components/hospital/FastReferralClient.tsx</code></sub> | <sub>Opens WhatsApp; does not record or confirm referral acceptance.</sub> |
| <sub>Production deployment</sub> | <sub>🔴 UNVERIFIED</sub> | <sub>No deployment result is asserted by this README.</sub> | <sub>Requires environment-specific release and live smoke checks.</sub> |

## 04 / THE ENGINE ROOM

### Runtime pillars

<table width="100%">
<tr>
<td width="33%" valign="top">

<sub>$\color{#316FFF}{\textsf{PUBLIC WEB RUNTIME}}$</sub><br />
<sub>Next.js 16 App Router with React 19 Server and Client Components. Tailwind CSS v4 handles the responsive styling.</sub>

</td>
<td width="33%" valign="top">

<sub>$\color{#8959F6}{\textsf{CONTENT ENGINE}}$</sub><br />
<sub>Strongly typed local TypeScript datasets. The baseline application runs without an external runtime database.</sub>

</td>
<td width="33%" valign="top">

<sub>$\color{#0F887B}{\textsf{INTEGRATION EDGE}}$</sub><br />
<sub>Optional Google Places retrieval, optional MelindaOS public-news feed, and outbound WhatsApp handoffs.</sub>

</td>
</tr>
</table>

<details open>
<summary><b><code>RUNTIME TOPOLOGY // CONTROL &amp; DATA PLANE</code></b></summary>

~~~mermaid
%%{init: {"flowchart": {"htmlLabels": false, "padding": 20}, "themeVariables": {"fontFamily": "monospace", "fontSize": "11px"}}}%%
flowchart TB
  HUMAN["PUBLIC VISITOR"]
  UI["BROWSER / RESPONSIVE UI"]
  APP["NEXT.JS APP ROUTER"]
  DATA["TYPED LOCAL DATA"]
  REVIEWS["GOOGLE REVIEWS ROUTE"]
  GOOGLE["GOOGLE PLACES API"]
  NEWS["NEWS ADAPTER"]
  MELINDAOS["MELINDAOS PUBLIC FEED"]
  WA["WHATSAPP HANDOFF"]
  TEAM["HOSPITAL RECEIVING TEAM"]
  FALLBACK["CURATED / LOCAL FALLBACK"]
  CACHE["NEWS CACHE / VALIDATION"]

  HUMAN --> UI
  UI --> APP
  APP --> DATA
  APP --> REVIEWS
  REVIEWS --> GOOGLE
  REVIEWS -. unavailable / insufficient data .-> FALLBACK
  APP --> NEWS
  NEWS --> CACHE
  CACHE --> MELINDAOS
  NEWS -. no URL / feed failure .-> FALLBACK
  APP --> WA
  WA --> TEAM

  classDef authority fill:#0D1117,stroke:#F59E0B,color:#ffffff,stroke-width:2px;
  classDef agent fill:#0D1117,stroke:#8B5CF6,color:#ffffff,stroke-width:2px;
  classDef control fill:#0D1117,stroke:#14B8A6,color:#ffffff,stroke-width:2px;
  classDef core fill:#0D1117,stroke:#5B8CFF,color:#ffffff,stroke-width:2px;
  classDef surface fill:#0D1117,stroke:#22D3EE,color:#ffffff,stroke-width:1.5px;
  classDef shared fill:#0D1117,stroke:#64748B,color:#ffffff,stroke-width:1.5px;
  classDef danger fill:#0D1117,stroke:#EF4444,color:#ffffff,stroke-width:2px;
  classDef data fill:#0D1117,stroke:#0EA5E9,color:#ffffff,stroke-width:1.5px;

  class HUMAN,TEAM authority;
  class UI,WA surface;
  class APP core;
  class DATA,FALLBACK data;
  class REVIEWS,NEWS agent;
  class CACHE control;
  class GOOGLE,MELINDAOS shared;
~~~

</details>

### Repository anatomy

~~~text
Melinda/
├── AGENTS.md
├── CLAUDE.md
├── README.md
├── project.contract.json
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── biome.jsonc
├── next.config.ts
├── tsconfig.json
├── .env.example
├── docs/
│   ├── architecture.md
│   ├── data.md
│   ├── easyui-component-mapping.md
│   └── testing.md
├── public/
│   └── media/
│       ├── brand/
│       ├── doctors/
│       ├── facilities/
│       ├── hero/
│       ├── rooms/
│       ├── blog/
│       ├── news/
│       └── archive/
├── scripts/
│   ├── pnpm.mjs
│   └── deploy-dry-run.mjs
├── src/
│   ├── app/
│   │   ├── api/google-reviews/route.ts
│   │   ├── berita/ and berita/[slug]/
│   │   ├── bpjs/
│   │   ├── cari-dokter/ and jadwal-dokter/
│   │   ├── cerita-pasien/ and faqs/
│   │   ├── dokter/[slug]/
│   │   ├── hubungi-kami/
│   │   ├── informasi-siloam/artikel/ and artikel/[slug]/
│   │   ├── mcu/ and mcu/paket/[slug]/
│   │   ├── mysiloam/ and nest/
│   │   ├── pusat-unggulan/ and pusat-unggulan/[slug]/
│   │   ├── rujukan-cepat/
│   │   ├── rumah-sakit/ and rumah-sakit/[slug]/
│   │   ├── tentang-kami/
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── easyui/
│   │   ├── home/
│   │   ├── hospital/
│   │   └── layout/
│   ├── data/
│   │   ├── hospitals.ts
│   │   ├── doctors.ts
│   │   ├── coe.ts
│   │   ├── mcu.ts
│   │   ├── articles.ts
│   │   ├── news.ts
│   │   └── reviews.ts
│   └── lib/
│       ├── news.ts
│       └── news-feed.ts
└── tests/
    ├── fixtures/
    ├── legacy-redirects.test.mjs
    ├── melinda-ssot-and-ui.test.mjs
    ├── melindaos-portal-link.test.mjs
    ├── news-feed.test.mjs
    └── siloam-portal.test.mjs
~~~

### Repository boundaries

- <code>src/app/</code> owns route composition, page metadata, the sitemap, robots output, and the Google reviews API route.
- <code>src/data/</code> owns the typed local content datasets used by the public portal.
- <code>src/components/</code> contains local UI, hospital-specific, homepage, and layout components.
- <code>src/lib/</code> contains server-side news retrieval, validation, fallback, and mapping logic.
- <code>public/media/</code> contains local visual assets. The product logo used by this README is <code>public/media/brand/logo-melinda.webp</code>.
- <code>docs/</code> records architecture, data behavior, component mapping, and testing.
- <code>project.contract.json</code> declares the capsule lifecycle commands and local smoke-test contract.

## 05 / SIGNAL PATH

A request to the public portal follows a short path. A visitor opens a public route, and the application reads its local typed content. Optional integrations are called only when they are configured. The page then shows the information together with a way to reach a person at the hospital.

~~~mermaid
%%{init: {"flowchart": {"htmlLabels": false, "padding": 20}, "themeVariables": {"fontFamily": "monospace", "fontSize": "11px"}}}%%
flowchart TB
  VISITOR["VISITOR INTENT"]
  ROUTE["PUBLIC PAGE / SEARCH"]
  NORMALIZE["ROUTE PARAMS / FILTERS"]
  CONTENT["LOCAL DOMAIN DATA"]
  OPTIONAL["OPTIONAL EXTERNAL DATA"]
  SAFETY["NON-DIAGNOSTIC / FALLBACK CHECK"]
  DISPLAY["INFORMATION DISPLAY"]
  CONTACT["WHATSAPP / PHONE HANDOFF"]
  HUMAN["HUMAN HOSPITAL RESPONSE"]
  ESCALATE["DIRECT EMERGENCY PHONE"]

  VISITOR --> ROUTE
  ROUTE --> NORMALIZE
  NORMALIZE --> CONTENT
  NORMALIZE --> OPTIONAL
  CONTENT --> SAFETY
  OPTIONAL --> SAFETY
  SAFETY --> DISPLAY
  DISPLAY --> CONTACT
  CONTACT --> HUMAN
  VISITOR -. urgent emergency .-> ESCALATE

  classDef authority fill:#0D1117,stroke:#F59E0B,color:#ffffff,stroke-width:2px;
  classDef agent fill:#0D1117,stroke:#8B5CF6,color:#ffffff,stroke-width:2px;
  classDef control fill:#0D1117,stroke:#14B8A6,color:#ffffff,stroke-width:2px;
  classDef core fill:#0D1117,stroke:#5B8CFF,color:#ffffff,stroke-width:2px;
  classDef surface fill:#0D1117,stroke:#22D3EE,color:#ffffff,stroke-width:1.5px;
  classDef danger fill:#0D1117,stroke:#EF4444,color:#ffffff,stroke-width:2px;
  classDef data fill:#0D1117,stroke:#0EA5E9,color:#ffffff,stroke-width:1.5px;

  class VISITOR,HUMAN authority;
  class ROUTE,DISPLAY,CONTACT surface;
  class NORMALIZE,CONTENT core;
  class OPTIONAL agent;
  class SAFETY control;
  class ESCALATE danger;
~~~

### Human authority

- The portal can display information and prepare a communication handoff.
- Opening or sending a WhatsApp message does not prove that the hospital has received, accepted, or acted on a referral.
- The fast-referral page states that it is a preliminary, non-diagnostic notification form.
- In an urgent emergency, the page tells the visitor to call the hospital's 24-hour IGD number while the patient is being transported.
- Diagnosis, triage, treatment, admission decisions, and clinical prioritization remain the responsibility of human clinicians.

## 06 / BUILD PROTOCOL

### Prerequisites

| <sub>Requirement</sub> | <sub>Version / value</sub> |
|---|---|
| <sub>Node.js</sub> | <sub>24.x (<code>&gt;=24 &lt;25</code>)</sub> |
| <sub>Package manager</sub> | <sub>pnpm 11.21.0</sub> |
| <sub>Application framework</sub> | <sub>Next.js 16.3.8</sub> |
| <sub>Development port</sub> | <sub>4350</sub> |
| <sub>Runtime database</sub> | <sub>Not required by the documented baseline architecture.</sub> |

### Installation

~~~bash
node scripts/pnpm.mjs install --frozen-lockfile
~~~

### Local development

~~~bash
node scripts/pnpm.mjs run dev
~~~

Open <code>http://localhost:4350</code>.

### Production build and start

~~~bash
node scripts/pnpm.mjs run build
node scripts/pnpm.mjs run start
~~~

The production start script binds to <code>127.0.0.1:4350</code>.

### Configuration

| <sub>Variable / file</sub> | <sub>Required</sub> | <sub>Scope</sub> | <sub>Safe description</sub> |
|---|---:|---|---|
| <sub><code>MELINDAOS_NEWS_FEED_URL</code></sub> | <sub>No</sub> | <sub>Server</sub> | <sub>Optional URL for the MelindaOS public-news v1 feed. If it is unset, the site uses the local news dataset.</sub> |
| <sub><code>GOOGLE_PLACES_API_KEY</code></sub> | <sub>No</sub> | <sub>Server</sub> | <sub>Google Places API key. Required together with the Place ID for live review retrieval.</sub> |
| <sub><code>GOOGLE_PLACE_ID</code></sub> | <sub>No</sub> | <sub>Server</sub> | <sub>Google Place identifier. Required together with the API key for live review retrieval.</sub> |
| <sub><code>.env.example</code></sub> | <sub>Reference</sub> | <sub>Local environment</sub> | <sub>Lists the three supported environment variables without embedding credentials.</sub> |

> [!WARNING]
> Keep API credentials on the server. Never put these values in <code>NEXT_PUBLIC_*</code> variables, source code, commits, screenshots, or logs.

### Verification commands

~~~bash
node scripts/pnpm.mjs run lint
node scripts/pnpm.mjs run typecheck
node scripts/pnpm.mjs run test
node scripts/pnpm.mjs run build
node scripts/pnpm.mjs run deploy:dry-run
node scripts/pnpm.mjs run check
~~~

<code>check</code> runs lint, typecheck, tests, and build in sequence. <code>deploy:dry-run</code> requires a completed production build.

### Build architecture

<table width="100%">
<tr>
<td width="50%" valign="top">

<sub>$\color{#316FFF}{\textsf{FRONTEND}}$</sub><br />
<sub>Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, and local responsive React components.</sub>

</td>
<td width="50%" valign="top">

<sub>$\color{#8959F6}{\textsf{BACKEND / API}}$</sub><br />
<sub>Next.js server-side rendering and one repository-owned API route: <code>GET /api/google-reviews</code>.</sub>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<sub>$\color{#0F887B}{\textsf{AI / AUTOMATION RUNTIME}}$</sub><br />
<sub>This public website repository declares no autonomous agent and no clinical AI runtime.</sub>

</td>
<td width="50%" valign="top">

<sub>$\color{#A96C07}{\textsf{DATA / INTEGRATION}}$</sub><br />
<sub>Typed local TypeScript data, optional Google Places retrieval, optional MelindaOS news feed, and outbound WhatsApp links.</sub>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<sub>$\color{#E13B17}{\textsf{SECURITY}}$</sub><br />
<sub>Credentials for the optional integrations are handled on the server. Data boundaries are local, fallback behavior is explicit, and the documented baseline has no application-owned runtime database.</sub>

</td>
<td width="50%" valign="top">

<sub>$\color{#E7187E}{\textsf{DEPLOYMENT}}$</sub><br />
<sub>A deployment dry-run script exists. The repository evidence reviewed for this README does not establish a verified hosting target, a production release, or an executed rollback.</sub>

</td>
</tr>
</table>

### Promotion state

~~~mermaid
%%{init: {"flowchart": {"htmlLabels": false, "padding": 20}, "themeVariables": {"fontFamily": "monospace", "fontSize": "11px"}}}%%
flowchart LR
  SOURCE["SOURCE CHANGE"]
  INSTALL["FROZEN INSTALL"]
  CHECKS["LINT / TYPE / TEST"]
  BUILD["PRODUCTION BUILD"]
  DRYRUN["DEPLOY DRY-RUN"]
  REVIEW["RELEASE REVIEW"]
  TARGET["DEPLOYMENT TARGET"]
  LIVE["LIVE SMOKE TEST"]
  UNKNOWN["DEPLOYMENT NOT VERIFIED"]
  ROLLBACK["ROLLBACK PLAN"]

  SOURCE --> INSTALL
  INSTALL --> CHECKS
  CHECKS --> BUILD
  BUILD --> DRYRUN
  DRYRUN --> REVIEW
  REVIEW --> TARGET
  TARGET --> LIVE
  TARGET -. target / release evidence absent .-> UNKNOWN
  LIVE -. failure .-> ROLLBACK

  classDef core fill:#0D1117,stroke:#5B8CFF,color:#ffffff,stroke-width:2px;
  classDef control fill:#0D1117,stroke:#14B8A6,color:#ffffff,stroke-width:2px;
  classDef authority fill:#0D1117,stroke:#F59E0B,color:#ffffff,stroke-width:2px;
  classDef success fill:#0D1117,stroke:#10B981,color:#ffffff,stroke-width:2px;
  classDef danger fill:#0D1117,stroke:#EF4444,color:#ffffff,stroke-width:2px;

  class SOURCE,INSTALL,BUILD core;
  class CHECKS,DRYRUN control;
  class REVIEW authority;
  class LIVE success;
  class TARGET,UNKNOWN danger;
  class ROLLBACK danger;
~~~

### Testing matrix

| <sub>Gate</sub> | <sub>Command</sub> | <sub>Scope</sub> | <sub>Expected evidence</sub> |
|---|---|---|---|
| <sub>Lint</sub> | <sub><code>node scripts/pnpm.mjs run lint</code></sub> | <sub>Source, scripts, tests</sub> | <sub>Biome exits 0.</sub> |
| <sub>Typecheck</sub> | <sub><code>node scripts/pnpm.mjs run typecheck</code></sub> | <sub>TypeScript project</sub> | <sub><code>tsc --noEmit</code> exits 0.</sub> |
| <sub>Tests</sub> | <sub><code>node scripts/pnpm.mjs run test</code></sub> | <sub>Node test suites</sub> | <sub>All tests pass, including data integrity and route behavior.</sub> |
| <sub>Build</sub> | <sub><code>node scripts/pnpm.mjs run build</code></sub> | <sub>Next.js production compilation</sub> | <sub>Production build exits 0.</sub> |
| <sub>Deploy dry-run</sub> | <sub><code>node scripts/pnpm.mjs run deploy:dry-run</code></sub> | <sub>Built static JavaScript artifacts</sub> | <sub><code>.next/BUILD_ID</code> exists and the script detects none of its configured server-only secret-name markers in static JavaScript.</sub> |
| <sub>Combined check</sub> | <sub><code>node scripts/pnpm.mjs run check</code></sub> | <sub>Lint, typecheck, tests, build</sub> | <sub>All four stages exit 0.</sub> |

## 07 / THE SENTRA OPERATING STANDARD

> [!CAUTION]
> The fast-referral form is a preliminary communication aid. It is not an emergency dispatch system or a clinical triage system. Never infer a high-impact clinical decision from a website form submission or from automated page output.

<table width="100%">
<tr>
<th align="left"><sub>Interrogation</sub></th>
<th align="left"><sub>Required answer</sub></th>
</tr>
<tr>
<td><sub><b>What specific problem does this solve?</b></sub></td>
<td><sub>Public access to hospital information, a way to find clinicians and understand services, and a faster first contact for referrals.</sub></td>
</tr>
<tr>
<td><sub><b>Who owns final authority?</b></sub></td>
<td><sub>People at the hospital. Clinicians make the clinical decisions, and authorized hospital staff handle the operational response.</sub></td>
</tr>
<tr>
<td><sub><b>What is outside scope?</b></sub></td>
<td><sub>Patient-record management, diagnosis, treatment, autonomous triage, confirmed appointment inventory, and automated referral acceptance.</sub></td>
</tr>
<tr>
<td><sub><b>What can fail?</b></sub></td>
<td><sub>The external feed or Google Places can be unavailable, cached news can go stale, the environment configuration can be invalid, the WhatsApp or network handoff can be unavailable, and a build or the runtime can fail.</sub></td>
</tr>
<tr>
<td><sub><b>How is it verified?</b></sub></td>
<td><sub>Run the documented lint, typecheck, test, build, and deploy-dry-run commands, then run browser and integration smoke tests in the target environment.</sub></td>
</tr>
</table>

## 08 / SENTRA FOUNDATION · AGENT-FIRST ENGINEERING

Sentra Artificial Intelligence maintains the Melinda public portal as a standalone healthcare capsule in its engineering ecosystem.

$\color{#A96C07}{\textsf{Human-Governed}}$ · $\color{#8959F6}{\textsf{Agent-Executed}}$ · $\color{#0F887B}{\textsf{Machine-Enforced}}$.

The capsule has its own package manifest, lockfile, workspace configuration, TypeScript configuration, Biome configuration, and <code>project.contract.json</code>. Its lifecycle commands run through <code>scripts/pnpm.mjs</code>, and the documented baseline needs no packages or runtime configuration from a parent monorepo.

The repository's <code>AGENTS.md</code> identifies this project as a SAFRS v1.1 standalone capsule. That declaration states architectural intent and repository policy. On its own it does not prove that an empirical extraction has succeeded.

**Sovereignty status:** 🟡 <code>CONTRACT DECLARED · EXTRACTION CERTIFICATION NOT ASSERTED</code>.

<p align="center">
  <img src="https://img.shields.io/badge/SENTRA-ARTIFICIAL%20INTELLIGENCE-5B8CFF?style=flat-square" alt="Sentra Artificial Intelligence" />
  <img src="https://img.shields.io/badge/HUMAN-GOVERNED-F59E0B?style=flat-square" alt="Human Governed" />
  <img src="https://img.shields.io/badge/AGENT-EXECUTED-8B5CF6?style=flat-square" alt="Agent Executed" />
  <img src="https://img.shields.io/badge/MACHINE-ENFORCED-14B8A6?style=flat-square" alt="Machine Enforced" />
</p>

## 09 / SENTRA DIVISIONAL HOME

<table width="100%">
<tr>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/DIVISION-HEALTHCARE-22D3EE?style=flat-square" alt="Healthcare division" /><br />
<sub>$\color{#0C8598}{\textsf{SENTRA HEALTHCARE}}$</sub><br />
<sub>Repository domain classification for healthcare and hospital-facing digital systems.</sub>

</td>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/PRODUCT-MELINDA%20PUBLIC%20PORTAL-8B5CF6?style=flat-square" alt="Melinda public portal" /><br />
<sub>$\color{#8959F6}{\textsf{RSIA MELINDA DHAI KEDIRI PORTAL}}$</sub><br />
<sub>The hospital's public institutional website. It covers hospital information, maternal and child services, and ways to get in touch.</sub>

</td>
</tr>
</table>

The capsule identifier is <code>healthcare/melindasite</code>. The separate MelindaOS staff platform is linked as an external service and is not part of this repository's runtime.

## 10 / SECURITY · TRUST · DATA BOUNDARY

### Security overview

This is a public hospital information website. The repository's documented baseline uses local typed content and needs no external runtime database. Each optional server-side integration brings an external trust boundary and an availability dependency of its own.

<table width="100%">
<tr>
<td width="50%" valign="top">

<sub>$\color{#316FFF}{\textsf{AUTHENTICATION / AUTHORIZATION}}$</sub><br />
<sub>The information pages are open to the public. The MelindaOS staff workspace is a separate service. The fast-referral page does not require a website account.</sub>

</td>
<td width="50%" valign="top">

<sub>$\color{#8959F6}{\textsf{SENSITIVE DATA}}$</sub><br />
<sub>The fast-referral form can include a patient name or initials, age or gestation, contact details, destination unit, and a short clinical summary. The form's content goes into an outbound WhatsApp message.</sub>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<sub>$\color{#0F887B}{\textsf{SECRETS}}$</sub><br />
<sub>Google Places credentials and the optional feed URL are set in the server environment. Never expose credentials in client bundles, and never commit real secrets.</sub>

</td>
<td width="50%" valign="top">

<sub>$\color{#A96C07}{\textsf{PRIVILEGED ACTIONS}}$</sub><br />
<sub>The website does not authorize clinical actions, admission decisions, or referral acceptance. These remain with the hospital team responsible for them.</sub>

</td>
</tr>
</table>

### Referral and privacy boundary

The referral form builds a message in the browser and opens a WhatsApp URL. The form is never submitted to an application-owned database, and the repository provides no durable referral record.

Because the generated message may contain identifiable or clinically sensitive information:

- Share only the minimum information needed for the initial coordination.
- Follow the hospital's approved communication, privacy, and referral procedures.
- Do not treat opening WhatsApp as proof of delivery, acknowledgement, or acceptance.
- For urgent emergencies, call the IGD telephone number directly, as the page instructs.

This README claims no privacy certification, regulatory certification, or security audit beyond what the repository evidences.

### External trust boundaries

- Google Places is an external data provider. The API route falls back to curated review data if live retrieval is unavailable or insufficient.
- The MelindaOS public-news feed is an optional external server-side dependency. Its availability and production readiness must be verified independently.
- WhatsApp is an external communication destination. The portal controls neither message delivery nor whether a person responds.
- Treat public content and user-submitted text as untrusted input at their respective boundaries.

## 11 / API · INTEGRATION SURFACE

### Repository-owned API

| <sub>Method / interface</sub> | <sub>Route / channel</sub> | <sub>Responsibility</sub> | <sub>Auth / trust</sub> | <sub>Failure behavior</sub> |
|---|---|---|---|---|
| <sub>GET</sub> | <sub><code>/api/google-reviews</code></sub> | <sub>Returns Google Places reviews when both environment variables are configured and enough review text is available.</sub> | <sub>Server-side Google Places credential; external API is trusted only as a data source.</sub> | <sub>Returns curated fallback reviews if configuration is absent, retrieval fails, or fewer than two usable reviews are returned.</sub> |

### External integration contracts

| <sub>Interface</sub> | <sub>Configuration</sub> | <sub>Data behavior</sub> | <sub>Status</sub> |
|---|---|---|---|
| <sub>Google Places API</sub> | <sub><code>GOOGLE_PLACES_API_KEY</code> + <code>GOOGLE_PLACE_ID</code></sub> | <sub>Retrieves rating, review count, review text, and Google Maps URI. Public display labels are reduced to initials and a masked reviewer label.</sub> | <sub>Optional; code implemented, live credentials not verified here.</sub> |
| <sub>MelindaOS public news</sub> | <sub><code>MELINDAOS_NEWS_FEED_URL</code></sub> | <sub>Reads the public-news v1 JSON feed, validates its shape, and maps feed items into the local news presentation model.</sub> | <sub>Optional; upstream endpoint readiness is unverified.</sub> |
| <sub>WhatsApp Admission</sub> | <sub>Hospital WhatsApp number in <code>HOSPITAL_INFO</code></sub> | <sub>Creates prefilled contact, booking-enquiry, or referral messages and opens the external WhatsApp destination.</sub> | <sub>Outbound handoff; no delivery acknowledgement in the application.</sub> |
| <sub>Telephone</sub> | <sub>Hospital admission / IGD phone value in <code>HOSPITAL_INFO</code></sub> | <sub>Uses a <code>tel:</code> link for direct calling from supported devices.</sub> | <sub>Outbound handoff; carrier and human response are external.</sub> |

### MelindaOS news integration status

The website code includes the optional MelindaOS public-news feed adapter. According to the repository handoff dated 30 November 2026, the matching MelindaOS feed endpoint, staff editor, and migration were still on a separate branch at that time and had not been merged or applied.

Treat the integration as **CONFIGURED IN THIS REPOSITORY / UPSTREAM UNVERIFIED** until the upstream service is deployed, the environment variable is configured, and an end-to-end feed smoke test succeeds.

## 12 / DATA · PERSISTENCE · OBSERVABILITY

<table width="100%">
<tr>
<td width="33%" valign="top">

<sub>$\color{#316FFF}{\textsf{DATA}}$</sub><br />
<sub>Strongly typed TypeScript modules under <code>src/data/</code> hold the institutional profile, clinician records, clinical units, MCU catalogue, articles, local news, and curated reviews.</sub>

</td>
<td width="33%" valign="top">

<sub>$\color{#8959F6}{\textsf{PERSISTENCE}}$</sub><br />
<sub>The documented baseline architecture needs no external runtime database. Referral form fields are composed into a WhatsApp URL, and the site saves no record of them.</sub>

</td>
<td width="33%" valign="top">

<sub>$\color{#0F887B}{\textsf{OBSERVABILITY}}$</sub><br />
<sub>The news adapter writes the reason for a feed failure to the server logs. This repository documents no dedicated distributed tracing, metrics, or centralized audit-log infrastructure.</sub>

</td>
</tr>
</table>

### Data ownership map

| <sub>Module</sub> | <sub>Responsibility</sub> |
|---|---|
| <sub><code>src/data/hospitals.ts</code></sub> | <sub>Hospital identity, address, contact information, branches, rooms, history, and leadership.</sub> |
| <sub><code>src/data/doctors.ts</code></sub> | <sub>Clinician profiles, specialties, schedule entries, and explicit verification states.</sub> |
| <sub><code>src/data/coe.ts</code></sub> | <sub>Centers of Excellence and clinical-unit catalogue.</sub> |
| <sub><code>src/data/mcu.ts</code></sub> | <sub>Medical check-up packages and flagship care programmes.</sub> |
| <sub><code>src/data/articles.ts</code></sub> | <sub>Maternal-child educational content and related institutional information.</sub> |
| <sub><code>src/data/news.ts</code></sub> | <sub>Local public news fallback records.</sub> |
| <sub><code>src/data/reviews.ts</code></sub> | <sub>Curated fallback review records.</sub> |

### News cache and fallback behavior

The optional MelindaOS news adapter is documented to behave as follows:

1. If <code>MELINDAOS_NEWS_FEED_URL</code> is unset, the site uses the local <code>src/data/news.ts</code> dataset.
2. If configured, the server requests the public-news v1 feed and validates the response before mapping it into the website's news model.
3. The last feed that passed validation is cached with a 300-second revalidation interval.
4. If a refresh fails, the last good cached value is kept when one exists.
5. With a cold cache and an unavailable or invalid feed, the adapter can fail to produce a fresh feed result. The local homepage helper has an additional local fallback, but feed-dependent news pages must still be tested under cold-cache and outage conditions.
6. A withdrawn item is not guaranteed to disappear immediately. Cache refresh and page revalidation can delay its removal, and a page that has not been visited can retain its previous rendered copy until its next request.

The cache behavior depends on how Next.js 16.3.8 implements <code>unstable_cache</code>. The repository handoff notes that this API is deprecated and asks for the behavior to be verified again after a Next.js upgrade.

## 13 / FAILURE MODES · LIMITATIONS · TROUBLESHOOTING

### Known failure modes

| <sub>Failure</sub> | <sub>Observable behavior</sub> | <sub>Practical response</sub> |
|---|---|---|
| <sub>Google Places credentials absent</sub> | <sub>API returns curated fallback review data.</sub> | <sub>Confirm both server environment variables if live reviews are intended.</sub> |
| <sub>Google Places request fails</sub> | <sub>Curated fallback is returned after the external request path fails.</sub> | <sub>Check Place ID, API credential, provider access, and server logs.</sub> |
| <sub>MelindaOS feed URL unset</sub> | <sub>Local news records are used.</sub> | <sub>Expected baseline behavior; no upstream dependency is required.</sub> |
| <sub>MelindaOS feed unavailable with a warm cache</sub> | <sub>The last good feed can continue to be served while refresh fails.</sub> | <sub>Restore the upstream feed and verify a successful refresh.</sub> |
| <sub>MelindaOS feed unavailable with a cold cache</sub> | <sub>Feed-dependent rendering or a fresh build can fail when the feed is required.</sub> | <sub>Verify upstream availability before enabling the variable for a build or release.</sub> |
| <sub>WhatsApp unavailable or not installed</sub> | <sub>The external handoff may not complete.</sub> | <sub>Use the displayed hospital telephone channel, especially for urgent emergencies.</sub> |
| <sub>Deploy dry-run reports missing build artifact</sub> | <sub><code>.next/BUILD_ID</code> is absent.</sub> | <sub>Run the production build successfully before the dry-run.</sub> |

### Known limitations

- Clinician schedules and service catalogues are repository content. They do not reflect live appointments or capacity.
- Verification badges in the clinician dataset are not uniform. The UI must keep KB-verified, SK-verified, and provisional WhatsApp confirmation distinct.
- The fast-referral form is a pre-notification aid. It does not persist submissions, track acknowledgement, or confirm clinical acceptance.
- The optional MelindaOS feed depends on an external upstream service and has documented cache and takedown delays.
- The news cache currently uses Next.js <code>unstable_cache</code>, so its behavior must be retested whenever Next.js is upgraded.
- A successful local build proves neither that a production deployment succeeded nor that the production domain is serving this commit.
- The repository does not document a dedicated monitoring, tracing, or centralized audit platform.

### Troubleshooting guide

**Live Google reviews are not appearing**
1. Confirm <code>GOOGLE_PLACES_API_KEY</code> and <code>GOOGLE_PLACE_ID</code> are both configured in the server environment.
2. Confirm the credential has access to the required Google Places API.
3. Inspect server-side request errors and confirm that the Place ID resolves to the intended hospital listing.
4. Curated fallback data is the expected result when the live response is unavailable or insufficient.

**MelindaOS news is not updating**
1. Confirm the upstream public-news v1 endpoint is deployed and responds with the expected contract.
2. Confirm <code>MELINDAOS_NEWS_FEED_URL</code> points to that endpoint in the server environment.
3. Check the feed response schema and the server log prefix <code>[news] feed unavailable</code>.
4. Allow for the 300-second cache and revalidation interval, and for the documented delay before a withdrawn item disappears.
5. Test both warm-cache outage and cold-cache startup before enabling the integration in production.

**The production dry-run fails**
1. Run <code>node scripts/pnpm.mjs run build</code>.
2. Confirm <code>.next/BUILD_ID</code> exists.
3. Re-run <code>node scripts/pnpm.mjs run deploy:dry-run</code>.
4. Review the reported artifact and secret-marker result. The script checks static artifacts narrowly and is no substitute for a complete security audit.

## 14 / OFFICIAL SPONSOR &amp; INSTITUTIONAL CONTEXT

The repository's current project metadata declares no external sponsor for this website.

The product is the public portal of **RSIA Melinda DHAI Kediri**. A local institutional news item describes a collaboration between RSIA Melinda DHAI and Sentra AI on the separate MelindaOS hospital-governance platform. This README does not treat that item as a sponsorship claim for this website.

## 15 / OPEN CHANNEL

<p align="center">
  <a href="https://melinda.co.id"><img src="https://img.shields.io/badge/OFFICIAL%20WEBSITE-melinda.co.id-0b646b?style=for-the-badge" alt="Official website" /></a>
  <a href="https://www.instagram.com/rsia.melinda/"><img src="https://img.shields.io/badge/INSTAGRAM-rsia.melinda-E4405F?style=for-the-badge&logo=instagram&logoColor=white" alt="Instagram" /></a>
  <a href="https://www.tiktok.com/@rsia.melinda.kediri"><img src="https://img.shields.io/badge/TIKTOK-rsia.melinda.kediri-111111?style=for-the-badge&logo=tiktok&logoColor=white" alt="TikTok" /></a>
</p>

**Admission / WhatsApp:** +62 811-3650-101  
**24-hour IGD:** 0354-691016  
**Address:** Jl. Balowerti II No. 59, Kota Kediri, Jawa Timur 64121

> [!WARNING]
> In an emergency, call the IGD telephone number directly. Do not rely on a website form or an asynchronous message.

## 16 / ACTIVE STACK

<table width="100%">
<tr>
<td width="50%" valign="top">

<sub>$\color{#316FFF}{\textsf{NEXT.JS 16.3.8}}$</sub><br />
<sub>App Router, server rendering, route metadata, redirects, sitemap, and server-side integration handlers.</sub>

</td>
<td width="50%" valign="top">

<sub>$\color{#8959F6}{\textsf{REACT 19.2.8}}$</sub><br />
<sub>Server and Client Components for the public user interface and interactive experiences.</sub>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<sub>$\color{#0F887B}{\textsf{TYPESCRIPT 5.9.3}}$</sub><br />
<sub>Typed domain data, route components, and integration contracts.</sub>

</td>
<td width="50%" valign="top">

<sub>$\color{#A96C07}{\textsf{TAILWIND CSS 4.3.3}}$</sub><br />
<sub>Responsive utility styling and local design-token implementation.</sub>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<sub>$\color{#E13B17}{\textsf{NODE.JS 24}}$</sub><br />
<sub>Declared runtime range: <code>&gt;=24 &lt;25</code>.</sub>

</td>
<td width="50%" valign="top">

<sub>$\color{#E7187E}{\textsf{PNPM 11.21.0}}$</sub><br />
<sub>Package management, frozen-lockfile installation, and repository lifecycle commands.</sub>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<sub>$\color{#0C8A61}{\textsf{BIOME 2.5.7}}$</sub><br />
<sub>Linting and static code checks for source, scripts, and tests.</sub>

</td>
<td width="50%" valign="top">

<sub>$\color{#0B81B6}{\textsf{PLAYWRIGHT TEST 1.62.1}}$</sub><br />
<sub>Declared as a development dependency to support browser testing.</sub>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<sub>$\color{#0C8598}{\textsf{LUCIDE REACT 0.576.0}}$</sub><br />
<sub>Icon primitives used by the React interface.</sub>

</td>
<td width="50%" valign="top">

<sub>$\color{#697A93}{\textsf{POSTCSS / TAILWIND POSTCSS}}$</sub><br />
<sub>CSS processing and Tailwind v4 integration.</sub>

</td>
</tr>
</table>

## 17 / INSTRUMENTATION

<small><code>ACTUAL TECHNOLOGY SURFACE · RSIA MELINDA DHAI KEDIRI PORTAL</code></small>

<table width="100%">
<tr>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/01-LANGUAGES%20%26%20RUNTIMES-5B8CFF?style=flat-square" alt="Languages and runtimes" /><br />
<sub>$\color{#316FFF}{\textsf{LANGUAGES &amp; RUNTIMES}}$</sub><br />
<sub>TypeScript, JavaScript, Node.js 24, and CSS.</sub>

</td>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/02-FRONTEND%20%26%20UI-22D3EE?style=flat-square" alt="Frontend and UI" /><br />
<sub>$\color{#0C8598}{\textsf{FRONTEND &amp; UI}}$</sub><br />
<sub>Next.js App Router, React 19, Tailwind CSS v4, local React components, and Lucide React.</sub>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/03-BACKEND%20%26%20API-14B8A6?style=flat-square" alt="Backend and API" /><br />
<sub>$\color{#0F887B}{\textsf{BACKEND &amp; API}}$</sub><br />
<sub>Next.js server runtime and the Google reviews API route.</sub>

</td>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/04-AI%20%C2%B7%20ML%20%C2%B7%20AUTOMATION-8B5CF6?style=flat-square" alt="AI, ML, and automation" /><br />
<sub>$\color{#8959F6}{\textsf{AI · ML · AUTOMATION}}$</sub><br />
<sub>No AI inference or autonomous clinical automation runtime is declared in this repository.</sub>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/05-DATABASE%20%26%20STORAGE-0EA5E9?style=flat-square" alt="Database and storage" /><br />
<sub>$\color{#0B81B6}{\textsf{DATABASE &amp; STORAGE}}$</sub><br />
<sub>Local typed TypeScript content and Next.js cache behavior. No external runtime database is required by the documented baseline.</sub>

</td>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/06-DEVOPS%20%C2%B7%20CLOUD%20%C2%B7%20INFRA-F59E0B?style=flat-square" alt="DevOps, cloud, and infrastructure" /><br />
<sub>$\color{#A96C07}{\textsf{DEVOPS · CLOUD · INFRA}}$</sub><br />
<sub>Repository build scripts and a deployment dry-run utility. A verified hosting target is not established here.</sub>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/07-TESTING%20%26%20QA-10B981?style=flat-square" alt="Testing and quality assurance" /><br />
<sub>$\color{#0C8A61}{\textsf{TESTING &amp; QA}}$</sub><br />
<sub>Node test runner, data-integrity tests, route tests, Biome lint, TypeScript typecheck, Next.js build, and deploy dry-run.</sub>

</td>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/08-SECURITY%20%26%20GOVERNANCE-EB5939?style=flat-square" alt="Security and governance" /><br />
<sub>$\color{#E13B17}{\textsf{SECURITY &amp; GOVERNANCE}}$</sub><br />
<sub>Capsule-level <code>AGENTS.md</code>, <code>project.contract.json</code>, server-side environment configuration, and explicit human clinical boundaries.</sub>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/09-OBSERVABILITY-64748B?style=flat-square" alt="Observability" /><br />
<sub>$\color{#697A93}{\textsf{OBSERVABILITY}}$</sub><br />
<sub>Server console error reporting for news-feed failures. Centralized metrics and tracing are not documented.</sub>

</td>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/10-INTEGRATIONS-EC4899?style=flat-square" alt="Integrations" /><br />
<sub>$\color{#E7187E}{\textsf{INTEGRATIONS}}$</sub><br />
<sub>Google Places API, optional MelindaOS public-news feed, WhatsApp URL handoff, telephone links, and official social channels.</sub>

</td>
</tr>
</table>

## 18 / CONTRIBUTION · LICENSE · SUPPORT

### Contribution

This repository is private. Keep changes within the Melinda website capsule and follow the local engineering instructions in <code>AGENTS.md</code> and <code>project.contract.json</code>.

Recommended change sequence:

1. Inspect the relevant route, component, data module, and supporting documentation.
2. Keep public information, optional integrations, and human clinical authority separate.
3. Make a focused change. Do not add a runtime database or a parent-repository dependency unless it is needed.
4. Run lint, typecheck, tests, and build.
5. Run the deploy dry-run after a successful build.
6. Review the final diff and verify any affected public route or integration before release.

### License

The repository root has no <code>LICENSE</code> file and no explicit open-source license declaration. GitHub metadata marks the repository as private. Do not infer any public reuse rights.

### Support &amp; security reporting

- **Hospital admission / WhatsApp:** +62 811-3650-101
- **24-hour IGD:** 0354-691016
- **Institutional website:** [melinda.co.id](https://melinda.co.id)
- **Repository:** [gaffercode/Melinda](https://github.com/gaffercode/Melinda)

The repository declares no dedicated public channel for security reports. Do not publish secrets, patient information, or vulnerability details in public channels.

## 19 / VERIFICATION STATUS

The table below lists the repository evidence and what this README update verified. Updating the documentation did not run the application test suite and does not establish a production deployment.

| <sub>Surface</sub> | <sub>Status</sub> | <sub>Evidence / command</sub> | <sub>Notes</sub> |
|---|---|---|---|
| <sub>Repository contract</sub> | <sub>🟡 CONFIGURED</sub> | <sub><code>project.contract.json</code></sub> | <sub>Lifecycle commands and local HTTP smoke contract are declared.</sub> |
| <sub>Install</sub> | <sub>🟡 CONFIGURED · NOT RUN HERE</sub> | <sub><code>node scripts/pnpm.mjs install --frozen-lockfile</code></sub> | <sub>Requires Node 24 and pnpm 11.21.0.</sub> |
| <sub>Lint</sub> | <sub>🟡 CONFIGURED · NOT RUN HERE</sub> | <sub><code>node scripts/pnpm.mjs run lint</code></sub> | <sub>Biome command is declared in <code>package.json</code>.</sub> |
| <sub>Typecheck</sub> | <sub>🟡 CONFIGURED · NOT RUN HERE</sub> | <sub><code>node scripts/pnpm.mjs run typecheck</code></sub> | <sub>Runs <code>tsc --noEmit</code>.</sub> |
| <sub>Tests</sub> | <sub>🟡 CONFIGURED · NOT RUN HERE</sub> | <sub><code>node scripts/pnpm.mjs run test</code></sub> | <sub>Uses <code>node --test tests/*.test.mjs</code>.</sub> |
| <sub>Build</sub> | <sub>🟡 CONFIGURED · NOT RUN HERE</sub> | <sub><code>node scripts/pnpm.mjs run build</code></sub> | <sub>Next.js production build.</sub> |
| <sub>Deployment dry-run</sub> | <sub>🟡 CONFIGURED · NOT RUN HERE</sub> | <sub><code>node scripts/pnpm.mjs run deploy:dry-run</code></sub> | <sub>Requires <code>.next/BUILD_ID</code>; performs a narrow static artifact check.</sub> |
| <sub>Production deployment</sub> | <sub>🔴 UNVERIFIED</sub> | <sub>Environment-specific release and live HTTP smoke test</sub> | <sub>No successful production release is asserted by this README update.</sub> |
| <sub>Google Places integration</sub> | <sub>🟡 IMPLEMENTED · LIVE CONFIG UNVERIFIED</sub> | <sub><code>GET /api/google-reviews</code></sub> | <sub>Requires both Google environment variables for the live path.</sub> |
| <sub>MelindaOS news integration</sub> | <sub>🟡 IMPLEMENTED IN CODE · UPSTREAM UNVERIFIED</sub> | <sub><code>MELINDAOS_NEWS_FEED_URL</code></sub> | <sub>Upstream endpoint and production end-to-end behavior require separate verification.</sub> |
| <sub>Standalone extraction</sub> | <sub>🔴 UNVERIFIED</sub> | <sub>Empirical isolated extraction test</sub> | <sub>No extraction certification is claimed here.</sub> |

## 20 / INSTRUMENTATION

<small><code>ACTUAL TECHNOLOGY SURFACE · 10 ENGINEERING PILLARS · MONOREPO ABYSS</code></small>

<table width="100%">
<tr>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/01-LANGUAGES%20%26%20RUNTIMES-5B8CFF?style=flat-square" alt="Languages & Runtimes" />

<b><code>LANGUAGES & RUNTIMES</code></b><br />
<small>TypeScript 5.9 · Python 3.12+ · Node.js 22+ · PowerShell (pwsh) · SQL · Bash · HTML5 / CSS3</small>

</td>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/02-FRONTEND%20%26%20UI%20ENGINE-22D3EE?style=flat-square" alt="Frontend & UI Engine" />

<b><code>FRONTEND & UI ENGINE</code></b><br />
<small>Next.js (App Router) · React 18/19 · Vue 3 · Vite · Tailwind CSS · Framer Motion · Three.js (SentraVerse) · Radix UI · Sentra Design Tokens (OKLCH) · Sentra UI · Lucide · Recharts · ApexCharts · WXT (WebExtension) · Storybook · TanStack Query · Zustand</small>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/03-BACKEND%20%26%20API-14B8A6?style=flat-square" alt="Backend & API" />

<b><code>BACKEND & API</code></b><br />
<small>FastAPI · Uvicorn / Starlette · Express.js · Flask · Frappe Framework / ERPNext · Pydantic v2 · Zod</small>

</td>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/04-AI%20%C2%B7%20ML%20%C2%B7%20NLP%20%C2%B7%20VISION-8B5CF6?style=flat-square" alt="AI ML NLP Vision" />

<b><code>AI · ML · NLP · VISION</code></b><br />
<small>TensorFlow / Keras · PyTorch · Hugging Face Transformers · LangChain · LlamaIndex · OpenAI GPT-4o · Anthropic Claude · Google Gemini · Mistral AI · Tesseract.js / PyTesseract OCR · Model Context Protocol (MCP) · Assistant UI · Pandas · NumPy · BioPython · SpaCy</small>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/05-DATABASE%20%26%20STORAGE-0EA5E9?style=flat-square" alt="Database & Storage" />

<b><code>DATABASE & STORAGE</code></b><br />
<small>PostgreSQL 16+ · Prisma ORM · MongoDB & Motor · MariaDB · SQLite / LibSQL · Redis · SQLAlchemy & Alembic · Supabase · AWS S3 / Cloudflare R2 · XLSX Engine</small>

</td>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/06-DEVOPS%20%C2%B7%20CLOUD%20%C2%B7%20INFRA-F59E0B?style=flat-square" alt="DevOps Cloud Infra" />

<b><code>DEVOPS · CLOUD · INFRA</code></b><br />
<small>Docker & Docker Compose · Kubernetes (K8s) · ArgoCD (GitOps) · Terraform (IaC) · Vercel · Cloudflare Workers / Sandbox · Nginx · Git · GitHub Actions · Dependabot</small>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/07-MONOREPO%20%26%20BUILD%20TOOLS-64748B?style=flat-square" alt="Monorepo & Build Tools" />

<b><code>MONOREPO & BUILD TOOLS</code></b><br />
<small>Turborepo 2.9 · pnpm Workspaces 9.15 · Changesets · tsx & esbuild · Rollup · SWC</small>

</td>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/08-TESTING%20%26%20QA-10B981?style=flat-square" alt="Testing & QA" />

<b><code>TESTING & QA</code></b><br />
<small>Vitest & Vitest UI · Playwright (E2E) · Jest · React Testing Library · Pytest · Supertest · Axe Core A11y</small>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/09-SECURITY%20%26%20GOVERNANCE-EB5939?style=flat-square" alt="Security & Governance" />

<b><code>SECURITY & GOVERNANCE</code></b><br />
<small>Husky 9 · lint-staged · ESLint 9 (Flat Config) · Prettier 3 · Stylelint 17 · CodeQL SAST · Indonesian PHI Gate Scanner · Secret Scan Gate · App Independence Validator · CRP Healthcheck</small>

</td>
<td width="50%" valign="top">

<img src="https://img.shields.io/badge/10-MEDICAL%20%26%20HARVESTER-EC4899?style=flat-square" alt="Medical & Harvester" />

<b><code>MEDICAL & HARVESTER</code></b><br />
<small>JATS XML Parser Engine · SHA-256 Source Hasher · PDF Extraction Engine · PubMed / Europe PMC Harvester · Clinical Knowledge Registry</small>

</td>
</tr>
</table>

<p align="center">
  <b>Dedicated to Aldebaran, Aimee, Audrey, and Del — & the Indonesia Healthcare Ecosystem.</b><br />
  Sentra Artificial Intelligence · Built in the depth, deployed at the bedside.<br />
  <sub><code>// the surface is documentation. the depth is running.</code></sub>
</p>
