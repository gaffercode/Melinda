# RSIA Melinda DHAI Kediri Official Portal (`healthcare/melindasite`)

Production-grade Next.js 16 + React 19 + TypeScript + Tailwind CSS v4 hospital portal for **RSIA Melinda DHAI Kediri** (`PT. Adianda Melinda Putri Iskandar`, Jl. Balowerti II No. 59 Kota Kediri), preserving the verified 1:1 clinical layout system while serving 100% verified RSIA Melinda SSOT data and 130 local authentic hospital media assets.

## Key Modules
- **Dual-Tier Sticky Navigation & Mega-Menu**: Direct WhatsApp Admission (`+62 811-3650-101`), 24-Hour IGD & Ambulance hotline (`0354-691016`), bilingual `ID/EN` toggle, and mega-menus for Layanan Kesehatan, Pusat Unggulan, and Informasi RS.
- **11-Section Homepage**: Hero with `Temukan` (`Semua` / `Dokter` / `Layanan`) + 6 shortcut cards, Counter Bar (`25+ Tahun`, `42 Bed & NICU`, `24/7 IGD`, `11 Dokter & Klinisi`), Pusat Unggulan Ibu & Anak, Solusi Kesehatan Menyeluruh, Sambutan Direktur Utama, Pendaftaran Online & WA Admission, Educational Maternal Calculator (non-diagnostic), Artikel Edukasi Ibu & Anak, Program Unggulan, Hay Melinda Banner, and 5-Column Footer.
- **11 Confirmed Clinicians (`/cari-dokter`, `/jadwal-dokter`, `/dokter/[slug]`)**: Synced to Gaffer's 2026-11-29 sign-off and MelindaOS KB/SK records (`kb_verified`, `sk_verified`, `provisional_wa_confirm`).
- **Maternity, Facilities, Rooms & Insurance (`/nest`, `/mcu`, `/rumah-sakit`, `/bpjs`, `/tentang-kami`)**: Persalinan SC ERACS, USG 4D, M-NIPT, Rasayana, Baby Newborn Photography, Hay Melinda, 8 room classes (VIP Tulip/Rafflesia to Kelas 3 KRIS BPJS), BPJS Kesehatan, and 12 AdMedika partners.
- **Berita Melinda (`/berita`, `/berita/[slug]`)**: Public hospital news from `src/data/news.ts`, plus the MelindaOS public news feed when `MELINDAOS_NEWS_FEED_URL` is set (`docs/data.md`, News feed).
- **Fast Referral (`/rujukan-cepat`)**: One-page referral form that ends in a prefilled WhatsApp link.
- **Local EasyUI Components (`src/components/easyui/`)**: Twelve zero-dependency components, listed in `docs/easyui-component-mapping.md`.

Booking and referral forms end in a WhatsApp link. The site stores nothing they collect.

## Local Development
```bash
node scripts/pnpm.mjs install
node scripts/pnpm.mjs run dev
```
Open `http://localhost:4350`.
