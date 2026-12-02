// Single Source of Truth (SSOT) for Berita Melinda — Official News & Institutional Updates of RSIA Melinda DHAI Kediri.

export interface MelindaNewsItem {
  slug: string;
  badge: string;
  publishedDate: string;
  publishedAtIso?: string;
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
    publishedAtIso: "2026-11-28",
    readMinutes: 3,
    title:
      "dr. Al Imroatus Sholihah, Sp.PD Bergabung di RSIA Melinda",
    cardSubtitle: "Konsultasi Kesehatan Dewasa, Pendampingan Ibu Hamil & MCU",
    excerpt:
      "dr. Al Imroatus Sholihah, Sp.PD bergabung dengan RSIA Melinda DHAI Kediri untuk melayani konsultasi penyakit dalam dan program PrimeCare MCU.",
    image: "/media/facilities/coe-mcu-promo-banner.webp",
    objectPosition: "78% 16%",
    primaryCtaLabel: "Lihat Profil & Jadwal dr. Al Imroatus, Sp.PD",
    primaryCtaHref: "/dokter/al-imroatus-sholihah",
    highlights: [
      "Konsultasi keluhan dewasa: diabetes, darah tinggi, kolesterol, tiroid, asam urat, dan lambung.",
      "Layanan Medical Check-Up (PrimeCare MCU), rekam jantung EKG, dan evaluasi sebelum operasi.",
      "Profil dokter memuat jadwal praktik dan pilihan untuk mengajukan janji.",
    ],
    paragraphs: [
      "dr. Al Imroatus Sholihah, Sp.PD praktik di Poli Penyakit Dalam RSIA Melinda DHAI Kediri, Jl. Balowerti II No. 59. Lihat jadwalnya pada profil dokter sebelum berkunjung.",
      "Pasien dewasa dapat berkonsultasi tentang keluhan penyakit dalam atau menanyakan pemeriksaan yang tercakup dalam paket PrimeCare MCU.",
      "Selain melayani pasien dewasa, Poli Penyakit Dalam juga bekerja sama langsung dengan dokter kandungan dalam mendampingi ibu hamil yang memiliki tekanan darah tinggi, gula darah tinggi, anemia, atau keluhan tiroid.",
    ],
  },
  {
    slug: MELINDAOS_NEWS_SLUG,
    badge: "Transformasi Digital",
    publishedDate: "November 2026",
    publishedAtIso: "2026-11-25",
    readMinutes: 3,
    title:
      "MelindaOS: 14 Bulan Membangun Platform AI untuk Tata Kelola Rumah Sakit",
    cardSubtitle: "Arsitektur Data Operasional, Basis Pengetahuan, dan AI",
    excerpt:
      "MelindaOS membantu tim RSIA Melinda menata prosedur, mengelola pekerjaan administrasi, dan memantau operasional rumah sakit. Baca bagaimana dr. Ferdi mengembangkannya selama 14 bulan.",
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
    publishedAtIso: "2026-11-20",
    readMinutes: 3,
    title:
      "Program Rujukan Cepat Satu Halaman untuk Bidan, Klinik & Puskesmas Mitra",
    cardSubtitle: "Lembar Rujukan Pasien Tanpa Akun",
    excerpt:
      "Bidan, klinik, dan puskesmas dapat menggunakan Rujukan Cepat untuk memberi kabar kepada tim RSIA Melinda sebelum pasien tiba. Lembar rujukan bisa dibuka tanpa akun.",
    image: "/media/news/berita-rujukan-cepat.webp",
    objectPosition: "50% 40%",
    primaryCtaLabel: "Buka Halaman Rujukan Cepat",
    primaryCtaHref: "/rujukan-cepat",
    highlights: [
      "Buka lembar Rujukan Cepat melalui situs rumah sakit tanpa membuat akun.",
      "Formulir di situs juga dapat menyusun ringkasan rujukan untuk dikirim melalui WhatsApp.",
      "Hubungi tim IGD di 0354-691016 untuk mengonfirmasi penerimaan rujukan atau koordinasi ambulans.",
    ],
    paragraphs: [
      "Rujukan Cepat membantu bidan, klinik, dan puskesmas memberi kabar ke RSIA Melinda sebelum pasien tiba. Tautan utama membuka lembar rujukan MelindaOS, yang dapat diakses dari ponsel.",
      "Tim perujuk dapat mengisi informasi pengirim, unit tujuan, kebutuhan ambulans, dan ringkasan kondisi pasien sesuai permintaan di lembar rujukan.",
      "Untuk memastikan penerimaan pasien, hubungi petugas IGD. Lokasi tujuan adalah RSIA Melinda DHAI Kediri di Jl. Balowerti II No. 59.",
    ],
  },
  {
    slug: "rencana-pembangunan-sky-bridge-rsia-melinda",
    badge: "Pengembangan Fasilitas",
    publishedDate: "November 2026",
    publishedAtIso: "2026-11-15",
    readMinutes: 3,
    title:
      "Rencana Sky Bridge Penghubung Gedung RSIA Melinda",
    cardSubtitle: "Jembatan Tertutup Ramah Ibu Hamil, Kursi Roda & Transfer Medis",
    excerpt:
      "RSIA Melinda merencanakan jembatan penghubung tertutup antargedung. Baca tujuan rencana pembangunan dan lihat ilustrasi konsepnya.",
    image: "/media/news/sky-bridge-blueprint.webp",
    imageAlt: "Ilustrasi blueprint jembatan tertutup yang menghubungkan dua gedung rumah sakit",
    imageCaption: "Ilustrasi konsep Sky Bridge RSIA Melinda",
    objectPosition: "50% 47%",
    primaryCtaLabel: "Lihat Kamar & Fasilitas",
    primaryCtaHref: "/rumah-sakit",
    highlights: [
      "Jembatan penghubung tertutup yang melindungi pasien dari panas dan hujan.",
      "Rancangan lantai rata mempertimbangkan akses kursi roda, tempat tidur pasien, dan inkubator.",
      "Mempermudah perpindahan antar-unit tanpa harus menyeberangi jalan.",
    ],
    paragraphs: [
      "RSIA Melinda merancang akses antargedung untuk membantu perpindahan pasien dan peralatan medis.",
      "Sky Bridge direncanakan sebagai jembatan tertutup di atas jalan yang menghubungkan gedung pelayanan.",
      "Rancangan mempertimbangkan akses bagi ibu hamil, anak, dan pasien setelah operasi. Gambar pada halaman ini menunjukkan konsep pembangunan.",
    ],
  },
] as const;

export function getMelindaNewsBySlug(slug: string): MelindaNewsItem | undefined {
  return MELINDA_NEWS.find((item) => item.slug === slug);
}
