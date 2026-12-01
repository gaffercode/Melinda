// Single Source of Truth (SSOT) for RSIA Melinda DHAI Kediri institution profile, facilities, rooms, history & leadership.

export type RegionFilter =
  | "Semua"
  | "Rumah Sakit Utama"
  | "Gawat Darurat & NICU"
  | "Poliklinik & Diagnostik"
  | "Rawat Inap & Persalinan";

export interface InpatientRoomClass {
  id: string;
  name: string;
  classLabel: string;
  bedsLabel: string;
  pricePerNight: string;
  sizeSqm: string;
  photo: string;
  bpjsNote?: string;
  tagline: string;
  highlights: string[];
}

export interface HospitalBranch {
  slug: string;
  name: string;
  shortName: string;
  city: string;
  province: string;
  region: Exclude<RegionFilter, "Semua">;
  address: string;
  emergencyPhone: string;
  generalPhone: string;
  accreditation: string;
  bedsCount: number;
  coeSlugs: string[];
  featuredBadge: string;
  operatingHours: string;
  bpjsAccepted: boolean;
  image: string;
  summary: string;
  facilities: string[];
}

export interface HistoryMilestone {
  period: string;
  title: string;
  items: string[];
}

export interface LeadershipMember {
  name: string;
  title: string;
  group: "Komisaris" | "Direksi" | "Manajemen" | "Komite Medik";
  quote?: string;
}

export const HOSPITAL_INFO = {
  brandName: "RSIA Melinda DHAI Kediri",
  shortName: "RSIA Melinda DHAI",
  legalEntity: "PT. Adianda Melinda Putri Iskandar",
  skMenkumham: "SK Menkumham C-15255 HT.01.01.TH.2001",
  foundedYear: 2001,
  foundedDateDisplay: "6 Juni 2001",
  accreditation: "Terakreditasi LARS",
  address: "Jl. Balowerti II No. 59, Kota Kediri, Jawa Timur 64121",
  city: "Kota Kediri",
  province: "Jawa Timur",
  timezone: "Asia/Jakarta",
  whatsappNumber: "628113650101",
  whatsappDisplay: "+62 811-3650-101",
  admissionPhone: "0354-691016",
  admissionTelHref: "tel:+62354691016",
  instagramHandle: "@rsia.melinda",
  instagramUrl: "https://www.instagram.com/rsia.melinda/",
  tiktokHandle: "@rsia.melinda.kediri",
  tiktokUrl: "https://www.tiktok.com/@rsia.melinda.kediri",
  mapsQueryUrl: "https://maps.google.com/?q=RSIA+Melinda+Kediri+Jl+Balowerti+II+No+59",
  websiteUrl: "https://melinda.co.id",
  staffPortalUrl: "https://melindaos.app",
  staffPortalLabel: "Portal MelindaOS",
  tagline: "Advancing Maternal-Child Wellness: Joyful Service, Familial Commitment",
  vision:
    "Menjadi rumah sakit ibu dan anak pilihan utama keluarga di Kediri Raya dan sekitarnya.",
  missions: [
    "Memberikan layanan medis ibu dan anak yang aman, cepat, dan tepercaya.",
    "Merawat setiap pasien dengan hangat serta melibatkan keluarga dalam setiap proses perawatan.",
    "Mengembangkan keahlian tim medis dengan dukungan alat pemeriksaan dan layanan digital modern.",
    "Bekerja sama erat dengan bidan, klinik, dan puskesmas di Kediri Raya.",
  ],
  director: {
    name: "dr. Ferdi Iskandar, S.H., M.Kn., C.L.M., CMCD",
    role: "Direktur Utama RSIA Melinda DHAI Kediri",
    tenure: "2016–sekarang",
    photo: "/media/brand/director-ferdi.webp",
    deskPhoto: "/media/brand/director-ferdi-desk.webp",
    signature: "/media/brand/director-signature.webp",
    welcomeGreeting: "Selamat datang di situs resmi RSIA Melinda DHAI Kediri.",
    quote:
      "Sejak 2001, RSIA Melinda DHAI Kediri melayani ibu, bayi baru lahir, dan keluarga. Tim kami mengutamakan keselamatan dan kenyamanan pasien, dengan dukungan fasilitas kesehatan dan teknologi digital.",
    welcomeParagraphs: [
      "Selamat datang di situs resmi RSIA Melinda DHAI Kediri.",
      "Sejak 2001, RSIA Melinda DHAI Kediri melayani ibu, bayi baru lahir, dan keluarga. Tim kami mengutamakan keselamatan dan kenyamanan pasien, dengan dukungan fasilitas kesehatan dan teknologi digital.",
      "Pelayanan kami didukung oleh staf, dokter, perawat, bidan, dan tenaga pendukung medis di RSIA Melinda DHAI Kediri. Saya berterima kasih kepada seluruh tim atas dedikasinya dalam merawat setiap pasien dan mendampingi keluarga.",
      "Di situs ini, Anda dapat melihat layanan medis, memeriksa jadwal dokter, mengenal program kesehatan, dan mengajukan pendaftaran.",
      "Terima kasih telah mempercayakan RSIA Melinda DHAI Kediri sebagai mitra kesehatan keluarga Anda.",
    ],
    welcomeSignoff: "Salam sehat,",
  },
  bedSummary: {
    totalBeds: 42,
    breakdown: [
      { label: "VIP", beds: 4, note: "Tulip, Rafflesia & Neonatus VIP" },
      { label: "Kelas 1", beds: 6, note: "Alamanda, Anggrek & Neonatus Kelas 1" },
      { label: "Kelas 2", beds: 14, note: "Bougenville, Flamboyan & Neonatus Kelas 2" },
      { label: "Kelas 3 (KRIS)", beds: 16, note: "Aster KRIS BPJS & Neonatus Kelas 3" },
      { label: "NICU Intensif", beds: 2, note: "Inkubator intensif & alat bantu napas bayi" },
    ],
  },
} as const;

