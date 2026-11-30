// Single Source of Truth (SSOT) for RSIA Melinda DHAI Kediri Medical Articles, Family Stories, Insurance Partners & FAQs.

export interface HealthArticleSection {
  id: string;
  heading: string;
  body: string[];
}

export interface HealthArticle {
  slug: string;
  title: string;
  category:
    | "Panduan Kehamilan"
    | "Keselamatan Maternal"
    | "Genetika & M-NIPT"
    | "Imunisasi & Anak"
    | "Persalinan & Laktasi"
    | "Inovasi Layanan";
  publishedDate: string;
  readMinutes: number;
  heroImage: string;
  reviewerDoctorSlug: string;
  reviewerDoctorName: string;
  reviewerSpecialty: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: HealthArticleSection[];
}

export interface PatientStory {
  slug: string;
  patientName: string;
  ageLabel: string;
  city: string;
  coeSlug: string;
  coeLabel: string;
  hospitalName: string;
  doctorName: string;
  headline: string;
  quote: string;
  summary: string;
}

export interface InsurancePartnerDetail {
  name: string;
  code: string;
  ri: boolean;
  rj: boolean;
  via: "AdMedika";
}

export const HEALTH_ARTICLES: readonly HealthArticle[] = [
  {
    slug: "9-bulan-yang-menakjubkan",
    title: "9 Bulan yang Menakjubkan: Panduan Kehamilan Minggu demi Minggu",
    category: "Panduan Kehamilan",
    publishedDate: "Diperbarui November 2026",
    readMinutes: 5,
    heroImage: "/media/blog/blog-9-bulan.webp",
    reviewerDoctorSlug: "dibya-arfianda",
    reviewerDoctorName: "dr. Dibya Arfianda, Sp.OG., M.Ked.Klin.",
    reviewerSpecialty: "Spesialis Kandungan • Ketua Komite Medik",
    excerpt:
      "Ringkasan perkembangan ibu dan bayi selama 40 minggu: mulai dari asam folat di trimester awal, USG trimester kedua, hingga persiapan melahirkan.",
    keyTakeaways: [
      "Kehamilan berlangsung sekitar 40 minggu, dibagi menjadi Trimester 1 (0–12 mgg), Trimester 2 (13–27 mgg), dan Trimester 3 (28–40 mgg).",
      "Asam folat penting pada 12 minggu pertama untuk membantu pembentukan otak dan saraf janin.",
      "Menghitung gerak bayi di Trimester 3 membantu memantau kondisi bayi sebelum persalinan.",
    ],
    sections: [
      {
        id: "trimester-1",
        heading: "Trimester 1 (Minggu 1–12): Pembentukan Awal & Asam Folat",
        body: [
          "Pada 12 minggu pertama, jantung, otak, dan organ dasar janin mulai terbentuk. Ibu biasanya merasakan mudah lelah atau mual di pagi hari akibat perubahan hormon.",
          "Konsumsi asam folat sesuai anjuran dokter kandungan sangat penting di fase ini. USG awal membantu memastikan kehamilan berkembang baik dan menentukan perkiraan tanggal lahir.",
        ],
      },
      {
        id: "trimester-2",
        heading: "Trimester 2 (Minggu 13–27): Fase Nyaman & Gerakan Pertama",
        body: [
          "Di trimester kedua, mual umumnya berkurang dan selera makan membaik. Sekitar minggu ke-18 hingga ke-22, ibu mulai merasakan tendangan pertama si kecil.",
          "Ini waktu yang baik untuk pemeriksaan USG guna melihat kelengkapan organ bayi, jumlah air ketuban, dan letak plasenta.",
        ],
      },
      {
        id: "trimester-3",
        heading: "Trimester 3 (Minggu 28–40): Hitung Gerak Bayi & Persiapan Lahiran",
        body: [
          "Pada tiga bulan terakhir, biasakan menghitung gerak bayi setiap hari dan kenali tanda kontraksi persalinan asli.",
          "Diskusikan rencana persalinan bersama dokter kandungan di RSIA Melinda DHAI—baik persalinan normal maupun operasi sesar ERACS bila diperlukan secara medis.",
        ],
      },
    ],
  },
  {
    slug: "red-flag-pada-kehamilan",
    title: "Tanda Bahaya Kehamilan yang Harus Segera Diperiksa ke IGD 24 Jam",
    category: "Keselamatan Maternal",
    publishedDate: "Diperbarui November 2026",
    readMinutes: 5,
    heroImage: "/media/blog/blog-red-flag.webp",
    reviewerDoctorSlug: "dibya-arfianda",
    reviewerDoctorName: "dr. Dibya Arfianda, Sp.OG., M.Ked.Klin.",
    reviewerSpecialty: "Spesialis Kandungan",
    excerpt:
      "Kenali tanda bahaya saat hamil seperti perdarahan, sakit kepala hebat dengan pandangan kabur, ketuban merembes, atau gerak bayi berkurang agar segera ditangani.",
    keyTakeaways: [
      "Perdarahan dari jalan lahir pada trimester 2–3 sekecil apa pun perlu segera diperiksa ke rumah sakit.",
      "Sakit kepala hebat, pandangan kabur, atau nyeri ulu hati disertai tekanan darah tinggi bisa menandakan preeklampsia.",
      "IGD 24 Jam RSIA Melinda DHAI (0354-691016) siap memeriksa ibu hamil kapan saja.",
    ],
    sections: [
      {
        id: "perdarahan-plasenta",
        heading: "1. Perdarahan dari Jalan Lahir",
        body: [
          "Keluarnya darah segar atau bergumpal—terutama di trimester kedua dan ketiga—tidak boleh ditunggu berhenti sendiri di rumah.",
          "Segera ke IGD agar dokter dapat memeriksa kondisi plasenta dan memastikan suplai oksigen bayi tetap aman.",
        ],
      },
      {
        id: "preeklampsia-hipertensi",
        heading: "2. Sakit Kepala Hebat & Tekanan Darah Melonjak",
        body: [
          "Waspadai sakit kepala berat yang tidak hilang dengan istirahat, mata berkunang-kunang, nyeri tajam di ulu hati, atau bengkak mendadak di wajah dan tangan.",
          "Penanganan cepat di IGD membantu menjaga keselamatan ibu dan bayi dari komplikasi kejang kehamilan.",
        ],
      },
      {
        id: "ketuban-dan-gerak-janin",
        heading: "3. Ketuban Merembes, Demam Tinggi & Gerak Bayi Melemah",
        body: [
          "Jika air ketuban merembes sebelum waktunya atau gerak bayi terasa jauh berkurang (kurang dari 10 gerakan dalam 2 jam), segera periksakan ke IGD 24 Jam RSIA Melinda DHAI untuk cek detak jantung janin (CTG).",
        ],
      },
    ],
  },
  {
    slug: "memahami-kelainan-kromosom-pada-anak",
    title: "Mengenal Kelainan Kromosom & Manfaat Tes Skrining M-NIPT",
    category: "Genetika & M-NIPT",
    publishedDate: "Diperbarui November 2026",
    readMinutes: 5,
    heroImage: "/media/blog/blog-nipt.webp",
    reviewerDoctorSlug: "boyong-baskoro",
    reviewerDoctorName: "dr. Boyong Baskoro, Sp.OG",
    reviewerSpecialty: "Spesialis Kandungan",
    excerpt:
      "Penjelasan sederhana tentang Trisomi 21 (Down), 18, dan 13, serta bagaimana tes darah lengan ibu M-NIPT membantu pemeriksaan sejak usia hamil 10 minggu.",
    keyTakeaways: [
      "Kelainan kromosom seperti Sindrom Down terjadi akibat perubahan jumlah kromosom sejak awal pembuahan.",
      "Tes M-NIPT cukup mengambil sampel darah lengan ibu mulai usia hamil 10 minggu sehingga aman bagi janin.",
      "Hasil skrining dijelaskan langsung oleh dokter kandungan untuk langkah pemantauan terbaik.",
    ],
    sections: [
      {
        id: "mengenal-kromosom",
        heading: "Apa Itu Perubahan Jumlah Kromosom?",
        body: [
          "Setiap orang umumnya memiliki 23 pasang kromosom. Terkadang saat pembuahan terbentuk salinan ekstra pada kromosom tertentu, seperti pada Sindrom Down (Trisomi 21), Edwards (Trisomi 18), atau Patau (Trisomi 13).",
          "Kondisi ini bisa terjadi pada siapa saja meski tanpa riwayat keluarga, dan peluangnya meningkat pada kehamilan usia 35 tahun ke atas.",
        ],
      },
      {
        id: "keunggulan-m-nipt",
        heading: "Mengapa Memilih Tes Darah M-NIPT?",
        body: [
          "Tes M-NIPT di RSIA Melinda DHAI hanya membutuhkan sampel darah dari lengan ibu tanpa menyentuh kantung ketuban, sehingga aman dan nyaman.",
          "Mengetahui hasil lebih awal sejak trimester pertama membantu orang tua lebih tenang dalam menyiapkan perawatan kehamilan.",
        ],
      },
    ],
  },
  {
    slug: "jadwal-pemeriksaan-anc-dan-vaksinasi-ibu-hamil",
    title: "Jadwal Kontrol Kehamilan, Vaksin Ibu Hamil & Imunisasi Anak",
    category: "Imunisasi & Anak",
    publishedDate: "Diperbarui November 2026",
    readMinutes: 4,
    heroImage: "/media/blog/blog-imunisasi.webp",
    reviewerDoctorSlug: "hidayati-utami-dewi",
    reviewerDoctorName: "dr. Hidayati Utami Dewi, Sp.A",
    reviewerSpecialty: "Spesialis Anak",
    excerpt:
      "Panduan ringkas jadwal kontrol rutin kehamilan, vaksin Tdap dan Influenza bagi ibu hamil, hingga imunisasi dasar bayi sesuai jadwal IDAI.",
    keyTakeaways: [
      "Kontrol kehamilan minimal 6 kali membantu mendeteksi dini anemia, darah tinggi, dan pertumbuhan janin.",
      "Vaksin Tdap di usia hamil 27–36 minggu memberi perlindungan awal bagi bayi baru lahir dari batuk rejan.",
      "Setelah lahir, lanjutkan imunisasi dasar anak lengkap di Poli Anak sesuai jadwal IDAI.",
    ],
    sections: [
      {
        id: "peta-anc",
        heading: "Minimal 6 Kali Kontrol Selama Kehamilan",
        body: [
          "Kontrol rutin memastikan tekanan darah ibu, kadar Hb, berat badan, dan pertumbuhan bayi selalu terpantau sejak trimester pertama hingga menjelang lahiran.",
        ],
      },
      {
        id: "jendela-tdap-dan-idai",
        heading: "Vaksin Ibu Hamil & Imunisasi Dasar Bayi",
        body: [
          "Pemberian vaksin Tdap pada minggu 27–36 dan vaksin Influenza membantu menyalurkan daya tahan tubuh ke bayi sebelum ia cukup umur menerima imunisasi lengkap di Poli Anak RSIA Melinda DHAI.",
        ],
      },
    ],
  },
  {
    slug: "mengenal-persalinan-eracs-dan-laktasi-dini",
    title: "Mengenal Operasi Sesar Metode ERACS & Pendampingan Menyusui",
    category: "Persalinan & Laktasi",
    publishedDate: "Diperbarui November 2026",
    readMinutes: 4,
    heroImage: "/media/blog/blog-eracs-laktasi.webp",
    reviewerDoctorSlug: "hanifah-anestesi",
    reviewerDoctorName: "dr. Hanifah Ratih, Sp.An-KIC",
    reviewerSpecialty: "Spesialis Anestesi Konsultan Intensif",
    excerpt:
      "Bagaimana metode operasi sesar ERACS membantu ibu merasa lebih nyaman, minim mual, cepat pulih, dan bisa segera memeluk serta menyusui bayi.",
    keyTakeaways: [
      "Persiapan sebelum operasi lebih nyaman dan dosis obat bius terukur untuk mengurangi rasa mual serta nyeri.",
      "Ibu dapat duduk dan bergerak lebih cepat sehingga lebih mudah menyusui si kecil.",
      "Didukung konselor laktasi dan sajian menu pemulihan Rasayana selama rawat inap.",
    ],
    sections: [
      {
        id: "protokol-eracs",
        heading: "Apa yang Membuat Metode ERACS Lebih Nyaman?",
        body: [
          "Metode ERACS menggabungkan puasa yang lebih singkat sebelum operasi, pembiusan spinal dosis terukur, ruang operasi yang hangat, serta obat pereda nyeri berlapis.",
          "Hasilnya, ibu merasa lebih segar setelah operasi dan bisa lebih cepat berinteraksi serta menyusui bayi dengan pendampingan bidan dan konselor laktasi.",
        ],
      },
    ],
  },
  {
    slug: "ekosistem-kesehatan-ibu-anak-sentra-kediri",
    title: "Layanan Modern & Hangat Seperti Keluarga di RSIA Melinda DHAI Kediri",
    category: "Inovasi Layanan",
    publishedDate: "Diperbarui November 2026",
    readMinutes: 4,
    heroImage: "/media/blog/blog-inovasi-sentra.webp",
    reviewerDoctorSlug: "dibya-arfianda",
    reviewerDoctorName: "dr. Dibya Arfianda, Sp.OG., M.Ked.Klin.",
    reviewerSpecialty: "Ketua Komite Medik RSIA Melinda DHAI Kediri",
    excerpt:
      "Menggabungkan pengalaman lebih dari 25 tahun sejak 2001 dengan akreditasi LARS, antar obat Hay Melinda, dan sistem digital Sentra agar pasien lebih nyaman.",
    keyTakeaways: [
      "Sistem digital dirintis untuk merapikan administrasi sehingga waktu dokter dan perawat terfokus ke pasien.",
      "Keputusan perawatan tetap sepenuhnya di tangan dokter dan tenaga medis profesional.",
      "Menyatu dari layanan komunitas Melinda Voyage, poliklinik, antar obat Hay Melinda, hingga IGD 24 jam.",
    ],
    sections: [
      {
        id: "teknologi-dan-empati",
        heading: "Teknologi untuk Memudahkan, Kehangatan Tetap Utama",
        body: [
          "Di RSIA Melinda DHAI Kediri, sistem digital dirancang untuk mempercepat pendaftaran, memastikan ketepatan layanan, dan memudahkan pasien hingga obat tiba di rumah tanpa mengurangi kehangatan pelayanan.",
        ],
      },
    ],
  },
] as const;

