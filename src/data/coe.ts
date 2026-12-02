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
    name: "Kamar Bersalin 24 Jam & Pilihan Persalinan",
    nameEn: "Maternity, ERACS & Family Delivery Suite",
    shortName: "Persalinan & ERACS",
    tagline: "Kamar bersalin 24 jam dan konsultasi pilihan persalinan normal atau sesar dengan pendekatan ERACS.",
    summary: "Kenali layanan kamar bersalin 24 jam, persalinan normal, sesar dengan pendekatan ERACS, dan perawatan setelah melahirkan di RSIA Melinda.",
    description:
      "RSIA Melinda menyediakan kamar bersalin 24 jam. Saat kontrol, diskusikan persalinan normal atau operasi sesar dengan pendekatan ERACS bersama dokter kandungan. Halaman ini menjelaskan tim pendamping, ruang bersalin, dan layanan yang tersedia setelah bayi lahir.",
    iconKey: "baby",
    accentBg: "#fff0f4",
    accentText: "#d6336c",
    heroImage: "/media/facilities/coe-persalinan-konsultasi.webp",
    subSpecialties: [
      "Persalinan normal 24 jam di Kamar Bersalin (VK)",
      "Operasi sesar dengan pendekatan ERACS",
      "Pendampingan kehamilan berisiko tinggi & bayi kembar",
      "Inisiasi Menyusu Dini (IMD) & rawat gabung ibu-bayi",
      "Menu makanan rawat inap Dapur Sehat Jawa",
    ],
    conditions: [
      "Persalinan normal maupun operasi sesar terencana",
      "Ibu hamil dengan riwayat operasi sesar sebelumnya",
      "Kehamilan kembar & posisi janin sungsang atau melintang",
      "Tekanan darah tinggi saat hamil (preeklampsia)",
      "Ketuban pecah dini & persalinan darurat",
    ],
    procedures: [
      "Pendampingan sebelum dan setelah operasi sesar ERACS",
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
    tagline: "Kontrol kehamilan, USG, program hamil, dan konsultasi kesehatan kandungan.",
    summary: "Jadwalkan konsultasi kebidanan, USG 2D, 3D atau 4D, program hamil, kontrasepsi, dan pemeriksaan kesehatan kandungan.",
    description:
      "Poli Kandungan RSIA Melinda melayani kontrol kehamilan, persiapan program hamil, konsultasi kontrasepsi, dan pemeriksaan keluhan kandungan. Dokter menentukan jenis USG dan pemeriksaan lain yang sesuai pada saat konsultasi. Cek jadwal praktik sebelum datang.",
    iconKey: "sparkles",
    accentBg: "#fef3f8",
    accentText: "#a61e69",
    heroImage: "/media/facilities/coe-obgyn-usg4d.webp",
    subSpecialties: [
      "Kontrol kehamilan rutin trimester 1 hingga 3",
      "USG 2D, 3D, 4D & cek aliran darah janin",
      "Skrining kelengkapan organ janin",
      "Private Clinic (Minggu)",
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
    tagline: "Poli Anak untuk imunisasi dan tumbuh kembang, serta perawatan bayi baru lahir dan NICU.",
    summary: "Temukan Poli Anak RSIA Melinda Kediri untuk imunisasi dan tumbuh kembang, serta layanan perawatan bayi baru lahir, NICU, dan fototerapi.",
    description:
      "Poli Anak melayani imunisasi, pemantauan tumbuh kembang, dan konsultasi gizi. RSIA Melinda juga memiliki layanan perawatan bayi baru lahir, fototerapi, dan NICU, yaitu ruang perawatan intensif neonatal.",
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
    tagline: "Konsultasi penyakit dalam dan pemeriksaan kesehatan dewasa bersama dokter spesialis.",
    summary: "Cek layanan dokter spesialis penyakit dalam dan PrimeCare MCU, termasuk konsultasi untuk diabetes, tekanan darah, kolesterol, dan tiroid.",
    description:
      "Poli Penyakit Dalam RSIA Melinda melayani kesehatan dewasa, termasuk konsultasi diabetes, hipertensi, dan keluhan pencernaan. Program PrimeCare MCU mencakup pemeriksaan kesehatan yang dapat dibahas bersama dr. Al Imroatus Sholihah, Sp.PD.",
    iconKey: "stomach",
    accentBg: "#e9faf6",
    accentText: "#067577",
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
    name: "Klinik Konseling Laktasi & Dapur Sehat Jawa",
    nameEn: "Lactation Clinic & Dapur Sehat Jawa",
    shortName: "Laktasi & Dapur Sehat Jawa",
    tagline: "Konseling menyusui dan informasi layanan gizi selama rawat inap.",
    summary: "Tanyakan jadwal konseling menyusui, bantuan pelekatan bayi, pengelolaan ASI perah, dan informasi Dapur Sehat Jawa.",
    description:
      "Konselor laktasi mendampingi keluarga menyiapkan menyusui, mencari posisi dan pelekatan yang sesuai, serta mengelola ASI perah. Untuk layanan makan selama rawat inap, keluarga dapat menanyakan menu Dapur Sehat Jawa kepada petugas.",
    iconKey: "ribbon",
    accentBg: "#f3eefc",
    accentText: "#5b2eb8",
    heroImage: "/media/facilities/coe-konseling-laktasi.webp",
    subSpecialties: [
      "Persiapan menyusui sejak trimester ketiga",
      "Perbaikan posisi & pelekatan mulut bayi saat menyusu",
      "Penanganan payudara bengkak, puting lecet & relaktasi",
      "Panduan memerah dan menyimpan ASI bagi ibu bekerja",
      "Menu makanan rawat inap Dapur Sehat Jawa",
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
      "Penyajian menu tradisional Jawa yang disesuaikan dengan diet rumah sakit",
      "Panduan pola makan sehat menyusui di rumah",
    ],
    statsLabel: "Konselor Menyusui Privat • Menu Gizi Kurasi Ahli Gizi RS",
  },
  {
    slug: "anestesi-perioperatif",
    name: "Anestesi ERACS & Perawatan Intensif",
    nameEn: "ERACS Anesthesia & Intensive Care",
    shortName: "Anestesi & KIC",
    tagline: "Konsultasi sebelum pembiusan, anestesi selama operasi, dan pendampingan setelah tindakan.",
    summary: "Lihat layanan dokter spesialis anestesi, persiapan sebelum operasi, pemantauan selama tindakan, dan perawatan intensif.",
    description:
      "Dokter spesialis anestesi menilai kondisi pasien sebelum operasi, merencanakan pembiusan, dan memantau pasien selama tindakan. Untuk operasi sesar dengan pendekatan ERACS, diskusikan rencana anestesi dan pengendalian nyeri sebelum persalinan.",
    iconKey: "brain",
    accentBg: "#e6f5f6",
    accentText: "#067577",
    heroImage: "/media/facilities/coe-anestesi-perawatan.webp",
    subSpecialties: [
      "Pembiusan khusus operasi sesar metode ERACS",
      "Pengendalian nyeri setelah operasi",
      "Penilaian kondisi pasien sebelum pembiusan",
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
      "Konsultasi sebelum operasi dan arahan puasa",
      "Pemantauan tekanan darah dan napas selama operasi",
      "Rencana pengendalian nyeri setelah operasi",
      "Pendampingan darurat terpadu di IGD & Kamar Operasi",
    ],
    statsLabel: "Ditangani Dokter Spesialis Anestesi Konsultan Intensif (Sp.An-KIC)",
  },
  {
    slug: "diagnostik-nipt",
    name: "Skrining M-NIPT, Laboratorium, Radiologi & Hay Melinda",
    nameEn: "M-NIPT, Clinical Lab, Radiology & Hay Melinda",
    shortName: "M-NIPT & Penunjang",
    tagline: "Skrining kehamilan, pemeriksaan laboratorium, radiologi, dan pengantaran obat resep.",
    summary: "Ketahui pilihan skrining M-NIPT dan tes HPV DNA, pemeriksaan laboratorium dan radiologi, serta pengantaran obat Hay Melinda.",
    description:
      "RSIA Melinda menyediakan skrining kehamilan M-NIPT, tes HPV DNA, laboratorium, dan radiologi. Tanyakan kepada dokter pemeriksaan yang sesuai. Untuk obat yang diresepkan, hubungi petugas untuk menanyakan pengantaran Hay Melinda.",
    iconKey: "kidney",
    accentBg: "#eef7f7",
    accentText: "#067577",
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
    name: "IGD 24 Jam, Poliklinik Umum & Ambulans",
    nameEn: "24/7 Emergency, General Clinic & Ambulance",
    shortName: "IGD 24 Jam & Umum",
    tagline: "IGD dan ambulans 24 jam di Jl. Balowerti II No. 59, Kota Kediri.",
    summary: "IGD dan ambulans RSIA Melinda Kediri beroperasi 24 jam di 0354-691016. Lihat juga jadwal Poli Umum untuk kunjungan rawat jalan.",
    description:
      "IGD RSIA Melinda buka 24 jam di Jl. Balowerti II No. 59, Kota Kediri. Hubungi 0354-691016 untuk koordinasi dengan petugas IGD atau ambulans. Untuk pemeriksaan rawat jalan, lihat jadwal Poli Umum.",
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
