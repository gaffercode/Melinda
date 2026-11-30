// Single Source of Truth (SSOT) for RSIA Melinda DHAI Kediri Centers of Excellence & Clinical Units.

export interface CenterOfExcellence {
  slug: string;
  name: string;
  nameEn: string;
  shortName: string;
  tagline: string;
  summary: string;
  description: string;
  iconKey:
    | "heart"
    | "ribbon"
    | "brain"
    | "baby"
    | "stomach"
    | "bone"
    | "kidney"
    | "sparkles";
  accentBg: string;
  accentText: string;
  heroImage: string;
  subSpecialties: string[];
  conditions: string[];
  procedures: string[];
  statsLabel: string;
}

export const CENTERS_OF_EXCELLENCE: readonly CenterOfExcellence[] = [
  {
    slug: "ibu-dan-anak",
    name: "Persalinan Nyaman, SC ERACS & Kamar Bersalin 24 Jam",
    nameEn: "Maternity, ERACS & Family Delivery Suite",
    shortName: "Persalinan & ERACS",
    tagline: "Persalinan normal 24 jam dan operasi sesar ERACS yang lebih nyaman serta pulih lebih cepat.",
    summary: "Kamar bersalin 24 jam, operasi sesar metode ERACS, rawat gabung ibu-bayi, dan pendampingan menyusui sejak hari pertama.",
    description:
      "Kami mendampingi persalinan normal maupun operasi sesar ERACS bersama dokter kandungan, dokter anestesi, dokter anak, dan bidan yang berjaga 24 jam. Ibu dan keluarga mendapat perawatan yang aman, tenang, dan nyaman dari ruang bersalin hingga pemulihan.",
    iconKey: "baby",
    accentBg: "#fff0f4",
    accentText: "#d6336c",
    heroImage: "/media/facilities/coe-persalinan-konsultasi.webp",
    subSpecialties: [
      "Persalinan normal 24 jam di Kamar Bersalin (VK)",
      "Operasi sesar metode ERACS agar nyeri lebih ringan",
      "Pendampingan kehamilan berisiko tinggi & bayi kembar",
      "Inisiasi Menyusu Dini (IMD) & rawat gabung ibu-bayi",
      "Menu pemulihan pasca-melahirkan Rasayana",
    ],
    conditions: [
      "Persalinan normal maupun operasi sesar terencana",
      "Ibu hamil dengan riwayat operasi sesar sebelumnya",
      "Kehamilan kembar & posisi janin sungsang atau melintang",
      "Tekanan darah tinggi saat hamil (preeklampsia)",
      "Ketuban pecah dini & persalinan darurat",
    ],
    procedures: [
      "Operasi sesar metode ERACS (pemulihan lebih cepat)",
      "Persalinan normal dengan pemantauan detak jantung janin (CTG)",
      "Pengendalian nyeri pasca-operasi bersama dokter anestesi",
      "Pilihan kamar rawat inap VIP Tulip, Rafflesia hingga Kelas 3 KRIS",
      "Foto bayi baru lahir & konseling menyusui di kamar",
    ],
    statsLabel: "Kamar Bersalin & Operasi Buka 24 Jam • Tim OBGYN, Anestesi & Anak",
  },
  {
    slug: "obgyn-fetomaternal",
    name: "Kebidanan, Kandungan & USG 4D",
    nameEn: "Obstetrics, Gynecology & 4D Ultrasound",
    shortName: "OBGYN & USG 4D",
    tagline: "Kontrol kehamilan rutin, USG 2D/3D/4D, Saturday Clinic, hingga konsultasi kesehatan wanita.",
    summary: "Pemeriksaan kehamilan rutin, USG 4D janin, skrining serviks, serta layanan poli akhir pekan.",
    description:
      "Poliklinik Kandungan melayani kontrol kehamilan sejak awal hingga menjelang lahiran, pemeriksaan USG 4D untuk melihat perkembangan bayi, program hamil, konsultasi KB, serta penanganan keluhan kandungan secara menyeluruh.",
    iconKey: "sparkles",
    accentBg: "#fef3f8",
    accentText: "#a61e69",
    heroImage: "/media/facilities/coe-obgyn-usg4d.webp",
    subSpecialties: [
      "Kontrol kehamilan rutin trimester 1 hingga 3",
      "USG 2D, 3D, 4D & cek aliran darah janin",
      "Skrining kelengkapan organ janin",
      "Saturday Clinic (Sabtu) & Private Clinic (Minggu)",
      "Konsultasi program hamil, kesehatan rahim & KB",
    ],
    conditions: [
      "Pemantauan pertumbuhan bayi & letak plasenta",
      "Program kehamilan & pemeriksaan awal kehamilan",
      "Kista, mioma rahim & siklus haid tidak teratur",
      "Skrining kanker leher rahim & kelainan kromosom",
      "Pemilihan KB (IUD, implan, suntik, steril)",
    ],
    procedures: [
      "USG kehamilan 2D/3D/4D & USG transvaginal",
      "Rekam detak jantung & gerak janin (CTG)",
      "Pap smear, tes IVA & tes HPV DNA",
      "Tindakan operasi kandungan terencana",
      "Tes darah skrining kromosom janin M-NIPT (usia ≥10 minggu)",
    ],
    statsLabel: "3 Dokter Spesialis Kandungan • Buka Senin–Minggu",
  },
  {
    slug: "anak-perinatologi",
    name: "Kesehatan Anak, Tumbuh Kembang & NICU 24 Jam",
    nameEn: "Pediatrics, Child Development & NICU Care",
    shortName: "Anak & NICU",
    tagline: "Perawatan bayi baru lahir, ruang NICU 24 jam, kontrol tumbuh kembang, dan imunisasi anak.",
    summary: "20 box bayi baru lahir, 2 bed NICU, fototerapi bayi kuning, imunisasi lengkap IDAI, dan poli anak.",
    description:
      "Kami merawat bayi baru lahir, bayi prematur di ruang NICU 24 jam, terapi sinar untuk bayi kuning, pemantauan tumbuh kembang, serta imunisasi lengkap sesuai jadwal dokter anak (IDAI).",
    iconKey: "heart",
    accentBg: "#ffeef0",
    accentText: "#c81e3a",
    heroImage: "/media/facilities/coe-anak-perinatologi.webp",
    subSpecialties: [
      "Perawatan bayi baru lahir & bayi prematur",
      "Ruang intensif bayi (NICU) 24 jam",
      "Poli spesialis anak & pemantauan tumbuh kembang",
      "Imunisasi dasar & lanjutan sesuai jadwal IDAI",
      "Konsultasi gizi anak, MPASI, alergi & infeksi",
    ],
    conditions: [
      "Bayi lahir prematur, berat badan rendah & sesak napas",
      "Bayi kuning setelah lahir",
      "Demam, batuk pilek, diare & alergi anak",
      "Evaluasi berat badan, tinggi badan & keterlambatan bicara",
      "Imunisasi susulan bagi anak yang sempat terlewat",
    ],
    procedures: [
      "Perawatan intensif NICU, alat bantu napas CPAP & monitor bayi",
      "Terapi sinar biru (fototerapi) untuk bayi kuning",
      "Vaksinasi HB0, BCG, Polio, Pentabio/Hexaxim, PCV, Rotavirus, MR",
      "Pemeriksaan tumbuh kembang & status gizi anak",
      "Tindik telinga bayi secara steril",
    ],
    statsLabel: "20 Box Bayi + 2 Bed NICU 24 Jam • Jadwal Imunisasi IDAI",
  },
  {
    slug: "penyakit-dalam",
    name: "Spesialis Penyakit Dalam & Medical Check-Up",
    nameEn: "Internal Medicine & Medical Check-Up",
    shortName: "Penyakit Dalam & MCU",
    tagline: "Pemeriksaan kesehatan dewasa, PrimeCare MCU, dan pendampingan medis bagi ibu hamil.",
    summary: "Melinda PrimeCare MCU, rekam jantung EKG, perawatan diabetes, hipertensi, kolesterol, dan tiroid.",
    description:
      "Bersama dr. Al Imroatus Sholihah, Sp.PD, kami melayani Medical Check-Up dewasa, perawatan diabetes, tekanan darah tinggi, lambung, serta pendampingan bagi ibu hamil yang memiliki keluhan penyakit dalam.",
    iconKey: "stomach",
    accentBg: "#e9faf6",
    accentText: "#039187",
    heroImage: "/media/facilities/coe-mcu-penyakit-dalam-v2.webp",
    subSpecialties: [
      "Melinda PrimeCare MCU (cek metabolik, EKG & rontgen)",
      "Konsultasi penyakit dalam dewasa & lansia",
      "Pendampingan ibu hamil dengan darah tinggi atau gula darah tinggi",
      "Perawatan keluhan lambung, hati, ginjal & tiroid",
      "Pemeriksaan kesiapan fisik sebelum operasi",
    ],
    conditions: [
      "Gula darah tinggi (diabetes) & diabetes saat hamil",
      "Tekanan darah tinggi (hipertensi) & kolesterol tinggi",
      "Maag kronis (GERD), tifus & demam berdarah",
      "Kurang darah (anemia) saat hamil & gangguan tiroid",
      "Asma, infeksi saluran napas & asam urat",
    ],
    procedures: [
      "Pemeriksaan fisik lengkap & konsultasi dokter spesialis",
      "Rekam jantung (EKG) & pemeriksaan laboratorium metabolik",
      "Konsultasi bersama dokter kandungan untuk ibu hamil berisiko medis",
      "Pemantauan gula darah harian & tes HbA1c",
      "Evaluasi kesehatan umum sebelum tindakan operasi",
    ],
    statsLabel: "Ditangani Dokter Spesialis Penyakit Dalam • PrimeCare MCU",
  },
  {
    slug: "laktasi-nutrisi",
    name: "Klinik Konseling Laktasi & Nutrisi Rasayana",
    nameEn: "Lactation Clinic & Rasayana Nutrition",
    shortName: "Laktasi & Rasayana",
    tagline: "Pendampingan menyusui sejak awal kehamilan dan sajian gizi hangat untuk pemulihan ibu.",
    summary: "Konselor menyusui, bantuan pelekatan bayi, panduan ASI perah, dan menu pemulihan Rasayana.",
    description:
      "Kami membantu ibu menyusui dengan lebih tenang melalui konseling privat bersama konselor laktasi. Selama rawat inap, ibu juga mendapat menu gizi Rasayana yang diracik ahli gizi dan koki rumah sakit agar tubuh cepat pulih dan ASI lancar.",
    iconKey: "ribbon",
    accentBg: "#f3eefc",
    accentText: "#5b2eb8",
    heroImage: "/media/facilities/coe-konseling-laktasi.webp",
    subSpecialties: [
      "Persiapan menyusui sejak trimester ketiga",
      "Perbaikan posisi & pelekatan mulut bayi saat menyusu",
      "Penanganan payudara bengkak, puting lecet & relaktasi",
      "Panduan memerah dan menyimpan ASI bagi ibu bekerja",
      "Menu pemulihan pasca-melahirkan Rasayana",
    ],
    conditions: [
      "Bayi sulit melekat pada hari-hari pertama setelah lahir",
      "ASI belum lancar atau bayi bingung puting",
      "Payudara keras, bengkak & pencegahan radang payudara",
      "Pemulihan tenaga ibu setelah persalinan normal maupun sesar",
      "Persiapan ibu kembali bekerja dengan tetap memberi ASI",
    ],
    procedures: [
      "Konseling laktasi privat sesuai perjanjian",
      "Pendampingan Inisiasi Menyusu Dini (IMD) & rawat gabung",
      "Penyesuaian menu gizi harian sesuai kebutuhan & alergi ibu",
      "Penyajian menu hangat tinggi protein Program Rasayana",
      "Panduan pola makan sehat menyusui di rumah",
    ],
    statsLabel: "Konselor Menyusui Privat • Menu Gizi Kurasi Ahli Gizi RS",
  },
  {
    slug: "anestesi-perioperatif",
    name: "Anestesi ERACS & Perawatan Intensif",
    nameEn: "ERACS Anesthesia & Intensive Care",
    shortName: "Anestesi & KIC",
    tagline: "Pembiusan modern yang aman, minim mual, dan membantu ibu bergerak lebih cepat setelah operasi.",
    summary: "Pembiusan dosis terukur untuk SC ERACS, pemantauan ketat di kamar operasi, dan perawatan intensif.",
    description:
      "Dipimpin oleh dokter spesialis anestesi konsultan perawatan intensif (Sp.An-KIC), setiap tindakan operasi sesar maupun kandungan dilakukan dengan pembiusan yang aman, rasa nyeri lebih terkendali, dan pemulihan lebih cepat.",
    iconKey: "brain",
    accentBg: "#e6f5f6",
    accentText: "#0e7c86",
    heroImage: "/media/facilities/hospital-galeri-4.webp",
    subSpecialties: [
      "Pembiusan khusus operasi sesar metode ERACS",
      "Pengendalian nyeri setelah operasi",
      "Pemeriksaan keamanan fisik sebelum pembiusan",
      "Penanganan kondisi darurat & perawatan intensif",
      "Dukungan keselamatan di kamar operasi 24 jam",
    ],
    conditions: [
      "Persiapan operasi sesar terencana maupun darurat",
      "Kehamilan dengan tekanan darah tinggi berat atau perdarahan",
      "Operasi kandungan seperti pengangkatan kista atau mioma",
      "Kebutuhan pengendalian nyeri setelah operasi",
      "Kondisi darurat ibu yang memerlukan pengawasan ketat",
    ],
    procedures: [
      "Pembiusan spinal dosis terukur untuk operasi sesar ERACS",
      "Konsultasi sebelum operasi & panduan puasa yang lebih nyaman",
      "Pemantauan tekanan darah dan napas selama operasi",
      "Obat pereda nyeri berlapis agar ibu bisa segera duduk & menyusui",
      "Pendampingan darurat terpadu di IGD & Kamar Operasi",
    ],
    statsLabel: "Ditangani Dokter Spesialis Anestesi Konsultan Intensif (Sp.An-KIC)",
  },
  {
    slug: "diagnostik-nipt",
    name: "Skrining M-NIPT, Laboratorium, Radiologi & Hay Melinda",
    nameEn: "M-NIPT, Clinical Lab, Radiology & Hay Melinda",
    shortName: "M-NIPT & Penunjang",
    tagline: "Tes darah kromosom janin mulai 10 minggu, lab & radiologi 24 jam, serta antar obat ke rumah.",
    summary: "Skrining M-NIPT, tes HPV DNA, laboratorium 24 jam, rontgen bayi, 8 depo farmasi, dan antar obat.",
    description:
      "Unit penunjang kami memudahkan pasien dalam satu tempat: mulai dari tes darah skrining janin M-NIPT yang aman tanpa menyentuh kantung ketuban, cek laboratorium 24 jam, rontgen, hingga layanan antar obat Hay Melinda langsung ke rumah.",
    iconKey: "kidney",
    accentBg: "#eef7f7",
    accentText: "#0e7c86",
    heroImage: "/media/facilities/program-nipt.webp",
    subSpecialties: [
      "Tes darah skrining kromosom janin M-NIPT (usia ≥10 minggu)",
      "Tes deteksi dini virus serviks HPV DNA",
      "Laboratorium klinik buka 24 jam",
      "Radiologi, rekam jantung EKG & rontgen bayi (Babygram)",
      "8 depo farmasi & layanan antar obat Hay Melinda",
    ],
    conditions: [
      "Skrining dini kelainan kromosom janin sejak trimester pertama",
      "Deteksi dini risiko kanker leher rahim",
      "Cek anemia, infeksi, gula darah, fungsi hati & ginjal",
      "Pemeriksaan foto rontgen dada, perut & bayi baru lahir",
      "Pengiriman obat resep rawat jalan tanpa perlu antre",
    ],
    procedures: [
      "Pengambilan sampel darah lengan ibu untuk tes M-NIPT",
      "Cek darah lengkap, elektrolit, HbA1c & tes urine",
      "Foto rontgen dada, perut & rontgen khusus bayi",
      "Pemeriksaan ulang resep oleh apoteker berlisensi",
      "Pengantaran obat tersegel ke alamat rumah via Hay Melinda",
    ],
    statsLabel: "Lab & Radiologi 24 Jam • Antar Obat ke Rumah Hay Melinda",
  },
  {
    slug: "gawat-darurat-igd",
    name: "IGD 24 Jam, Poliklinik Umum & Ambulance",
    nameEn: "24/7 Emergency, General Clinic & Ambulance",
    shortName: "IGD 24 Jam & Umum",
    tagline: "Penanganan darurat ibu, bayi, dan keluarga 24 jam di Jl. Balowerti II No. 59 Kota Kediri.",
    summary: "IGD 24 jam (0354-691016), dokter jaga, Poliklinik Umum Senin–Sabtu, dan ambulance siap panggil.",
    description:
      "IGD RSIA Melinda DHAI buka 24 jam setiap hari untuk menangani tanda bahaya kehamilan, demam tinggi atau kejang pada anak, hingga keluhan darurat keluarga, didukung tim dokter jaga dan armada ambulance.",
    iconKey: "bone",
    accentBg: "#fff6e6",
    accentText: "#b86e00",
    heroImage: "/media/facilities/igd-24jam.webp",
    subSpecialties: [
      "IGD khusus kehamilan & persalinan darurat 24 jam",
      "IGD bayi baru lahir & kegawatdaruratan anak",
      "Poliklinik Dokter Umum sore–malam (Senin–Sabtu)",
      "Layanan ambulance jemput pasien & rujukan 24 jam",
      "Jejaring rujukan bidan & puskesmas (Melinda Voyage)",
    ],
    conditions: [
      "Perdarahan saat hamil, nyeri perut hebat & tekanan darah melonjak",
      "Gerak janin berkurang & ketuban pecah sebelum waktunya",
      "Demam tinggi, kejang demam, sesak napas & dehidrasi pada anak",
      "Keluhan sakit harian anak maupun orang dewasa",
      "Butuh penjemputan ambulance untuk ibu yang akan bersalin",
    ],
    procedures: [
      "Pemeriksaan cepat & penanganan awal gawat darurat 24 jam",
      "Cek detak jantung janin (CTG) & pemantauan di ruang IGD",
      "Terapi uap (nebulisasi), infus cairan & perawatan luka",
      "Konsultasi Poliklinik Umum Senin–Sabtu 15.00–20.00 WIB",
      "Penjemputan & pendampingan medis ambulance (0354-691016)",
    ],
    statsLabel: "Hotline IGD & Ambulance 24 Jam: 0354-691016",
  },
] as const;

export function getCoeBySlug(slug: string): CenterOfExcellence | undefined {
  return CENTERS_OF_EXCELLENCE.find((item) => item.slug === slug);
}