export function buildWhatsAppUrl(message = ""): string {
  const clean = message.trim();
  const base = `https://api.whatsapp.com/send?phone=${HOSPITAL_INFO.whatsappNumber}`;
  if (!clean) return base;
  return `${base}&text=${encodeURIComponent(clean)}`;
}

export const HOSPITAL_BRANCHES: readonly HospitalBranch[] = [
  {
    slug: "rsia-melinda-dhai-kediri",
    name: "RSIA Melinda DHAI Kediri — Kampus Utama",
    shortName: "RSIA Melinda DHAI",
    city: "Kota Kediri",
    province: "Jawa Timur",
    region: "Rumah Sakit Utama",
    address: "Jl. Balowerti II No. 59, Kota Kediri, Jawa Timur 64121",
    emergencyPhone: "0354-691016",
    generalPhone: "+62 811-3650-101 (WA Admission)",
    accreditation: "Terakreditasi LARS",
    bedsCount: 42,
    coeSlugs: [
      "ibu-dan-anak",
      "obgyn-fetomaternal",
      "anak-perinatologi",
      "penyakit-dalam",
      "laktasi-nutrisi",
      "anestesi-perioperatif",
      "diagnostik-nipt",
      "gawat-darurat-igd",
    ],
    featuredBadge: "Rumah Sakit Ibu & Anak Kediri",
    operatingHours: "IGD, Kamar Bersalin & Rawat Inap 24 Jam | Poliklinik Sesuai Jadwal",
    bpjsAccepted: true,
    image: "/media/facilities/hospital-galeri-1.webp",
    summary:
      "Rumah sakit khusus ibu dan anak yang melayani masyarakat Kediri sejak 6 Juni 2001. Tersedia 42 tempat tidur rawat inap, 20 box bayi, dan 2 bed NICU dalam satu lokasi terpadu.",
    facilities: [
      "IGD ibu, bayi, anak & umum 24 jam",
      "Kamar Bersalin (VK) & Kamar Operasi SC ERACS",
      "20 Box Neonatus & 2 Bed NICU",
      "USG 4D & skrining kromosom janin M-NIPT",
      "8 Depo Farmasi & antar obat Hay Melinda",
    ],
  },
  {
    slug: "instalasi-gawat-darurat-dan-nicu-melinda",
    name: "Instalasi Gawat Darurat (IGD) 24 Jam & NICU",
    shortName: "IGD 24 Jam & NICU",
    city: "Kota Kediri",
    province: "Jawa Timur",
    region: "Gawat Darurat & NICU",
    address: "Jl. Balowerti II No. 59, Kota Kediri (Akses IGD & Ambulance 24 Jam)",
    emergencyPhone: "0354-691016",
    generalPhone: "+62 811-3650-101",
    accreditation: "Buka 24 Jam Setiap Hari",
    bedsCount: 22,
    coeSlugs: ["gawat-darurat-igd", "anak-perinatologi", "anestesi-perioperatif"],
    featuredBadge: "Siaga 24 Jam",
    operatingHours: "Buka 24 Jam Setiap Hari Termasuk Hari Libur",
    bpjsAccepted: true,
    image: "/media/facilities/igd-24jam.webp",
    summary:
      "Unit gawat darurat 24 jam yang terhubung langsung ke Kamar Bersalin, Kamar Operasi, ruang NICU, dan layanan penjemputan ambulance.",
    facilities: [
      "Penanganan cepat tanda bahaya kehamilan & persalinan darurat",
      "2 Bed NICU dengan ventilator & fototerapi bayi kuning",
      "20 Box perawatan bayi baru lahir",
      "Armada ambulance jemput pasien 24 jam",
      "Menerima pasien darurat BPJS tanpa surat rujukan",
    ],
  },
  {
    slug: "poliklinik-spesialis-dan-diagnostik-melinda",
    name: "Poliklinik Spesialis, Laktasi & Penunjang Medis",
    shortName: "Poliklinik & Diagnostik",
    city: "Kota Kediri",
    province: "Jawa Timur",
    region: "Poliklinik & Diagnostik",
    address: "Jl. Balowerti II No. 59, Kota Kediri, Jawa Timur 64121",
    emergencyPhone: "0354-691016",
    generalPhone: "+62 811-3650-101",
    accreditation: "Terakreditasi LARS",
    bedsCount: 8,
    coeSlugs: ["obgyn-fetomaternal", "anak-perinatologi", "penyakit-dalam", "laktasi-nutrisi", "diagnostik-nipt"],
    featuredBadge: "Poliklinik Spesialis",
    operatingHours: "Senin–Sabtu Sesuai Jadwal | Minggu Private Clinic OBGYN",
    bpjsAccepted: true,
    image: "/media/facilities/poliklinik-spesialis.webp",
    summary:
      "Layanan rawat jalan untuk ibu, anak, dan keluarga: Poli Kandungan, Poli Anak, Penyakit Dalam, Konseling Laktasi, Poli Umum, laboratorium, radiologi, dan antar obat Hay Melinda.",
    facilities: [
      "USG 4D, USG transvaginal & rekam detak jantung janin (CTG)",
      "Tes darah skrining kromosom janin M-NIPT & HPV DNA",
      "Poli tumbuh kembang & imunisasi anak lengkap IDAI",
      "Laboratorium klinik, EKG & radiologi Babygram",
      "Layanan antar obat resep ke rumah Hay Melinda",
    ],
  },
  {
    slug: "paviliun-persalinan-dan-rawat-inap-melinda",
    name: "Paviliun Persalinan & Rawat Inap Keluarga (VIP – KRIS)",
    shortName: "Rawat Inap VIP–KRIS",
    city: "Kota Kediri",
    province: "Jawa Timur",
    region: "Rawat Inap & Persalinan",
    address: "Jl. Balowerti II No. 59, Kota Kediri, Jawa Timur 64121",
    emergencyPhone: "0354-691016",
    generalPhone: "+62 811-3650-101",
    accreditation: "Standar KRIS & LARS",
    bedsCount: 42,
    coeSlugs: ["ibu-dan-anak", "laktasi-nutrisi", "anestesi-perioperatif"],
    featuredBadge: "ERACS, Dapur Sehat Jawa & Foto Bayi",
    operatingHours: "Perawatan & Rawat Gabung Ibu-Bayi 24 Jam",
    bpjsAccepted: true,
    image: "/media/facilities/paviliun-persalinan-rawat-inap.webp",
    summary:
      "Kamar pemulihan yang bersih dan tenang untuk persalinan normal, operasi sesar ERACS, maupun rawat inap anak—tersedia dari VIP Tulip hingga Kelas 3 standar KRIS BPJS.",
    facilities: [
      "VIP Tulip (bed elektrik & kitchen-set) dan VIP Rafflesia",
      "Kelas 1 Anggrek & Alamanda dengan air hangat",
      "Kelas 2 Flamboyan & Bougenville dengan tirai privasi",
      "Kelas 3 Aster berstandar KRIS BPJS Kesehatan",
      "Menu Dapur Sehat Jawa & foto bayi baru lahir",
    ],
  },
] as const;

