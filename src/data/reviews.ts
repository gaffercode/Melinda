export interface PublicGoogleReview {
  id: string;
  authorInitials: string;
  authorLabel: string;
  badgeLabel: string;
  avatarBg: string;
  serviceTag: string;
  relativeTime: string;
  rating: number;
  comment: string;
  ownerReplied?: boolean;
}

export const FALLBACK_GOOGLE_REVIEWS: readonly PublicGoogleReview[] = [
  {
    id: "rev-eracs",
    authorInitials: "AP",
    authorLabel: "Ny. A. P.",
    badgeLabel: "Local Guide • Kediri",
    avatarBg: "#0b646b",
    serviceTag: "Persalinan SC ERACS & VIP",
    relativeTime: "Baru saja • Minggu ini",
    rating: 5,
    comment:
      "Alhamdulillah pengalaman melahirkan metode ERACS di RSIA Melinda sangat menenangkan. Dokter Sp.OG, dokter anestesi, bidan, dan perawat sangat sabar mendampingi sampai proses menyusui hari pertama.",
    ownerReplied: true,
  },
  {
    id: "rev-obgyn",
    authorInitials: "RD",
    authorLabel: "Tn. R. & Ny. D.",
    badgeLabel: "Ulasan Terverifikasi",
    avatarBg: "#ee6225",
    serviceTag: "USG 4D & Saturday Clinic",
    relativeTime: "4 hari lalu",
    rating: 5,
    comment:
      "Penjelasan dokter saat kontrol USG 4D detail dan tidak terburu-buru. Jadwal akhir pekan sangat membantu suami ikut mendampingi, ditambah resep bisa diantar ke rumah lewat Hay Melinda.",
    ownerReplied: true,
  },
  {
    id: "rev-anak",
    authorInitials: "SW",
    authorLabel: "Ny. S. W.",
    badgeLabel: "Local Guide • Kediri Raya",
    avatarBg: "#0e7c86",
    serviceTag: "Poli Anak, Imunisasi & Laktasi",
    relativeTime: "1 minggu lalu",
    rating: 5,
    comment:
      "Ruang tunggunya bersih, ramah anak, dan antrean tertata rapi lewat konfirmasi WhatsApp Admission. Konselor laktasi dan dokter spesialis anak sangat komunikatif menenangkan orang tua baru.",
    ownerReplied: true,
  },
  {
    id: "rev-igd",
    authorInitials: "MK",
    authorLabel: "Tn. M. K.",
    badgeLabel: "Ulasan Terverifikasi",
    avatarBg: "#4a556b",
    serviceTag: "IGD 24 Jam & Penjaminan BPJS",
    relativeTime: "2 minggu lalu",
    rating: 5,
    comment:
      "Saat istri mengalami keluhan darurat malam hari, tim IGD 24 jam sigap langsung menangani tanpa berbelit. Kamar perawatan bersih, ber-AC dingin, dan seluruh staf ramah seperti keluarga sendiri.",
  },
  {
    id: "rev-rasayana",
    authorInitials: "FH",
    authorLabel: "Ny. F. H.",
    badgeLabel: "Keluarga Pasien • Kota Kediri",
    avatarBg: "#0b646b",
    serviceTag: "Rawat Inap VIP Tulip & Rasayana",
    relativeTime: "3 minggu lalu",
    rating: 5,
    comment:
      "Kamar VIP Tulip terasa hangat seperti di rumah sendiri dengan sofa bed keluarga. Sajian nutrisi nifas Rasayana enak dan sesi foto bayi sebelum pulang jadi kenangan manis untuk keluarga kami.",
    ownerReplied: true,
  },
  {
    id: "rev-nipt",
    authorInitials: "BS",
    authorLabel: "Tn. B. S.",
    badgeLabel: "Local Guide • Jawa Timur",
    avatarBg: "#d95218",
    serviceTag: "Skrining M-NIPT & PrimeCare MCU",
    relativeTime: "1 bulan lalu",
    rating: 5,
    comment:
      "Konsultasi skrining kehamilan M-NIPT dan pemeriksaan kesehatan pra-kehamilan dijelaskan sangat runtut dan transparan. Pendaftaran cepat dan lokasi di Balowerti sangat strategis.",
  },
];
