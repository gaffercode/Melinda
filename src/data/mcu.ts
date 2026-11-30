// Single Source of Truth (SSOT) for RSIA Melinda DHAI Kediri Care Packages, Flagship Programs & Diagnostic Services.

export type McuCategory =
  | "Semua Layanan"
  | "Medical Check-Up (MCU)"
  | "Persalinan & Ibu-Anak"
  | "Skrining Genetik & USG"
  | "Program Unggulan"
  | "Laboratorium & Penunjang"
  | "Vaksinasi & Farmasi";

export interface McuPackage {
  slug: string;
  title: string;
  category: Exclude<McuCategory, "Semua Layanan">;
  badge?: string;
  priceDisplay: string;
  originalPriceDisplay?: string;
  hospitalAvailability: string;
  fastingRequired: boolean;
  durationEstimate: string;
  testsCount: number;
  image: string;
  summary: string;
  includedItems: string[];
  preparationNotes: string[];
}

export const MCU_CATEGORIES: readonly McuCategory[] = [
  "Semua Layanan",
  "Medical Check-Up (MCU)",
  "Persalinan & Ibu-Anak",
  "Skrining Genetik & USG",
  "Program Unggulan",
  "Laboratorium & Penunjang",
  "Vaksinasi & Farmasi",
] as const;