export const INPATIENT_ROOM_CLASSES: readonly InpatientRoomClass[] = [
  {
    id: "vip-tulip",
    name: "VIP — Tulip",
    classLabel: "VIP",
    bedsLabel: "1 Bed Pasien Elektrik + Sofa Bed Keluarga",
    pricePerNight: "Konfirmasi Tarif via WA Admission",
    sizeSqm: "1 Bed Privat",
    photo: "/media/rooms/vip-tulip-ruang.webp",
    tagline: "Kamar privat lega dengan tempat tidur elektrik dan kitchen-set keluarga.",
    highlights: [
      "1 Bed pasien elektrik privat & sofa bed penunggu",
      "Kitchen-set, kulkas pribadi, Smart TV & AC",
      "Kamar mandi dalam dengan water heater",
      "Lemari pasien, meja makan pasien & welcome drink",
    ],
  },
  {
    id: "vip-rafflesia",
    name: "VIP — Rafflesia",
    classLabel: "VIP",
    bedsLabel: "1 Bed Pasien Privat (Konfigurasi BPJS 2 Bed)",
    pricePerNight: "Menerima Umum, Asuransi & BPJS",
    sizeSqm: "VIP / Rawat Gabung",
    photo: "/media/rooms/vip-rafflesia.webp",
    bpjsNote: "Konfigurasi khusus BPJS 2 Bed",
    tagline: "Ruang privat yang hangat untuk pemulihan persalinan dan rawat gabung.",
    highlights: [
      "1 Bed pasien privat (konfigurasi khusus BPJS 2 Bed)",
      "Sofa bed penunggu, Smart TV, AC & kulkas",
      "Kamar mandi dalam dengan water heater",
      "Lemari pasien, overbed table & welcome drink",
    ],
  },
  {
    id: "kelas1-anggrek",
    name: "Kelas 1 — Anggrek",
    classLabel: "Kelas 1",
    bedsLabel: "1 Bed Pasien (Konfigurasi BPJS 2 Bed)",
    pricePerNight: "Menerima Umum, Asuransi & BPJS",
    sizeSqm: "Kelas 1",
    photo: "/media/rooms/kelas1-anggrek.webp",
    bpjsNote: "Konfigurasi BPJS 2 Bed",
    tagline: "Kamar rawat inap tenang dengan sofa bed penunggu dan air hangat.",
    highlights: [
      "Bed pasien nyaman (konfigurasi BPJS 2 Bed)",
      "Sofa bed penunggu, AC, Smart TV & kulkas",
      "Kamar mandi dalam dengan water heater",
      "Lemari pasien, overbed table & welcome drink",
    ],
  },
  {
    id: "kelas1-alamanda",
    name: "Kelas 1 — Alamanda",
    classLabel: "Kelas 1",
    bedsLabel: "2 Bed Pasien dengan Tirai Privasi",
    pricePerNight: "Menerima Umum, Asuransi & BPJS",
    sizeSqm: "Kelas 1 (2 Bed)",
    photo: "/media/rooms/kelas1-alamanda.webp",
    bpjsNote: "Konfigurasi BPJS 2 Bed",
    tagline: "Ruang terang dan nyaman untuk pemulihan ibu dan perawatan anak.",
    highlights: [
      "2 Bed pasien nyaman dengan tirai privasi",
      "Sofa bed penunggu, AC, Smart TV & kulkas",
      "Kamar mandi dalam dengan water heater",
      "Lemari pasien, overbed table & welcome drink",
    ],
  },
  {
    id: "kelas2-flamboyan",
    name: "Kelas 2 — Flamboyan",
    classLabel: "Kelas 2",
    bedsLabel: "3 Bed Pasien dengan Sekat Privasi",
    pricePerNight: "Menerima Umum, Asuransi & BPJS",
    sizeSqm: "Kelas 2 (3 Bed)",
    photo: "/media/rooms/kelas2-flamboyan.webp",
    tagline: "Kamar 3 bed yang bersih dengan tirai privasi dan fasilitas lengkap.",
    highlights: [
      "3 Bed pasien dengan sekat privasi bersih",
      "Kursi penunggu tiap bed, AC & Smart TV",
      "Lemari pasien & overbed table",
      "Kamar mandi dalam higienis",
    ],
  },
  {
    id: "kelas2-bougenville",
    name: "Kelas 2 — Bougenville",
    classLabel: "Kelas 2",
    bedsLabel: "4 Bed Pasien Nyaman",
    pricePerNight: "Menerima Umum, Asuransi & BPJS",
    sizeSqm: "Kelas 2 (4 Bed)",
    photo: "/media/rooms/kelas2-bougenville.webp",
    tagline: "Ruang rawat inap bersih dan ramah anak dengan perawat jaga 24 jam.",
    highlights: [
      "4 Bed pasien nyaman dengan sekat privasi",
      "Kursi penunggu, AC & TV",
      "Lemari pakaian & overbed table",
      "Kamar mandi dalam bersih & perawat 24 jam",
    ],
  },
  {
    id: "kelas3-aster",
    name: "Kelas 3 — Aster (Standar KRIS BPJS)",
    classLabel: "Kelas 3",
    bedsLabel: "8 Bed Standar KRIS BPJS Kesehatan",
    pricePerNight: "Melayani Peserta JKN / BPJS & Umum",
    sizeSqm: "Standar KRIS",
    photo: "/media/rooms/kelas3-aster.webp",
    bpjsNote: "Memenuhi standar Kelas Rawat Inap Standar (KRIS) BPJS",
    tagline: "Kamar berstandar KRIS BPJS yang bersih, ber-AC, dan diawasi perawat 24 jam.",
    highlights: [
      "Bed pasien sesuai standar Kelas Rawat Inap Standar (KRIS) BPJS",
      "Kursi penunggu, AC & TV",
      "Lemari pasien & overbed table",
      "Kamar mandi dalam aksesibel & perawatan 24 jam",
    ],
  },
  {
    id: "neonatus-nicu",
    name: "Ruang Neonatus & NICU",
    classLabel: "Neonatus & NICU",
    bedsLabel: "20 Box Bayi Neonatus + 2 Bed NICU",
    pricePerNight: "Perawatan Bayi 24 Jam",
    sizeSqm: "22 Unit Bayi",
    photo: "/media/facilities/tumbuh-kembang.webp",
    bpjsNote: "20 Box Bayi Neonatus + 2 Bed NICU Intensif",
    tagline: "Perawatan khusus bayi baru lahir, bayi kuning, dan bayi prematur 24 jam.",
    highlights: [
      "20 Box & inkubator bayi baru lahir",
      "2 Bed NICU dengan alat bantu napas bayi",
      "Terapi sinar biru (fototerapi) & monitor bayi",
      "Dukungan rawat gabung & konseling menyusui dini",
    ],
  },
] as const;

