# Data Model — `healthcare/melindasite`

All datasets live in `src/data/` as strongly typed TypeScript modules sourced from `melindaos` and Gaffer's 2026-11-29 sign-off:
- `hospitals.ts`: Official metadata of RSIA Melinda DHAI Kediri (`PT. Adianda Melinda Putri Iskandar`, WA `+62 811-3650-101`, IGD `0354-691016`, Jl. Balowerti II No. 59 Kota Kediri), 4 clinical campus units, 8 inpatient room classes (`VIP Tulip` to `Kelas 3 Aster KRIS` + `Neonatus & NICU`), 5 history milestones (`2001–Present`), and Gaffer-confirmed leadership.
- `doctors.ts`: Exact 11 confirmed clinicians across OBGYN, Anak, Penyakit Dalam, Laktasi, Anestesi KIC, Poli Umum, and IGD 24 Jam with `kb_verified` / `sk_verified` / `provisional_wa_confirm` badges.
- `coe.ts`: 8 clinical Centers of Excellence & units of RSIA Melinda DHAI.
- `mcu.ts`: 13 clinical care packages & flagship programs (PrimeCare MCU, Maternal-Safe & Couple MCU, SC ERACS, M-NIPT, USG 4D, Saturday Clinic, Hay Melinda, Baby Newborn Photography, Rasayana, Vaccination, Lab/Radiology, Melinda Voyage, Pelatihan USG).
- `articles.ts`: 6 doctor-reviewed maternal-child articles, leadership/family commitment stories, 12 AdMedika insurance partners, and institutional FAQs.
- `news.ts`: 4 Berita Melinda items shown on `/berita`.
- `reviews.ts`: Curated patient reviews, the fallback of `/api/google-reviews`.

## News feed
`/berita` and `/berita/[slug]` read `getNews()` in `src/lib/news.ts`. When `MELINDAOS_NEWS_FEED_URL` is set, the server fetches the MelindaOS public feed (contract public-news v1, validated by `src/lib/news-feed.ts`) and shows its items before the local `news.ts` items; a feed item replaces a local item with the same slug. When the variable is unset, only the local list is shown. Pages revalidate every 300 seconds. If the feed cannot be read, the two news routes keep their last good render and the homepage shows the local list.
