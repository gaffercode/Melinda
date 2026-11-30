// Single Source of Truth (SSOT) for Berita Melinda — Official News & Institutional Updates of RSIA Melinda DHAI Kediri.

export interface MelindaNewsItem {
  slug: string;
  badge: string;
  publishedDate: string;
  readMinutes: number;
  title: string;
  cardSubtitle: string;
  excerpt: string;
  image: string;
  objectPosition?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  highlights: string[];
  paragraphs: string[];
}

export const MELINDA_NEWS: readonly MelindaNewsItem[] = [
  {
    slug: "selamat-bergabung-dr-al-imroatus-sholihah-sppd",
    badge: "Dokter Baru",
    publishedDate: "November 2026",
    readMinutes: 3,
    title:
      "Selamat Bergabung dr. Al Imroatus Sholihah, Sp.PD di Poli Penyakit Dalam & PrimeCare MCU",
    cardSubtitle: "Konsultasi Kesehatan Dewasa, Pendampingan Ibu Hamil & MCU",
    excerpt:
      "RSIA Melinda DHAI Kediri menyambut dr. Al Imroatus Sholihah, Sp.PD untuk melayani konsultasi penyakit dalam dewasa, PrimeCare MCU, dan pendampingan medis bagi ibu hamil.",
    image: "/media/facilities/coe-mcu-promo-banner.webp",
    objectPosition: "78% 16%",
    primaryCtaLabel: "Lihat Profil & Jadwal dr. Al Imroatus, Sp.PD",
    primaryCtaHref: "/dokter/al-imroatus-sholihah",
    highlights: [
      "Konsultasi keluhan dewasa: diabetes, darah tinggi, kolesterol, tiroid, asam urat, dan lambung.",
      "Layanan Medical Check-Up (PrimeCare MCU), rekam jantung EKG, dan evaluasi sebelum operasi.",
      "Penjelasan medis yang hangat dan mudah dipahami oleh pasien serta keluarga.",
    ],
    paragraphs: [
      "RSIA Melinda DHAI Kediri menyambut bergabungnya dr. Al Imroatus Sholihah, Sp.PD sebagai Dokter Spesialis Penyakit Dalam di Jl. Balowerti II No. 59 Kota Kediri.",
      "Kehadiran beliau mempermudah masyarakat mendapatkan konsultasi penyakit dalam dewasa, pemeriksaan rutin Medical Check-Up, serta penjelasan medis yang jelas dan menenangkan bagi keluarga.",
      "Selain melayani pasien dewasa, Poli Penyakit Dalam juga bekerja sama langsung dengan dokter kandungan dalam mendampingi ibu hamil yang memiliki tekanan darah tinggi, gula darah tinggi, anemia, atau keluhan tiroid.",
    ],
  },
  {
    slug: "rsia-melinda-dan-sentra-ai-membangun-melindaos",
    badge: "Transformasi Digital",
    publishedDate: "November 2026",
    readMinutes: 3,
    title:
      "RSIA Melinda DHAI & Sentra AI Mengembangkan MelindaOS untuk Tata Kelola Rumah Sakit",
    cardSubtitle: "487 Dokumen Standar Terverifikasi, Keputusan Klinis Tetap di Tangan Dokter",
    excerpt:
      "RSIA Melinda DHAI Kediri bersama Sentra AI membangun MelindaOS agar dokumen prosedur rumah sakit rapi dan mudah diakses, sementara keputusan medis tetap 100% berada di tangan dokter.",
    image: "/media/news/berita-melindaos-sentra.webp",
    objectPosition: "50% 45%",
    primaryCtaLabel: "Pelajari Profil RSIA Melinda",
    primaryCtaHref: "/tentang-kami",
    highlights: [
      "Prinsip utama: teknologi merapikan administrasi, keputusan medis tetap 100% di tangan dokter.",
      "487 dokumen standar keselamatan pasien, prosedur perawatan, dan kepatuhan akreditasi.",
      "Perlindungan penuh terhadap privasi data pasien dan pengawasan langsung oleh Direksi.",
    ],
    paragraphs: [
      "Di bawah pimpinan dr. Ferdi Iskandar, S.H., M.Kn., C.L.M., CMCD, RSIA Melinda DHAI Kediri bekerja sama dengan Sentra AI mengembangkan MelindaOS sebagai pusat tata kelola dokumen rumah sakit.",
      "MelindaOS menyatukan 487 dokumen standar prosedur pelayanan dari Poli Kandungan, Anak, Anestesi, Penyakit Dalam, hingga alur BPJS dan asuransi agar setiap staf bekerja dengan panduan yang seragam dan terverifikasi.",
      "Dengan beban administrasi yang lebih ringkas, dokter, bidan, dan perawat dapat mencurahkan perhatian lebih penuh kepada keselamatan serta kenyamanan ibu dan bayi.",
    ],
  },
  {
    slug: "program-rujukan-cepat-satu-halaman-melinda",
    badge: "Jejaring Rujukan",
    publishedDate: "November 2026",
    readMinutes: 3,
    title:
      "Program Rujukan Cepat Satu Halaman untuk Bidan, Klinik & Puskesmas Mitra",
    cardSubtitle: "Kirim Info Rujukan Tanpa Login Langsung ke Tim IGD, VK & NICU 24 Jam",
    excerpt:
      "RSIA Melinda DHAI menghadirkan halaman Rujukan Cepat tanpa login agar bidan, puskesmas, dan keluarga dapat memberi kabar lebih awal sebelum pasien tiba di IGD.",
    image: "/media/news/berita-rujukan-cepat.webp",
    objectPosition: "50% 40%",
    primaryCtaLabel: "Buka Halaman Rujukan Cepat",
    primaryCtaHref: "/rujukan-cepat",
    highlights: [
      "Cukup satu halaman (/rujukan-cepat) tanpa perlu membuat akun atau login.",
      "Otomatis menyusun ringkasan rujukan rapi ke WhatsApp Admission/IGD dan telepon IGD (0354-691016).",
      "Tim IGD, Kamar Bersalin, Kamar Operasi, dan NICU dapat menyiapkan ruang lebih awal.",
    ],
    paragraphs: [
      "Dalam kondisi darurat ibu hamil maupun bayi baru lahir, kecepatan komunikasi sangat membantu keselamatan pasien. RSIA Melinda DHAI meluncurkan halaman Rujukan Cepat yang ringan dan mudah diisi dari ponsel.",
      "Bidan, puskesmas, atau keluarga cukup mengisi identitas pengirim, nama pasien, unit tujuan (IGD, Kamar Bersalin, atau NICU), kondisi singkat pasien, serta apakah memerlukan jemputan ambulance.",
      "Kabar yang dikirim lebih awal membuat tim kami dapat menyiapkan tempat tidur, inkubator bayi, dan koordinasi dokter sebelum pasien tiba di Jl. Balowerti II No. 59 Kota Kediri.",
    ],
  },
  {
    slug: "rencana-pembangunan-sky-bridge-rsia-melinda",
    badge: "Pengembangan Fasilitas",
    publishedDate: "November 2026",
    readMinutes: 3,
    title:
      "Rencana Pembangunan Sky Bridge RSIA Melinda: Akses Antar-Gedung yang Teduh & Aman",
    cardSubtitle: "Jembatan Tertutup Ramah Ibu Hamil, Kursi Roda & Transfer Medis",
    excerpt:
      "RSIA Melinda DHAI menyiapkan pembangunan Sky Bridge tertutup yang menghubungkan gedung pelayanan agar ibu, bayi, dan keluarga berpindah ruangan dengan aman di segala cuaca.",
    image: "/media/news/berita-skybridge-melinda.webp",
    objectPosition: "50% 45%",
    primaryCtaLabel: "Lihat Kamar & Fasilitas",
    primaryCtaHref: "/rumah-sakit",
    highlights: [
      "Jembatan penghubung tertutup yang melindungi pasien dari panas dan hujan.",
      "Lantai rata ramah kursi roda, tempat tidur pasien, dan inkubator bayi.",
      "Mempermudah perpindahan antar-unit tanpa harus menyeberangi jalan.",
    ],
    paragraphs: [
      "Seiring meningkatnya jumlah keluarga yang mempercayakan persalinan dan perawatan anak di RSIA Melinda DHAI, kami menyiapkan pembaruan fasilitas untuk kenyamanan bersama.",
      "Salah satu rencana utamanya adalah pembangunan Sky Bridge—jembatan penghubung tertutup yang menyatukan akses antar-gedung di atas permukaan jalan.",
      "Dengan lantai yang rata, pencahayaan teduh, dan sirkulasi udara bersih, ibu hamil, pasien pasca-operasi ERACS, dan anak-anak dapat berpindah antar-ruang perawatan dengan tenang di segala cuaca.",
    ],
  },
] as const;

export function getMelindaNewsBySlug(slug: string): MelindaNewsItem | undefined {
  return MELINDA_NEWS.find((item) => item.slug === slug);
}