export const HISTORY_MILESTONES: readonly HistoryMilestone[] = [
  {
    period: "6 Juni 2001",
    title: "Berdirinya RSIA Melinda Kediri",
    items: [
      "Resmi berdiri di bawah PT. Adianda Melinda Putri Iskandar (SK Menkumham C-15255 HT.01.01.TH.2001).",
      "Memulai layanan kesehatan khusus ibu dan anak di Jl. Balowerti II No. 59, Kota Kediri.",
    ],
  },
  {
    period: "2005–2010",
    title: "Penguatan Ruang Bersalin & Operasi",
    items: [
      "Membangun ruang bersalin dan kamar operasi berstandar keselamatan medis.",
      "Menyediakan laboratorium dasar dan memperluas kerja sama dengan bidan di Kediri.",
    ],
  },
  {
    period: "2011–2015",
    title: "Penambahan Spesialis & IGD 24 Jam",
    items: [
      "Menghadirkan pemeriksaan USG modern dan Poli Tumbuh Kembang Anak.",
      "Membuka layanan gawat darurat 24 jam dengan dukungan dokter spesialis.",
    ],
  },
  {
    period: "2016–2020",
    title: "Pembaruan Kamar & Layanan Keluarga",
    items: [
      "Menambah pilihan kamar rawat inap VIP hingga Kelas 3 dan layanan Baby Newborn Photography.",
      "Memperluas konseling menyusui dan edukasi ibu hamil bersama dr. Ferdi Iskandar.",
    ],
  },
  {
    period: "2021–Sekarang",
    title: "Layanan Digital, SC ERACS & Akreditasi LARS",
    items: [
      "Meraih akreditasi LARS dan merenovasi ruang perawatan agar semakin nyaman.",
      "Menghadirkan SC ERACS, tes M-NIPT, dan antar obat Hay Melinda.",
    ],
  },
] as const;