export const PATIENT_STORIES: readonly PatientStory[] = [
  {
    slug: "sambutan-direktur-utama-rsia-melinda-dhai",
    patientName: "dr. Ferdi Iskandar, S.H., M.Kn., C.L.M., CMCD",
    ageLabel: "Direktur Utama RSIA Melinda DHAI Kediri (2016–sekarang)",
    city: "Kota Kediri",
    coeSlug: "ibu-dan-anak",
    coeLabel: "Sambutan Direktur Utama",
    hospitalName: "RSIA Melinda DHAI Kediri",
    doctorName: "Manajemen & Tim Medis Terakreditasi LARS",
    headline: "Selamat datang di situs resmi RSIA Melinda DHAI Kediri.",
    quote:
      "Sejak 2001, RSIA Melinda DHAI Kediri melayani ibu, bayi baru lahir, dan keluarga. Tim kami mengutamakan keselamatan dan kenyamanan pasien, dengan dukungan fasilitas kesehatan dan teknologi digital.",
    summary:
      "Pelayanan kami didukung oleh staf, dokter, perawat, bidan, dan tenaga pendukung medis di RSIA Melinda DHAI Kediri. Terima kasih telah mempercayakan RSIA Melinda DHAI Kediri sebagai mitra kesehatan keluarga Anda.",
  },
  {
    slug: "komitmen-komite-medik-keselamatan-ibu-anak",
    patientName: "dr. Dibya Arfianda, Sp.OG., M.Ked.Klin.",
    ageLabel: "Komisaris & Ketua Komite Medik RSIA Melinda DHAI",
    city: "Kota Kediri",
    coeSlug: "obgyn-fetomaternal",
    coeLabel: "Komite Medik",
    hospitalName: "RSIA Melinda DHAI Kediri",
    doctorName: "11 Dokter & Klinisi RSIA Melinda",
    headline: "Satu Tim untuk Keselamatan dan Kenyamanan Keluarga Pasien",
    quote:
      "Komisaris dan Manajemen bergerak sebagai satu tim untuk menciptakan pelayanan berkelanjutan bagi seluruh keluarga pasien.",
    summary:
      "Seluruh layanan kebidanan, anak, anestesi ERACS, penyakit dalam, dan IGD 24 jam dijalankan sesuai standar keselamatan akreditasi LARS.",
  },
  {
    slug: "pendampingan-menyeluruh-kehamilan-hingga-laktasi",
    patientName: "Keluarga Ibu & Buah Hati Kediri Raya",
    ageLabel: "Pendampingan Kehamilan, Persalinan & Menyusui",
    city: "Kediri Raya",
    coeSlug: "laktasi-nutrisi",
    coeLabel: "Keluarga Melinda",
    hospitalName: "RSIA Melinda DHAI Kediri",
    doctorName: "Tim Dokter, Bidan & Konselor Laktasi",
    headline: "Ditemani Sejak Kontrol Pertama Hingga Pulang Bersama Buah Hati",
    quote:
      "Mulai dari jadwal Saturday Clinic di hari Sabtu, pemulihan nyaman dengan menu hangat Rasayana, hingga antar obat Hay Melinda yang menghemat waktu istirahat di rumah.",
    summary:
      "Kami mendampingi ayah, ibu, dan buah hati secara hangat dari masa kehamilan, persalinan, menyusui, hingga tumbuh kembang anak.",
  },
] as const;

