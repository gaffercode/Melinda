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
  imageAlt?: string;
  imageCaption?: string;
  imageFit?: "contain";
  objectPosition?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  highlights: string[];
  paragraphs: string[];
  sections?: { heading: string; paragraphs: string[] }[];
}

export const MELINDAOS_NEWS_SLUG = "rsia-melinda-dan-sentra-ai-membangun-melindaos";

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
    slug: MELINDAOS_NEWS_SLUG,
    badge: "Transformasi Digital",
    publishedDate: "November 2026",
    readMinutes: 3,
    title:
      "MelindaOS: 14 Bulan Membangun Platform AI untuk Tata Kelola Rumah Sakit",
    cardSubtitle: "Arsitektur Data Operasional, Basis Pengetahuan, dan AI",
    excerpt:
      "Dibangun oleh dr. Ferdi selama 14 bulan, MelindaOS membantu RSIA Melinda DHAI Kediri menata prosedur, menyederhanakan pekerjaan administrasi, dan memantau operasional rumah sakit.",
    image: "/media/news/melindaos-logo.webp",
    imageAlt: "Logo MelindaOS dengan lambang oranye dan teal RSIA Melinda",
    imageFit: "contain",
    primaryCtaLabel: "Baca Dokumentasi MelindaOS di GitHub",
    primaryCtaHref: "https://github.com/gaffercode/MelindaOs",
    highlights: [
      "Dua jalur memasok dashboard. Jalur dokumen membangun rujukan yang disetujui, sedangkan jalur SIMRS membawa ringkasan operasional terjadwal.",
      "MelindaOS menentukan sumber yang layak dipakai berdasarkan jenis pertanyaan, kewenangan sumber, dan kebaruan informasi.",
      "Otomasi menangani pekerjaan berulang seperti ekstraksi dokumen, sinkronisasi, dan peringkasan. Pengesahan dan keputusan tetap dipegang pihak yang berwenang.",
    ],
    paragraphs: [
      "Dr. Ferdi membangun MelindaOS selama 14 bulan untuk RSIA Melinda DHAI Kediri. Platform manajemen dan analisis operasional berbasis AI ini dirancang untuk menyederhanakan pekerjaan administrasi, mengotomatiskan tugas berulang, dan memberi Direksi gambaran operasional dari sumber yang dapat diperiksa.",
      "Arsitekturnya berangkat dari dua pertanyaan yang berbeda. Apa prosedur yang berlaku? Bagaimana kondisi operasional berdasarkan pembaruan terakhir? Pertanyaan pertama memerlukan dokumen yang disahkan. Pertanyaan kedua memerlukan data dari sistem operasional. MelindaOS memberi masing-masing jalur aturan pengolahan dan pembaruan sendiri, lalu menyatukan hasilnya di dashboard.",
    ],
    sections: [
      {
        heading: "Dari PDF ke indeks pengetahuan yang bisa diaudit",
        paragraphs: [
          "Dokumen masuk dari PDF dengan lapisan teks atau hasil pindai yang dibaca melalui OCR. Halaman dengan hasil baca meragukan masuk antrean pemeriksaan manusia. Setelah itu sistem menata metadata dan mencatat asal isian, sehingga tim dapat menelusuri bagaimana informasi masuk ke dokumen.",
          "Pemeriksa otomatis memvalidasi struktur dan aturan tata kelola. Dokumen yang masih membutuhkan keputusan Direksi masuk antrean tinjauan. Ketika dipublikasikan ke indeks, hanya dokumen berstatus disetujui yang tersedia sebagai rujukan aktif bagi dashboard.",
        ],
      },
      {
        heading: "Dari Medify ke dashboard Direksi",
        paragraphs: [
          "Proses terjadwal di Biznet GIO mengambil agregat dari SIMRS Medify dua kali sehari. Kiriman berisi ringkasan jumlah dan total. Sebelum menyimpan snapshot, aplikasi memeriksa kesesuaian format dan mendeteksi pengiriman ulang agar pembaruan yang sama tidak tercatat dua kali.",
          "Dashboard berbasis Next.js dirancang berjalan di Vercel. Supabase menyediakan layanan untuk PostgreSQL dan penyimpanan berkas, sementara izin berbasis peran menentukan bagian dashboard yang boleh dibuka pengguna. Pemisahan ini memungkinkan data operasional diperbarui sesuai jadwalnya sendiri, sementara dokumen mengikuti proses persetujuan yang terpisah.",
        ],
      },
      {
        heading: "AI memilih rujukan sebelum menyusun jawaban",
        paragraphs: [
          "Sistem mengarahkan pertanyaan sesuai jenisnya. Pertanyaan tentang prosedur mencari dokumen aktif yang disetujui. Pertanyaan tentang kondisi yang berubah memerlukan data dari sistem operasional. Jika ada perbedaan antar-sumber, sistem mempertimbangkan kewenangan dan kebaruan masing-masing. Konflik yang belum terselesaikan diteruskan untuk tinjauan manusia.",
          "Untuk penyusunan jawaban, MelindaOS menggunakan Claude dan memeriksa masukan untuk mendeteksi identitas pasien sebelum teks dikirim ke model. Jawaban dapat menyertakan dasar informasi dan menunjukkan bagian yang belum pasti. Persetujuan dokumen, keputusan manajemen, dan tindakan klinis tetap dilakukan oleh pihak yang berwenang.",
        ],
      },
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
    image: "/media/news/sky-bridge-blueprint.webp",
    imageAlt: "Ilustrasi blueprint jembatan tertutup yang menghubungkan dua gedung rumah sakit",
    imageCaption: "Ilustrasi konsep Sky Bridge RSIA Melinda",
    objectPosition: "50% 47%",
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