export const LEADERSHIP_TEAM: readonly LeadershipMember[] = [
  {
    name: "dr. Ferdi Iskandar, S.H., M.Kn., C.L.M., CMCD",
    title: "Direktur Utama RSIA Melinda DHAI Kediri",
    group: "Direksi",
    quote:
      "Kami ingin setiap pasien merasakan keramahan seperti keluarga sendiri, sekaligus memperoleh manfaat dari standar klinis terbaik.",
  },
  {
    name: "Widya Putimelinda, S.Psi., M.M.",
    title: "Wakil Direktur SDM dan Keuangan & Komisaris",
    group: "Direksi",
  },
  {
    name: "Heri Cahyono",
    title: "Plt. Wakil Direktur Operasional & Kepala Bagian Pelayanan Penunjang",
    group: "Direksi",
  },
  {
    name: "Oriza Rahmawati, A.Md.Keb.",
    title: "Kepala Bagian SDM dan Layanan Umum",
    group: "Manajemen",
  },
  {
    name: "Rahayu Wahyuni",
    title: "Kepala Keuangan",
    group: "Manajemen",
  },
  {
    name: "Amalya Rizki Susanti, A.Md.Keb.",
    title: "Kepala Bagian Pelayanan Klinis",
    group: "Manajemen",
  },
  {
    name: "Ibu Hj. Eva Meliandri",
    title: "Komisaris",
    group: "Komisaris",
  },
  {
    name: "dr. Dibya Arfianda, Sp.OG., M.Ked.Klin.",
    title: "Komisaris & Ketua Komite Medik",
    group: "Komisaris",
    quote:
      "Komisaris dan Manajemen bergerak sebagai satu tim untuk menciptakan pelayanan berkelanjutan bagi seluruh keluarga pasien.",
  },
  {
    name: "dr. Boyong Baskoro, Sp.OG",
    title: "Anggota Komite Medik • Spesialis OBGYN",
    group: "Komite Medik",
  },
  {
    name: "dr. Dedi Wahyu Indrawijaya",
    title: "Anggota Komite Medik • Poli Umum",
    group: "Komite Medik",
  },
] as const;