export const ADMEDIKA_PARTNERS: readonly InsurancePartnerDetail[] = [
  { name: "PT AXA Insurance Indonesia", code: "AGI", ri: true, rj: true, via: "AdMedika" },
  { name: "PT FWD Life Indonesia", code: "FWD", ri: true, rj: false, via: "AdMedika" },
  { name: "Indosurya Life", code: "IDSURYA", ri: true, rj: true, via: "AdMedika" },
  { name: "PT JAPFA Comfeed Indonesia — Head Office", code: "JCIHODS", ri: true, rj: true, via: "AdMedika" },
  { name: "PT JAPFA Comfeed Indonesia — Poultry Pro", code: "JCICPP", ri: true, rj: true, via: "AdMedika" },
  { name: "ICON+", code: "ICONPLN", ri: true, rj: true, via: "AdMedika" },
  { name: "Tokio Marine Life Insurance", code: "TMLI", ri: true, rj: true, via: "AdMedika" },
  { name: "Hanwha Life", code: "HLGRP", ri: true, rj: true, via: "AdMedika" },
  { name: "PT Fintek Karya Nusantara (Finarya)", code: "FINARYA", ri: true, rj: true, via: "AdMedika" },
  { name: "VVIP PT Semen Tonasa", code: "VVIPPTST", ri: true, rj: true, via: "AdMedika" },
  { name: "Equira Life as Payor", code: "EQINPYR", ri: true, rj: true, via: "AdMedika" },
  { name: "Equira Life Managed Care as Payor", code: "EQMCPYR", ri: true, rj: true, via: "AdMedika" },
] as const;