export const MCU_PACKAGES: readonly McuPackage[] = [
  {
    slug: "mcu-primecare-penyakit-dalam",
    title: "Melinda PrimeCare MCU — Cek Kesehatan Dewasa & EKG (Sp.PD)",
    category: "Medical Check-Up (MCU)",
    badge: "Dokter Sp.PD",
    priceDisplay: "Reservasi Jadwal via WA Admission",
    hospitalAvailability: "Poli Penyakit Dalam, Lab & Radiologi",
    fastingRequired: true,
    durationEstimate: "90 – 120 Menit",
    testsCount: 8,
    image: "/media/facilities/coe-mcu-penyakit-dalam-v2.webp",
    summary:
      "Pemeriksaan kesehatan menyeluruh untuk mendeteksi dini gula darah, kolesterol, tekanan darah, jantung, hati, dan ginjal bersama dr. Al Imroatus Sholihah, Sp.PD.",
    includedItems: [
      "Pemeriksaan fisik & konsultasi hasil bersama dr. Al Imroatus Sholihah, Sp.PD",
      "Rekam jantung (EKG) & foto rontgen dada",
      "Cek gula darah puasa, 2 jam setelah makan & HbA1c",
      "Cek kolesterol lengkap (LDL, HDL, Trigliserida) & asam urat",
      "Cek fungsi hati (SGOT, SGPT) & fungsi ginjal",
      "Cek darah lengkap & tes urine",
      "Saran pola makan dan tindak lanjut medis yang jelas",
      "Opsi antar obat atau suplemen ke rumah via Hay Melinda",
    ],
    preparationNotes: [
      "Puasa makan 8–10 jam sebelum cek darah pagi hari (air putih tetap boleh diminum).",
      "Konfirmasi jadwal melalui WhatsApp Admission (+62 811-3650-101) minimal H-1.",
      "Bawa daftar obat rutin dan hasil cek lab lama jika ada.",
    ],
  },
  {
    slug: "mcu-prakonsepsi-komorbid-maternal",
    title: "Melinda Maternal-Safe & Couple MCU — Skrining Pra-Hamil",
    category: "Medical Check-Up (MCU)",
    badge: "Sp.PD × Sp.OG",
    priceDisplay: "Info Paket via WA Admission",
    hospitalAvailability: "Poli Penyakit Dalam & Poli Kandungan",
    fastingRequired: true,
    durationEstimate: "60 – 90 Menit",
    testsCount: 6,
    image: "/media/facilities/coe-mcu-penyakit-dalam-v2.webp",
    summary:
      "Cek kesehatan pasangan sebelum program hamil serta pendampingan ibu dengan riwayat darah tinggi, diabetes, anemia, atau tiroid.",
    includedItems: [
      "Konsultasi bersama dr. Al Imroatus Sholihah, Sp.PD",
      "Cek darah lengkap, status anemia, golongan darah & Rhesus",
      "Cek gula darah & tekanan darah",
      "Pemeriksaan tiroid sesuai kebutuhan medis",
      "Tes urine lengkap",
      "Rencana pendampingan bersama dokter kandungan RSIA Melinda",
    ],
    preparationNotes: [
      "Puasa 8–10 jam jika paket mencakup cek gula darah puasa dan kolesterol.",
      "Cocok bagi pasangan yang merencanakan kehamilan sehat.",
    ],
  },
  {
    slug: "persalinan-nyaman-eracs-dan-normal",
    title: "Layanan Persalinan SC ERACS & Normal 24 Jam",
    category: "Persalinan & Ibu-Anak",
    badge: "Unggulan Ibu-Anak",
    priceDisplay: "Info Kelas Kamar via WA",
    hospitalAvailability: "Kamar VIP – Kelas 3 KRIS",
    fastingRequired: false,
    durationEstimate: "Rawat Inap Terpadu",
    testsCount: 7,
    image: "/media/facilities/eracs.webp",
    summary:
      "Persalinan normal 24 jam maupun operasi sesar metode ERACS bersama dokter kandungan, dokter anestesi, dan dokter anak agar ibu lebih nyaman dan cepat pulih.",
    includedItems: [
      "Persalinan oleh dokter spesialis kandungan & bidan",
      "Pembiusan metode ERACS bersama dr. Hanifah Ratih, Sp.An-KIC",
      "Pemeriksaan bayi baru lahir oleh dokter spesialis anak",
      "Pilihan kamar VIP Tulip, Rafflesia, Kelas 1–2, hingga Kelas 3 KRIS",
      "Inisiasi Menyusu Dini (IMD) & rawat gabung ibu-bayi",
      "Menu gizi pemulihan pasca-melahirkan Rasayana",
      "Menerima pasien umum, asuransi AdMedika & BPJS Kesehatan",
    ],
    preparationNotes: [
      "Diskusikan rencana persalinan bersama dokter kandungan sejak trimester 3.",
      "Bawa KTP, Kartu Keluarga, Buku KIA, serta kartu asuransi atau BPJS.",
      "Hubungi WA Admission (+62 811-3650-101) untuk estimasi biaya per kelas kamar.",
    ],
  },
  {
    slug: "skrining-genetik-m-nipt-hpv",
    title: "Tes Skrining M-NIPT & HPV DNA",
    category: "Skrining Genetik & USG",
    badge: "Usia Hamil ≥10 Minggu",
    priceDisplay: "Info Tarif via WA Admission",
    hospitalAvailability: "Poli Kandungan & Laboratorium",
    fastingRequired: false,
    durationEstimate: "30 – 45 Menit",
    testsCount: 5,
    image: "/media/facilities/program-nipt.webp",
    summary:
      "Deteksi dini risiko kelainan kromosom janin (Down, Edwards, Patau) cukup lewat sampel darah lengan ibu mulai usia hamil 10 minggu, aman tanpa menyentuh kantung ketuban.",
    includedItems: [
      "Konsultasi dan cek usia kehamilan lewat USG bersama dokter kandungan",
      "Pengambilan sampel darah lengan ibu yang aman bagi janin",
      "Cek risiko Trisomi 21, Trisomi 18 & Trisomi 13",
      "Pilihan tes HPV DNA untuk deteksi dini kanker leher rahim",
      "Penjelasan hasil secara jelas oleh dokter penanggung jawab",
    ],
    preparationNotes: [
      "Tidak perlu puasa sebelum pengambilan darah M-NIPT.",
      "Dapat dilakukan mulai usia kehamilan 10 minggu.",
    ],
  },
  {
    slug: "usg-4d-dan-fetomaternal",
    title: "Pemeriksaan USG 2D/3D/4D & Cek Pertumbuhan Janin",
    category: "Skrining Genetik & USG",
    badge: "Senin – Minggu",
    priceDisplay: "Reservasi via WA Admission",
    hospitalAvailability: "Poli Kandungan, Saturday & Private Clinic",
    fastingRequired: false,
    durationEstimate: "30 – 45 Menit",
    testsCount: 6,
    image: "/media/facilities/usg-4d.webp",
    summary:
      "Pemeriksaan USG untuk melihat pertumbuhan, detak jantung, wajah 4D, aliran darah plasenta, dan jumlah cairan ketuban secara jelas.",
    includedItems: [
      "Cek ukuran janin, detak jantung & perkiraan berat badan bayi",
      "Skrining kelengkapan organ janin",
      "Tampilan wajah dan gerak janin dengan USG 3D/4D",
      "Cek posisi plasenta & aliran darah tali pusat",
      "Tersedia USG transvaginal & rekam jantung janin (CTG)",
      "Penjelasan langsung oleh dokter spesialis kandungan",
    ],
    preparationNotes: [
      "Tidak perlu puasa; cukup bawa Buku KIA dan hasil USG sebelumnya.",
      "Usia kehamilan 24–32 minggu biasanya paling jelas untuk melihat wajah bayi di USG 4D.",
    ],
  },
  {
    slug: "saturday-clinic-poli-obgyn-sabtu",
    title: "Saturday Clinic — Poli Kandungan Hari Sabtu",
    category: "Program Unggulan",
    badge: "Akhir Pekan",
    priceDisplay: "Sabtu 10.00 WIB – selesai",
    hospitalAvailability: "Poli Kandungan RSIA Melinda DHAI",
    fastingRequired: false,
    durationEstimate: "Reservasi H-1 Dianjurkan",
    testsCount: 4,
    image: "/media/facilities/program-saturday-clinic.webp",
    summary:
      "Jadwal kontrol kehamilan, USG, dan konsultasi kandungan bersama dr. Boyong Baskoro, Sp.OG setiap Sabtu pagi—praktis bagi pasangan bekerja.",
    includedItems: [
      "Konsultasi langsung bersama dr. Boyong Baskoro, Sp.OG",
      "Pemeriksaan USG kehamilan atau kandungan di ruang yang sama",
      "Akses laboratorium penunjang bila diperlukan",
      "Pilihan antar obat ke rumah via Hay Melinda",
    ],
    preparationNotes: [
      "Konfirmasi kuota via WA Admission (+62 811-3650-101) maksimal H-1.",
      "Cukup membawa KTP dan Buku KIA.",
    ],
  },
  {
    slug: "hay-melinda-antar-obat",
    title: "Hay Melinda — Layanan Antar Obat ke Rumah",
    category: "Vaksinasi & Farmasi",
    badge: "Tanpa Antre Apotek",
    priceDisplay: "Konfirmasi Area via WA",
    hospitalAvailability: "Instalasi Farmasi RSIA Melinda DHAI",
    fastingRequired: false,
    durationEstimate: "Diantar Langsung",
    testsCount: 4,
    image: "/media/archive/hay-melinda-fix-awv9vjlbx0h907kw.webp",
    summary:
      "Seusai periksa, ibu dan anak bisa langsung pulang beristirahat. Obat resep diperiksa apoteker dan diantar tersegel langsung ke rumah.",
    includedItems: [
      "Pengecekan ganda ketepatan obat dan dosis oleh apoteker",
      "Kemasan tersegel rapi untuk obat sirup, puyer & vitamin",
      "Aturan pakai jelas dan bisa tanya apoteker lewat WhatsApp",
      "Pengantaran kurir ke area jangkauan Kota & Kabupaten Kediri",
    ],
    preparationNotes: [
      "Sampaikan ke petugas kasir atau farmasi bahwa Anda ingin memakai Hay Melinda.",
      "Pastikan alamat lengkap dan nomor WhatsApp penerima aktif.",
    ],
  },
  {
    slug: "baby-newborn-photography",
    title: "Baby Newborn Photography — Foto Bayi Steril di RS",
    category: "Persalinan & Ibu-Anak",
    badge: "Usia 5–14 Hari",
    priceDisplay: "Reservasi via WA Admission",
    hospitalAvailability: "Ruang Ramah Bayi RSIA Melinda DHAI",
    fastingRequired: false,
    durationEstimate: "Mengikuti Waktu Tidur Bayi",
    testsCount: 4,
    image: "/media/facilities/program-baby-newborn.webp",
    summary:
      "Abadikan momen hari-hari pertama si kecil di lingkungan rumah sakit yang hangat, bersih, dan menggunakan properti kain lembut steril.",
    includedItems: [
      "Pilihan 3 tema: Classic Pure, Themed Sets, atau Family Bonding",
      "Seluruh kain dan aksesori dicuci detergen khusus bayi & disterilkan",
      "Ruangan hangat dengan jeda menyusui yang santai",
      "File foto digital hasil suntingan warna natural lembut",
    ],
    preparationNotes: [
      "Usia paling ideal untuk pemotretan bayi baru lahir adalah 5–14 hari.",
      "Bisa dipesan sejak trimester 3 atau saat perawatan persalinan.",
    ],
  },
  {
    slug: "program-nutrisi-rasayana",
    title: "Rasayana — Menu Gizi Pemulihan Ibu Pasca-Melahirkan",
    category: "Persalinan & Ibu-Anak",
    badge: "Ahli Gizi & Koki RS",
    priceDisplay: "Tersedia Selama Rawat Inap",
    hospitalAvailability: "Instalasi Gizi RSIA Melinda DHAI",
    fastingRequired: false,
    durationEstimate: "Selama Masa Rawat Inap",
    testsCount: 4,
    image: "/media/facilities/program-rasayana.webp",
    summary:
      "Menu makanan hangat berbahan segar yang dirancang ahli gizi dan koki RSIA Melinda untuk membantu pemulihan luka persalinan dan kelancaran ASI.",
    includedItems: [
      "Penyesuaian porsi kalori menyusui dan catatan alergi ibu",
      "Olahan bahan segar dengan rempah hangat yang ramah pencernaan",
      "Tinggi protein untuk mempercepat pemulihan persalinan normal & sesar",
      "Panduan pola makan sehat yang mudah diteruskan di rumah",
    ],
    preparationNotes: [
      "Informasikan kepada perawat atau ahli gizi bila ibu memiliki alergi makanan tertentu.",
    ],
  },
  {
    slug: "vaksinasi-anak-idai-dan-ibu-hamil",
    title: "Imunisasi Lengkap Anak & Vaksin Ibu Hamil",
    category: "Vaksinasi & Farmasi",
    badge: "Sesuai Jadwal IDAI",
    priceDisplay: "Cek Stok Vaksin via WA",
    hospitalAvailability: "Poli Anak & Poli Kandungan",
    fastingRequired: false,
    durationEstimate: "30 – 45 Menit",
    testsCount: 6,
    image: "/media/facilities/tumbuh-kembang.webp",
    summary:
      "Imunisasi bayi dan anak lengkap sesuai jadwal IDAI, ditambah vaksin Tdap dan Influenza bagi ibu hamil untuk melindungi bayi sejak lahir.",
    includedItems: [
      "Pemeriksaan kesehatan anak sebelum vaksinasi",
      "Vaksin dasar anak: HB0, BCG, Polio, Pentabio/Hexaxim, PCV, Rotavirus, MR",
      "Vaksin lanjutan: Influenza, JE, Tifoid & HPV",
      "Vaksin Tdap (minggu 27–36) & Influenza untuk ibu hamil",
      "Penyimpanan vaksin berstandar suhu dingin rumah sakit",
      "Pencatatan lengkap di Buku KIA",
    ],
    preparationNotes: [
      "Konfirmasi ketersediaan jenis vaksin lewat WA Admission sebelum datang.",
      "Bawa Buku KIA atau catatan imunisasi sebelumnya.",
    ],
  },
  {
    slug: "laboratorium-pk-dan-radiologi-24-jam",
    title: "Laboratorium Klinik, EKG & Radiologi 24 Jam",
    category: "Laboratorium & Penunjang",
    badge: "Buka 24 Jam",
    priceDisplay: "Rawat Jalan & Rawat Inap",
    hospitalAvailability: "Instalasi Lab & Radiologi",
    fastingRequired: true,
    durationEstimate: "30 – 60 Menit",
    testsCount: 6,
    image: "/media/facilities/hospital-galeri-4.webp",
    summary:
      "Pemeriksaan darah, urine, rekam jantung EKG, dan foto rontgen dewasa maupun bayi (Babygram) yang melayani 24 jam setiap hari.",
    includedItems: [
      "Cek darah lengkap, golongan darah & pemeriksaan anemia ibu hamil",
      "Cek gula darah puasa, 2 jam setelah makan & HbA1c",
      "Cek fungsi hati, fungsi ginjal & elektrolit",
      "Tes urine & feses",
      "Foto rontgen dada, perut & rontgen khusus bayi (Babygram)",
      "Rekam jantung (EKG)",
    ],
    preparationNotes: [
      "Puasa 8–10 jam hanya diperlukan untuk cek gula darah puasa dan kolesterol.",
      "Cek darah rutin ibu hamil dan tes urine tidak perlu puasa.",
    ],
  },
  {
    slug: "melinda-voyage-outreach",
    title: "Melinda Voyage — Pemeriksaan USG Bergerak Kediri Raya",
    category: "Program Unggulan",
    badge: "Layanan Komunitas",
    priceDisplay: "Gratis (Peserta Mitra)",
    hospitalAvailability: "Puskesmas, Bidan & Komunitas Kediri Raya",
    fastingRequired: false,
    durationEstimate: "Kunjungan Terjadwal",
    testsCount: 4,
    image: "/media/facilities/program-voyage.webp",
    summary:
      "Program kunjungan dokter kandungan RSIA Melinda membawa alat USG portabel ke puskesmas dan komunitas agar ibu hamil di pelosok mendapat deteksi dini.",
    includedItems: [
      "Pemeriksaan USG langsung oleh dokter spesialis kandungan",
      "Deteksi dini posisi janin, plasenta & pertumbuhan bayi",
      "Cek tekanan darah & edukasi tanda bahaya kehamilan",
      "Koordinasi rujukan langsung bersama bidan dan puskesmas mitra",
    ],
    preparationNotes: [
      "Puskesmas atau bidan koordinator dapat menghubungi Humas RSIA Melinda untuk jadwal kunjungan.",
    ],
  },
  {
    slug: "pelatihan-usg-klinis",
    title: "Pelatihan USG Dasar bagi Dokter Umum & Bidan",
    category: "Program Unggulan",
    badge: "70% Praktik Langsung",
    priceDisplay: "Daftar per Angkatan via WA",
    hospitalAvailability: "RSIA Melinda DHAI Kediri",
    fastingRequired: false,
    durationEstimate: "Kelas Kelompok Kecil",
    testsCount: 4,
    image: "/media/facilities/program-pelatihan-usg.webp",
    summary:
      "Kelas praktik USG kehamilan dasar bagi dokter umum dan bidan dengan 70% latihan langsung di bawah bimbingan dokter spesialis kandungan RSIA Melinda.",
    includedItems: [
      "Pengenalan mesin USG dan teknik dasar penggunaan probe",
      "70% praktik langsung pada simulator dan pasien model",
      "Pemeriksaan kehamilan awal, detak jantung & posisi janin",
      "Panduan keselamatan pemeriksaan dan alur rujukan",
    ],
    preparationNotes: [
      "Terbuka untuk dokter umum dan bidan faskes tingkat pertama; hubungi WA Admission untuk jadwal kelas berikutnya.",
    ],
  },
];

export function getMcuBySlug(slug: string): McuPackage | undefined {
  return MCU_PACKAGES.find((item) => item.slug === slug);
}