/** One box in the organisational chart; every box names its holder (Gaffer, 2026-12-01). */
export interface OrgChartNode {
  id: string;
  title: string;
  holder: string;
  children?: readonly OrgChartNode[];
}

/** Takes the holder's name from LEADERSHIP_TEAM so names live in one place; fails the build if a title drifts. */
function leaderName(title: string): string {
  const member = LEADERSHIP_TEAM.find((m) => m.title === title);
  if (!member) throw new Error(`ORG_CHART: no LEADERSHIP_TEAM member titled "${title}"`);
  return member.name;
}

/**
 * Reporting structure shown on /tentang-kami#manajemen, following the hospital's official
 * organisational chart 2026 (MelindaOS `knowledge/01_HOSPITAL/organization/structure_2026.yaml`,
 * chosen by Gaffer on 2026-12-01). Posts already in LEADERSHIP_TEAM take their name from there;
 * unit heads are copied by hand. Heri Cahyono stays Plt. Wadir Operasional as on the rest of the site.
 */
export const ORG_CHART: OrgChartNode = {
  id: "direktur",
  title: "Direktur Utama",
  holder: leaderName("Direktur Utama RSIA Melinda DHAI Kediri"),
  children: [
    {
      id: "komite-medik",
      title: "Ketua Komite Medik",
      holder: leaderName("Komisaris & Ketua Komite Medik"),
    },
    {
      id: "wadir-operasional",
      title: "Plt. Wakil Direktur Operasional",
      holder: leaderName("Plt. Wakil Direktur Operasional & Kepala Bagian Pelayanan Penunjang"),
      children: [
        {
          id: "bagian-pelayanan",
          title: "Kepala Bagian Pelayanan",
          holder: leaderName("Kepala Bagian Pelayanan Klinis"),
          children: [
            { id: "unit-bersalin", title: "Unit Bersalin / VK", holder: "Iin Purnamawati, A.Md.Keb." },
            { id: "rawat-inap", title: "Rawat Inap", holder: "Novi Rahayu Wakhidatul Fitriyah, A.Md.Keb." },
            { id: "rawat-jalan", title: "Rawat Jalan / Poliklinik", holder: "Erna Nita Aprilia, A.Md.Keb." },
            { id: "ruang-anak", title: "Ruang Anak / Neonatus", holder: "Yasta Vida Oktavyati, A.Md.Keb." },
            { id: "kamar-operasi", title: "Kamar Operasi (OK)", holder: "Anggi Apriliawati, A.Md.Kep." },
          ],
        },
        {
          id: "bagian-umum",
          title: "Kepala Bagian Umum",
          holder: leaderName("Kepala Bagian SDM dan Layanan Umum"),
          children: [
            { id: "layanan-pasien", title: "Layanan Pasien / Resepsionis", holder: "Aura Nurin Fauziah" },
            { id: "keamanan", title: "Keamanan (Security)", holder: "Sukemi" },
            { id: "ipsrs", title: "Sarana & Prasarana (IPSRS)", holder: "Alisabet" },
            { id: "kebersihan", title: "Kebersihan, Lingkungan & Linen", holder: "Kukuh Bashu Dewa Santoso" },
          ],
        },
        {
          id: "bagian-penunjang",
          title: "Kepala Bagian Penunjang",
          holder: leaderName("Plt. Wakil Direktur Operasional & Kepala Bagian Pelayanan Penunjang"),
          children: [
            { id: "rmik", title: "Informasi Kesehatan & RMIK", holder: "Jamilatul Imroatussolihah, A.Md.Kes." },
            { id: "laboratorium", title: "Laboratorium", holder: "Achmad Sholeh, A.Md.A.K." },
            { id: "farmasi", title: "Farmasi", holder: "Siska Ayu Wardani, S.Farm., Apt." },
            { id: "gizi", title: "Instalasi Gizi", holder: "Afivatus Sholichah" },
          ],
        },
      ],
    },
    {
      id: "wadir-sdm-keuangan",
      title: "Wakil Direktur SDM & Keuangan",
      holder: leaderName("Wakil Direktur SDM dan Keuangan & Komisaris"),
      children: [
        { id: "sdm", title: "Kepala SDM", holder: leaderName("Kepala Bagian SDM dan Layanan Umum") },
        {
          id: "keuangan",
          title: "Kepala Keuangan",
          holder: leaderName("Kepala Keuangan"),
          children: [
            { id: "kasir", title: "Kasir & Pembayaran", holder: "Masfiah Sri Lestari" },
            { id: "casemix", title: "Casemix & Klaim", holder: "Fadhian Dhea Cavrista Wijaya" },
            { id: "asuransi", title: "Asuransi & Penjaminan", holder: "Destri Aprilia, S.M." },
          ],
        },
      ],
    },
  ],
};