export const INSURANCE_PARTNERS: readonly string[] = [
  "BPJS Kesehatan (JKN — Rawat Jalan, Rawat Inap KRIS & IGD)",
  ...ADMEDIKA_PARTNERS.map(
    (p) => `${p.name} (${p.ri && p.rj ? "RI & RJ" : "Rawat Inap"} • AdMedika)`,
  ),
] as const;

export const HOSPITAL_FAQS = [
  {
    q: "Bagaimana cara mendaftar poliklinik dan cek jadwal dokter di RSIA Melinda DHAI Kediri?",
    a: "Pilih dokter di halaman Jadwal Dokter lalu klik tombol Buat Janji, atau hubungi WhatsApp Admission resmi di +62 811-3650-101 untuk memastikan jam praktik hari tersebut.",
  },
  {
    q: "Nomor apa yang dihubungi saat kondisi darurat kehamilan, anak, atau butuh ambulance?",
    a: "Hubungi langsung IGD 24 Jam RSIA Melinda DHAI Kediri di 0354-691016 atau datang ke Jl. Balowerti II No. 59, Kota Kediri. Tim IGD, kamar bersalin, NICU, dan ambulance buka 24 jam setiap hari.",
  },
  {
    q: "Apakah RSIA Melinda DHAI melayani BPJS Kesehatan dan asuransi AdMedika?",
    a: "Ya. Kami melayani peserta BPJS Kesehatan sesuai alur rujukan (atau langsung ke IGD tanpa rujukan untuk kondisi gawat darurat) dengan kamar standar KRIS, serta berbagai asuransi rekanan AdMedika.",
  },
  {
    q: "Bagaimana cara cek jaminan polis asuransi AdMedika sebelum berobat?",
    a: "Kirim pesan ke WhatsApp Admission (+62 811-3650-101) sebelum datang dengan menyertakan nama pasien, NIK, foto kartu asuransi, jenis layanan (rawat jalan atau rawat inap), serta tanggal rencana berkunjung.",
  },
  {
    q: "Apa saja layanan persalinan dan ibu-anak yang tersedia di RSIA Melinda DHAI?",
    a: "Tersedia persalinan normal 24 jam dan operasi sesar ERACS, pilihan kamar VIP hingga Kelas 3 KRIS, ruang bayi & NICU, konseling menyusui, menu gizi Rasayana, foto bayi baru lahir, tes M-NIPT, dan antar obat Hay Melinda.",
  },
] as const;

export function getArticleBySlug(slug: string): HealthArticle | undefined {
  return HEALTH_ARTICLES.find((item) => item.slug === slug);
}