/**
 * Governance chart above the organisational chart on /tentang-kami#manajemen (Gaffer, 2026-12-01:
 * the Komisaris, Direksi & Komite Medik list becomes a chart too). Every name comes from
 * LEADERSHIP_TEAM; the Director's branches follow ORG_CHART. The board box lists all three members.
 */
export const GOVERNANCE_CHART: OrgChartNode = {
  id: "dewan-komisaris",
  title: "Dewan Komisaris",
  holder: [
    leaderName("Komisaris"),
    leaderName("Komisaris & Ketua Komite Medik"),
    leaderName("Wakil Direktur SDM dan Keuangan & Komisaris"),
  ].join("\n"),
  children: [
    {
      id: "gov-direktur",
      title: "Direktur Utama",
      holder: leaderName("Direktur Utama RSIA Melinda DHAI Kediri"),
      children: [
        {
          id: "gov-komite-medik",
          title: "Ketua Komite Medik",
          holder: leaderName("Komisaris & Ketua Komite Medik"),
          children: [
            { id: "gov-komite-obgyn", title: "Anggota Komite Medik, Spesialis OBGYN", holder: leaderName("Anggota Komite Medik • Spesialis OBGYN") },
            { id: "gov-komite-umum", title: "Anggota Komite Medik, Poli Umum", holder: leaderName("Anggota Komite Medik • Poli Umum") },
          ],
        },
        {
          id: "gov-wadir-operasional",
          title: "Plt. Wakil Direktur Operasional",
          holder: leaderName("Plt. Wakil Direktur Operasional & Kepala Bagian Pelayanan Penunjang"),
        },
        {
          id: "gov-wadir-sdm-keuangan",
          title: "Wakil Direktur SDM & Keuangan",
          holder: leaderName("Wakil Direktur SDM dan Keuangan & Komisaris"),
        },
      ],
    },
  ],
};

export const HOSPITAL_GALLERY_MEDIA: readonly {
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}[] = [
  {
    src: "/media/facilities/hospital-galeri-1.webp",
    alt: "Area pelayanan dan ruang perawatan RSIA Melinda DHAI Kediri",
    caption: "Suasana Pelayanan RSIA Melinda DHAI Kediri",
  },
  {
    src: "/media/facilities/resepsionis.webp",
    alt: "Area resepsionis dan pendaftaran pasien RSIA Melinda DHAI Kediri",
    caption: "Resepsionis & Pendaftaran Pasien",
  },
  {
    src: "/media/facilities/hospital-galeri-2.webp",
    alt: "Fasilitas ruang tunggu dan koridor RSIA Melinda DHAI Kediri",
    caption: "Ruang Tunggu Ibu & Anak",
  },
  {
    src: "/media/rooms/vip-tulip-sudut-lain.webp",
    alt: "Sudut lain kamar rawat inap VIP Tulip RSIA Melinda DHAI Kediri",
    caption: "Kamar Rawat Inap VIP Tulip",
    objectPosition: "50% 72%",
  },
  {
    src: "/media/facilities/hospital-galeri-4.webp",
    alt: "Lingkungan klinis bersih RSIA Melinda DHAI Kediri",
    caption: "Kebersihan & Keselamatan Ruang Klinis",
  },
  {
    src: "/media/facilities/hospital-galeri-5.webp",
    alt: "Unit pelayanan kesehatan ibu dan anak RSIA Melinda DHAI Kediri",
    caption: "Melayani Keluarga Kediri Sejak 2001",
  },
] as const;

export function getHospitalBySlug(slug: string): HospitalBranch | undefined {
  return HOSPITAL_BRANCHES.find((h) => h.slug === slug);
}
