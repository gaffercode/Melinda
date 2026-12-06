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

/** One block of "The Story of Melinda": a paragraph, a sub-heading, or a sentence the source sets in bold. */
export type StoryBlock =
  | { kind: "p"; text: string }
  | { kind: "h"; text: string }
  | { kind: "strong"; text: string };

export interface StoryChapter {
  period: string;
  title: string;
  subtitle?: string;
  blocks: readonly StoryBlock[];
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
  postalCode: "64121",
  geo: {
    latitude: -7.8093923,
    longitude: 112.0126216,
  },
  kemenkesCode: "3571148",
  satusehatId: "1000278102",
  city: "Kota Kediri",
  province: "Jawa Timur",
  timezone: "Asia/Jakarta",
  whatsappNumber: "628113650101",
  whatsappDisplay: "+62 811-3650-101",
  admissionPhone: "0354-691016",
  admissionTelHref: "tel:+62354691016",
  email: "hai@melinda.co.id",
  instagramHandle: "@rsia.melinda",
  instagramUrl: "https://www.instagram.com/rsia.melinda/",
  tiktokHandle: "@rsia.melinda.kediri",
  tiktokUrl: "https://www.tiktok.com/@rsia.melinda.kediri",
  mapsQueryUrl: "https://maps.google.com/?q=RSIA+Melinda+Kediri+Jl+Balowerti+II+No+59",
  websiteUrl: "https://melinda.co.id",
  staffPortalUrl: "https://melindaos.app",
  staffPortalLabel: "Portal MelindaOS",
  // Gaffer, 2026-12-01: the MelindaOS referral sheet is the main referral route on /rujukan-cepat; the WhatsApp form stays as a fallback.
  referralSheetUrl: "https://melindaos.app/rujukan",
  tagline: "Advancing Maternal-Child Wellness: Joyful Service, Familial Commitment",
  // Visi, misi and filosofi pelayanan supplied by Gaffer on 2026-12-01, verbatim.
  vision:
    "Menjadi Rumah Sakit Ibu dan Anak yang terpercaya, bertumbuh, dan memberikan kontribusi bermakna bagi peningkatan kesehatan ibu dan anak serta kesejahteraan keluarga di Kediri dan sekitarnya.",
  missionIntro:
    "Untuk mewujudkan visi menjadi Rumah Sakit Ibu dan Anak yang memberikan manfaat nyata bagi keluarga dan masyarakat di Kediri dan sekitarnya, RSIA Melinda menetapkan misi sebagai berikut:",
  missions: [
    "Menyelenggarakan pelayanan kesehatan ibu dan anak yang profesional, aman, bermutu, dan berorientasi pada keselamatan pasien.",
    "Mengembangkan pelayanan kesehatan maternal dan anak yang komprehensif, berkesinambungan, dan sesuai dengan perkembangan ilmu pengetahuan serta teknologi kedokteran.",
    "Menghadirkan pelayanan yang humanis, penuh empati, menghormati martabat manusia, serta memperhatikan kebutuhan pasien dan keluarga.",
    "Membangun sumber daya manusia yang kompeten, berintegritas, bertanggung jawab, dan memiliki semangat kebersamaan dalam memberikan pelayanan.",
    "Mengembangkan kolaborasi dan kemitraan dengan tenaga kesehatan, fasilitas pelayanan kesehatan, serta masyarakat untuk memperkuat kesinambungan pelayanan kesehatan ibu dan anak.",
    "Mewujudkan tata kelola rumah sakit yang profesional, efektif, transparan, dan berkelanjutan melalui inovasi serta pemanfaatan teknologi.",
    "Memberikan kontribusi nyata terhadap peningkatan derajat kesehatan ibu dan anak melalui pelayanan, edukasi, dan pemberdayaan masyarakat.",
  ],
  director: {
    name: "dr. Ferdi Iskandar, S.H., M.Kn",
    role: "Direktur Utama RSIA Melinda DHAI Kediri",
    tenure: "2020–sekarang",
    // Gaffer, 2026-12-01: the director's email and website, shown beside the portrait on /tentang-kami.
    email: "drferdiiskandar@melinda.co.id",
    website: "https://ferdiiskandar.com",
    photo: "/media/brand/director-ferdi.webp",
    deskPhoto: "/media/brand/director-ferdi-desk.webp",
    signature: "/media/brand/director-signature.webp",
    // Sambutan Direktur supplied by Gaffer on 2026-12-01, verbatim (revised the same day: four paragraphs; the full stop
    // after "lebih baik" was added). `quote` is its first sentence after the greeting.
    welcomeGreeting: "Selamat datang di situs resmi RSIA Melinda DHAI Kediri.",
    quote: "Sejak tahun 2001, RSIA Melinda DHAI Kediri telah menjadi bagian dari perjalanan kesehatan ibu, anak, dan keluarga di Kediri dan sekitarnya.",
    welcomeParagraphs: [
      "Selamat datang di situs resmi RSIA Melinda DHAI Kediri.",
      "Sejak tahun 2001, RSIA Melinda DHAI Kediri telah menjadi bagian dari perjalanan kesehatan ibu, anak, dan keluarga di Kediri dan sekitarnya. Perjalanan ini tentu tidak terlepas dari kepercayaan masyarakat, dukungan berbagai pihak, serta kerja keras seluruh keluarga besar Melinda.",
      "Kami menyadari bahwa masih banyak hal yang perlu terus dipelajari dan diperbaiki. Karena itu, kami berkomitmen untuk senantiasa mengembangkan pelayanan yang profesional, mengutamakan keselamatan pasien, serta memberikan perhatian dan kepedulian kepada setiap orang yang mempercayakan kesehatannya kepada kami.",
      "Saya menyampaikan penghargaan dan terima kasih yang tulus kepada seluruh keluarga besar RSIA Melinda DHAI Kediri, para spesialis, dokter, perawat, bidan, tenaga kesehatan, dan seluruh staf, juga mengucapkan terima kasih kepada masyarakat, mitra utama kami BPJS Kesehatan, rekanan Asuransi dan seluruh keluarga pasien yang telah memberikan kepercayaan kepada RSIA Melinda DHAI Kediri. Kepercayaan tersebut merupakan amanah yang akan terus kami jaga dan menjadi dorongan bagi kami untuk berbenah serta memberikan pelayanan yang lebih baik.",
      "Melalui situs ini, kami berharap masyarakat dapat memperoleh informasi mengenai layanan kesehatan, jadwal dokter, program kesehatan, serta berbagai kemudahan akses pelayanan RSIA Melinda DHAI Kediri.",
    ],
    welcomeClosing: "Terima kasih telah menjadi bagian dari perjalanan RSIA Melinda DHAI Kediri.",
    welcomeSignoff: "Salam hormat,",
    welcomeSignatureTitle: "Direktur Utama RSIA Melinda DHAI Kediri",
  },
  // Gaffer, 2026-12-04: 159 private/corporate insurers in total, excluding BPJS.
  privateInsurerCount: 159,
  bedSummary: {
    totalBeds: 42,
    babyBoxes: 20,
    breakdown: [
      { label: "VIP", beds: 4, note: "Tulip, Rafflesia & Neonatus VIP" },
      { label: "Kelas 1", beds: 6, note: "Alamanda, Anggrek & Neonatus Kelas 1" },
      { label: "Kelas 2", beds: 14, note: "Bougenville, Flamboyan & Neonatus Kelas 2" },
      { label: "Kelas 3 (KRIS)", beds: 16, note: "Aster KRIS BPJS & Neonatus Kelas 3" },
      { label: "NICU Intensif", beds: 2, note: "Inkubator intensif & alat bantu napas bayi" },
    ],
  },
} as const;

// Derived from the breakdown row so the NICU count has one source.
export const NICU_BED_COUNT: number =
  HOSPITAL_INFO.bedSummary.breakdown.find((row) => row.label === "NICU Intensif")?.beds ?? 0;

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
      "RSIA Melinda DHAI Kediri melayani ibu dan anak di Jl. Balowerti II No. 59. Lihat fasilitas poliklinik, ruang persalinan dan rawat inap, serta akses IGD sebelum berkunjung.",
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
    address: "Jl. Balowerti II No. 59, Kota Kediri, Jawa Timur 64121 (Akses IGD & Ambulance 24 Jam)",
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
      "Instalasi ini mencakup layanan IGD 24 jam, koordinasi ambulans, serta akses ke kamar bersalin, kamar operasi, dan perawatan intensif bayi baru lahir.",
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
      "Untuk kunjungan rawat jalan, lokasi ini mencakup Poli Kandungan, Anak, Penyakit Dalam, Umum, serta konseling laktasi. Pemeriksaan penunjang tersedia melalui laboratorium dan radiologi.",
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
      "Kenali ruang persalinan dan pilihan kamar rawat inap untuk ibu serta anak, dari VIP hingga kelas 3. Lihat fasilitas setiap kamar dan tanyakan ketersediaannya kepada pendaftaran.",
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
    tagline: "Kamar privat dengan tempat tidur elektrik dan area dapur untuk keluarga.",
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
    tagline: "Kamar privat untuk pemulihan setelah persalinan dan rawat gabung ibu-bayi.",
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
    tagline: "Kamar rawat inap dengan sofa bed untuk penunggu dan fasilitas air hangat.",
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
    tagline: "Kamar rawat inap untuk pemulihan ibu dan perawatan anak.",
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
    tagline: "Kamar bersama dengan tiga tempat tidur dan tirai untuk privasi.",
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
    tagline: "Kamar bersama untuk rawat inap dengan layanan perawat jaga.",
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
    tagline: "Kamar kelas 3 ber-AC. Tanyakan ketersediaan kamar kepada petugas pendaftaran.",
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
    tagline: "Ruang perawatan bayi baru lahir, termasuk bayi prematur atau bayi yang memerlukan pemantauan.",
    highlights: [
      "20 Box & inkubator bayi baru lahir",
      "2 Bed NICU dengan alat bantu napas bayi",
      "Terapi sinar biru (fototerapi) & monitor bayi",
      "Dukungan rawat gabung & konseling menyusui dini",
    ],
  },
] as const;

const p = (text: string): StoryBlock => ({ kind: "p", text });
const h = (text: string): StoryBlock => ({ kind: "h", text });
const strong = (text: string): StoryBlock => ({ kind: "strong", text });

/** "The Story of Melinda", supplied by Gaffer on 2026-12-01. The copy is verbatim; only the Markdown was removed. */
export const MELINDA_STORY = {
  title: "The Story of Melinda",
  subtitle: "Sebuah Perjalanan, Sebuah Keluarga, Sebuah Pengabdian",
  scope: "Sejarah dan Perkembangan Rumah Sakit Ibu dan Anak (RSIA) Melinda Kediri",
  // Directors in order (Gaffer, 2026-12-01), names as Gaffer wrote them.
  leaders: [
    { period: "2001–2005", name: "dr. H. Achmad Iskandar Nawawie SPOG" },
    { period: "2005–2008", name: "dr. Ava Adenia Rahmi" },
    { period: "2008–2016", name: "dr. H. Achmad Iskandar Nawawie SPOG" },
    { period: "2016–2018", name: "dr. Ferdi Iskandar, S.H., M.Kn" },
    { period: "2018–2020", name: "dr. Dedi Wahyu Indrawijaya MH" },
    { period: "2020–sekarang", name: "dr. Ferdi Iskandar, S.H., M.Kn" },
  ],
  prolog: {
    period: "Prolog",
    title: "Semua Berawal dari Sebuah Harapan",
    blocks: [
      p("Setiap keluarga memiliki cerita. Ada harapan yang tumbuh, ada perjalanan yang panjang, ada masa-masa penuh kebahagiaan, dan ada pula saat ketika keluarga membutuhkan pertolongan."),
      p("Di tengah perjalanan kehidupan itulah pelayanan kesehatan memiliki arti yang begitu mendalam."),
      p("Sebab, di balik setiap ibu yang menjalani kehamilan, ada keluarga yang menantikan kelahiran. Di balik setiap bayi yang lahir, ada harapan tentang masa depan. Dan di balik setiap anak yang tumbuh, ada orang tua yang menginginkan kehidupan terbaik bagi buah hatinya."),
      p("Dari pemahaman sederhana namun mendalam tentang arti kehidupan dan keluarga inilah perjalanan RSIA Melinda Kediri bertumbuh."),
      p("Melinda tidak dibangun hanya sebagai tempat untuk mendapatkan pelayanan medis. Ia tumbuh dengan sebuah tanggung jawab: menjadi bagian dari perjalanan keluarga, terutama pada salah satu fase paling berharga dalam kehidupan mereka, yaitu kehamilan, persalinan, dan tumbuh kembang anak."),
      p("Perjalanan ini dimulai pada tahun 2001."),
    ],
  },
  chapters: [
    {
      period: "2001",
      title: "Sebuah Awal, Sebuah Komitmen",
      blocks: [
        p("Pada tanggal 6 Juni 2001, PT Adianda Melinda Putri Iskandar resmi didirikan berdasarkan Akta Pendirian Perseroan Terbatas Nomor 06."),
        p("Pendirian tersebut memperoleh pengesahan melalui Surat Keputusan Menteri Hukum dan Hak Asasi Manusia Republik Indonesia Nomor C-15255 HT.01.01.TH.2001."),
        p("Tanggal tersebut menjadi salah satu tonggak penting dalam perjalanan sejarah Melinda."),
        p("Sebuah institusi mulai dibangun dengan harapan dapat mengambil bagian dalam pelayanan kesehatan ibu dan anak di wilayah Kediri."),
        p("Tentu, membangun rumah sakit bukanlah perjalanan yang sederhana. Diperlukan kesungguhan, sumber daya manusia, fasilitas, kemampuan manajerial, serta kepercayaan dari masyarakat."),
        p("Namun, sejak awal, ada satu hal yang harus tetap menjadi pegangan: rumah sakit pada hakikatnya dibangun untuk melayani manusia."),
        p("Bagi Melinda, kepercayaan masyarakat bukan sesuatu yang dapat diminta begitu saja. Kepercayaan harus dirawat, dibuktikan melalui pelayanan, dan dijaga dari waktu ke waktu."),
        p("Dari fondasi inilah perjalanan panjang Melinda dimulai."),
      ],
    },
    {
      period: "2005–2010",
      title: "Belajar Bertumbuh dan Memperkuat Fondasi",
      blocks: [
        p("Sebuah keluarga yang ingin bertumbuh harus memiliki fondasi yang kuat. Demikian pula sebuah rumah sakit."),
        p("Pada periode 2005–2010, Melinda berfokus memperkuat kemampuan pelayanan dan membangun kesiapan institusi."),
        p("Pengembangan ruang bersalin modern dan ruang operasi menjadi bagian penting dari upaya tersebut. Laboratorium dasar juga dikembangkan untuk mendukung pemeriksaan dan kebutuhan diagnosis medis."),
        p("Di samping penguatan fasilitas, Melinda mulai membangun hubungan dengan tenaga kesehatan dan bidan di wilayah Kediri."),
        p("Langkah ini memiliki arti yang sangat penting. Pelayanan kesehatan ibu dan anak tidak dapat berdiri sendiri. Ada banyak pihak yang berperan dalam mendampingi seorang ibu sejak masa kehamilan hingga persalinan."),
        p("Bidan, dokter, tenaga kesehatan, dan rumah sakit merupakan bagian dari satu jejaring yang memiliki tujuan sama: menjaga kesehatan ibu dan anak."),
        p("Melinda menyadari bahwa keberhasilan pelayanan tidak hanya ditentukan oleh kemampuan internal rumah sakit, tetapi juga oleh hubungan baik dengan sesama tenaga kesehatan."),
        p("Pada masa inilah semangat kebersamaan mulai menjadi bagian penting dari perjalanan institusi."),
        strong("Melinda belajar bahwa untuk menjadi rumah sakit yang dipercaya, pertama-tama ia harus menjadi institusi yang dapat diandalkan."),
      ],
    },
    {
      period: "2011–2015",
      title: "Memperluas Pelayanan, Mendekatkan Harapan",
      blocks: [
        p("Seiring berkembangnya kebutuhan masyarakat, Melinda mulai memperluas kemampuan pelayanannya."),
        p("Periode 2011–2015 menjadi fase pengembangan layanan yang semakin komprehensif."),
        p("Teknologi USG modern mulai diintegrasikan untuk mendukung pemantauan kehamilan. Poli tumbuh kembang anak dikembangkan sebagai bagian dari perhatian terhadap kesehatan dan perkembangan anak."),
        p("Pelayanan gawat darurat 24 jam juga menjadi bagian dari penguatan kesiapan rumah sakit dalam menghadapi kebutuhan pelayanan yang dapat muncul kapan saja."),
        p("Penambahan tenaga medis spesialis dilakukan untuk mendukung peningkatan kapasitas dan kualitas pelayanan."),
        p("Di balik setiap pengembangan tersebut, terdapat satu pemahaman yang semakin kuat: kebutuhan keluarga tidak berhenti pada proses persalinan."),
        p("Seorang ibu membutuhkan pendampingan selama kehamilan. Seorang bayi membutuhkan perhatian sejak awal kehidupannya. Seorang anak membutuhkan pemantauan tumbuh kembang. Dan keluarga membutuhkan informasi serta dukungan agar dapat mengambil keputusan kesehatan dengan lebih baik."),
        p("Melinda mulai memperluas makna pelayanannya."),
        p("Bukan hanya hadir ketika seseorang membutuhkan tindakan medis, tetapi juga berupaya hadir dalam proses menjaga kesehatan dan kehidupan."),
      ],
    },
    // Gaffer, 2026-12-01: "2016 itu ini ceritanya … yang ada sekarang harusnya 2017".
    {
      period: "2016",
      title: "Era Baru Melinda",
      subtitle: "Institutional Strengthening & Governance Transformation",
      blocks: [
        p("Memasuki era kepemimpinan baru, RSIA Melinda memasuki fase penting dalam perjalanan institusinya. Fokus pengembangan tidak lagi hanya diarahkan pada fasilitas dan ekspansi pelayanan, tetapi juga pada penguatan fondasi kelembagaan secara menyeluruh."),
        p("Era ini ditandai dengan kesadaran bahwa rumah sakit yang ingin bertumbuh secara berkelanjutan harus memiliki fondasi institusi yang kuat, struktur organisasi yang jelas, landasan hukum yang kokoh, tata kelola yang sehat, serta sistem manajemen yang profesional."),
        p("Oleh karena itu, agenda pembaruan diarahkan pada penguatan kelembagaan, restrukturisasi organisasi, penguatan aspek hukum dan kepatuhan, reformasi tata kelola perusahaan, pembenahan sistem keuangan, pengembangan sumber daya manusia, serta penguatan sistem operasional."),
        p("Pembenahan tersebut bukan sekadar perubahan administratif. Ini merupakan upaya membangun institusi yang lebih tertata, memiliki kepastian hukum, kejelasan tanggung jawab, mekanisme pengawasan yang efektif, dan kemampuan untuk menghadapi tantangan masa depan."),
        p("Kami memahami bahwa transformasi institusi tidak dapat diselesaikan dalam satu waktu. Ia membutuhkan konsistensi, kedisiplinan, keterlibatan seluruh keluarga besar Melinda, serta kesediaan untuk terus mengevaluasi dan memperbaiki diri."),
        p("Tujuan akhirnya bukan semata-mata membangun organisasi yang lebih besar, melainkan membangun institusi yang lebih sehat, lebih kuat, lebih profesional, dan semakin bermanfaat bagi pasien, keluarga, serta masyarakat Kediri dan sekitarnya."),
        strong("Melinda tidak hanya sedang memperbarui cara bekerja. Melinda sedang memperkuat fondasi untuk memastikan bahwa institusi ini dapat terus bertumbuh, dipercaya, dan memberikan manfaat lintas generasi."),
      ],
    },
    {
      period: "2017–2020",
      title: "Rumah Sakit dengan Sentuhan Keluarga",
      blocks: [
        p("Pada periode 2017–2020, pengembangan Melinda semakin memperhatikan pengalaman pasien dan keluarganya."),
        p("Fasilitas rawat inap dikembangkan dengan berbagai pilihan kelas, mulai dari VIP hingga kelas 3, untuk mengakomodasi kebutuhan masyarakat yang beragam."),
        p("Selain fasilitas medis, Melinda juga mengembangkan layanan pendukung seperti Mom Spa, Hair Spa, dan fotografi newborn."),
        p("Konseling menyusui turut menjadi bagian dari pendekatan pelayanan yang lebih menyeluruh."),
        p("Pengembangan ini menunjukkan bahwa perhatian terhadap ibu tidak semestinya berhenti setelah proses persalinan selesai. Ibu membutuhkan dukungan, kenyamanan, edukasi, dan pendampingan selama menjalani masa setelah melahirkan."),
        p("Melinda juga mengembangkan kegiatan yang mempererat hubungan dengan masyarakat dan jejaring kesehatan."),
        p("Program Brunch Melinda with Jejaring Rujukan menjadi ruang untuk membangun komunikasi dan kebersamaan dengan jejaring pelayanan kesehatan."),
        p("Sementara itu, Beauty Mom Melinda menjadi salah satu bentuk kegiatan yang memperluas interaksi Melinda dengan para ibu."),
        p("Bagi Melinda, hubungan dengan masyarakat bukan hanya tentang hubungan antara pasien dan rumah sakit. Ada hubungan kemanusiaan yang perlu dibangun dan dijaga."),
        p("Rumah sakit memang memiliki dokter, perawat, fasilitas, dan teknologi. Namun, yang membuat pelayanan memiliki makna adalah manusia yang bekerja di dalamnya dan manusia yang dilayani."),
        p("Pada fase ini, Melinda semakin mengembangkan identitasnya sebagai rumah sakit yang memperhatikan aspek medis sekaligus kenyamanan dan pengalaman keluarga."),
        strong("Sebab, keluarga yang datang ke rumah sakit bukan hanya membutuhkan pelayanan. Mereka juga membutuhkan rasa aman, perhatian, dan kepedulian."),
      ],
    },
    {
      period: "2021–2025",
      title: "Berani Berbenah, Tetap Menjaga Nilai Kekeluargaan",
      blocks: [
        p("Tidak ada perjalanan panjang yang selalu berjalan mudah."),
        p("Setiap institusi akan menghadapi perubahan zaman, tantangan operasional, perkembangan teknologi, dan tuntutan masyarakat yang semakin tinggi."),
        p("Melinda pun sampai pada sebuah fase penting: melakukan pembenahan dari dalam agar dapat melangkah lebih kuat ke depan."),
        p("Periode 2021–2025 menjadi babak reformasi dan transformasi kelembagaan."),
        p("Melinda menjalankan tiga agenda reformasi utama yang dikenal sebagai 3 Reformasi Melinda:"),
        strong("Pertama, Reformasi Struktural."),
        p("Penataan organisasi dilakukan untuk memperkuat fungsi, tanggung jawab, koordinasi, dan arah pengelolaan institusi."),
        strong("Kedua, Reformasi Remunerasi."),
        p("Pembenahan sistem remunerasi menjadi bagian dari upaya memperbaiki tata kelola sumber daya manusia dan membangun sistem penghargaan yang lebih terstruktur."),
        strong("Ketiga, Reformasi Ritma Keuangan Perusahaan."),
        p("Penataan ritme keuangan dilakukan untuk memperkuat fondasi operasional dan menjaga keberlanjutan institusi."),
        p("Ketiga agenda tersebut mencerminkan kesadaran bahwa pelayanan yang baik membutuhkan organisasi yang sehat."),
        p("Rumah sakit tidak dapat hanya mengandalkan semangat pengabdian. Ia juga membutuhkan sistem yang tertata, pengelolaan yang bertanggung jawab, dan kemampuan untuk terus memperbaiki diri."),
        h("Mengembangkan Inovasi untuk Masa Depan"),
        p("Pada periode ini, Melinda juga mengembangkan inovasi pelayanan melalui kolaborasi dengan NGI dalam peluncuran M-NIPT (Melinda Non-Invasive Prenatal Testing)."),
        p("Inisiatif ini menjadi bagian dari pengembangan layanan pemeriksaan prenatal non-invasif untuk mendukung deteksi dini dalam pelayanan kehamilan."),
        p("Bagi sebuah rumah sakit yang berfokus pada ibu dan anak, pengembangan teknologi bukan sekadar mengikuti kemajuan zaman. Teknologi harus memiliki tujuan yang jelas, yaitu membantu meningkatkan kualitas pelayanan dan mendukung kebutuhan pasien."),
        h("Teknologi yang Mendekatkan, Bukan Menjauhkan"),
        p("Transformasi digital kemudian menjadi bagian penting dalam perjalanan Melinda."),
        p("Pengembangan platform Sapa Bunda Melinda, HAY Melinda untuk layanan antar obat, serta optimalisasi aplikasi mobile menjadi bagian dari upaya mempermudah akses masyarakat terhadap layanan rumah sakit."),
        p("Melinda memahami bahwa keluarga membutuhkan pelayanan yang semakin praktis, mudah diakses, dan responsif terhadap kebutuhan mereka."),
        p("Digitalisasi diharapkan bukan hanya membuat proses menjadi lebih efisien, tetapi juga membantu menjaga hubungan antara rumah sakit dengan pasien."),
        h("Memperbarui Rumah, Mempertahankan Kehangatan"),
        p("Renovasi interior rumah sakit dilakukan secara bertahap sebagai bagian dari pembaruan lingkungan pelayanan."),
        p("Perubahan fisik tersebut merupakan upaya menghadirkan ruang pelayanan yang lebih baik bagi pasien, keluarga, dan seluruh tenaga kesehatan."),
        p("Namun, ada satu hal yang harus selalu dipertahankan di tengah segala pembaruan: kehangatan hubungan antarmanusia."),
        p("Gedung dapat berubah. Teknologi dapat berkembang. Sistem dapat diperbarui."),
        p("Tetapi kepedulian, rasa hormat, dan semangat kekeluargaan harus tetap menjadi bagian dari karakter Melinda."),
        strong("Melinda berani berubah tanpa harus kehilangan nilai-nilai yang menjadi alasan mengapa institusi ini dibangun."),
      ],
    },
    {
      period: "2026 dan seterusnya",
      title: "Bertumbuh Bersama, Melayani dengan Hati",
      blocks: [
        p("Memasuki babak perjalanan berikutnya, Melinda memiliki kesempatan untuk terus memperkuat dirinya sebagai institusi pelayanan kesehatan ibu dan anak."),
        p("Pengalaman lebih dari dua dekade memberikan banyak pelajaran. Ada pencapaian yang patut disyukuri, ada tantangan yang menjadi pembelajaran, dan ada banyak pekerjaan yang masih harus disempurnakan."),
        p("Melinda menyadari bahwa perjalanan menuju pelayanan yang lebih baik tidak pernah benar-benar selesai."),
        p("Ke depan, kekuatan institusi perlu terus dibangun melalui tata kelola yang baik, peningkatan mutu klinis, keselamatan pasien, pengembangan sumber daya manusia, pemanfaatan teknologi, serta hubungan yang semakin baik dengan masyarakat dan jejaring kesehatan."),
        p("Namun, di atas semua itu, Melinda ingin menjaga satu hal yang sederhana tetapi sangat mendasar: semangat keluarga."),
        p("Keluarga besar Melinda bukan hanya mereka yang bekerja di dalam rumah sakit. Dalam makna pelayanan, keluarga besar itu juga mencakup pasien, orang tua, anak-anak, jejaring kesehatan, dan masyarakat yang telah menjadi bagian dari perjalanan institusi."),
        p("Setiap orang memiliki peran. Setiap profesi memiliki kontribusi. Setiap kepercayaan membawa tanggung jawab."),
        p("Dan setiap hari selalu ada kesempatan untuk menjadi lebih baik daripada hari sebelumnya."),
      ],
    },
  ],
  epilog: {
    period: "Epilog",
    title: "Melinda: Rumah untuk Bertumbuh, Keluarga untuk Melayani",
    blocks: [
      p("Lebih dari dua dekade bukanlah waktu yang singkat."),
      p("Sejak 2001, Melinda telah melewati berbagai fase: membangun fondasi, memperkuat pelayanan, memperluas kemampuan, menghadirkan pengalaman yang lebih baik, hingga melakukan reformasi dan transformasi."),
      p("Kami memahami bahwa perjalanan ini tidak dibangun oleh satu orang, satu profesi, atau satu generasi."),
      p("Ada dokter yang memberikan pelayanan dengan keahlian dan tanggung jawabnya. Ada perawat dan bidan yang mendampingi pasien dengan ketekunan. Ada tenaga kesehatan dan tenaga pendukung yang memastikan rumah sakit tetap berjalan. Ada mitra dan jejaring kesehatan yang turut mengambil bagian."),
      p("Ada pula masyarakat dan keluarga pasien yang telah memberikan kepercayaan kepada Melinda."),
      p("Untuk semuanya, perjalanan ini adalah perjalanan bersama."),
      p("Kami tidak menganggap bahwa semua telah sempurna. Masih ada hal-hal yang perlu diperbaiki, masih ada standar yang harus ditingkatkan, dan masih banyak harapan masyarakat yang harus dijawab."),
      p("Namun, kami percaya bahwa institusi yang baik bukanlah institusi yang merasa telah mencapai segalanya. Institusi yang baik adalah institusi yang mau belajar, berani berbenah, menghargai setiap orang, dan tidak pernah berhenti berusaha memberikan yang terbaik."),
      strong("Karena bagi Melinda, rumah sakit bukan sekadar tempat orang datang untuk mendapatkan pengobatan. Rumah sakit adalah tempat kepercayaan dititipkan, harapan dijaga, dan kehidupan dirawat."),
      p("Kami mungkin terus memperbarui bangunan, mengembangkan teknologi, dan memperbaiki sistem. Tetapi ada sesuatu yang ingin selalu kami pertahankan: rasa kekeluargaan dalam setiap pelayanan."),
      p("Terima kasih kepada seluruh keluarga besar Melinda, para tenaga kesehatan, mitra, jejaring rujukan, masyarakat, dan setiap keluarga yang telah menjadi bagian dari perjalanan ini."),
      strong("Kita telah tumbuh bersama. Kita belajar bersama. Dan kita akan terus melangkah bersama."),
    ],
  },
  motto: "Growing Together, Caring as a Family.",
  mottoId: "Bertumbuh Bersama, Melayani dengan Semangat Keluarga.",
} as const satisfies {
  title: string;
  subtitle: string;
  scope: string;
  leaders: readonly { period: string; name: string }[];
  prolog: StoryChapter;
  chapters: readonly StoryChapter[];
  epilog: StoryChapter;
  motto: string;
  mottoId: string;
};

/** "Filosofi Pelayanan" and its six values, supplied by Gaffer on 2026-12-01. The copy is verbatim. */
export const SERVICE_PHILOSOPHY = {
  statement: "Melayani dengan Hati, Bertumbuh sebagai Keluarga",
  paragraphs: [
    "Bagi RSIA Melinda, pelayanan kesehatan bukan sekadar rangkaian tindakan medis dan proses administratif. Pelayanan adalah bentuk tanggung jawab kemanusiaan yang dibangun melalui kompetensi, kepedulian, kepercayaan, dan kebersamaan.",
    "Kami percaya bahwa setiap pasien yang datang membawa kebutuhan, harapan, dan cerita keluarganya masing-masing. Karena itu, setiap orang yang menerima pelayanan berhak mendapatkan perhatian, penghormatan, rasa aman, dan perlakuan yang manusiawi.",
  ],
  valuesIntro: "Filosofi pelayanan Melinda diwujudkan melalui enam nilai utama:",
  values: [
    {
      name: "Compassion",
      meaning: "Kepedulian dan Empati",
      text: [
        "Melayani setiap pasien dengan ketulusan, kesabaran, dan empati. Memahami bahwa di balik setiap pasien terdapat manusia dan keluarga yang membutuhkan perhatian serta dukungan.",
      ],
    },
    {
      name: "Professionalism",
      meaning: "Profesionalisme",
      text: [
        "Menjalankan setiap tugas berdasarkan kompetensi, etika, standar profesi, ilmu pengetahuan, dan tanggung jawab. Mengutamakan mutu pelayanan dan keselamatan pasien.",
      ],
    },
    {
      name: "Family Spirit",
      meaning: "Semangat Kekeluargaan",
      text: [
        "Membangun lingkungan kerja dan pelayanan yang hangat, saling menghormati, saling membantu, dan saling menguatkan.",
        "Kami percaya bahwa pelayanan yang baik lahir dari keluarga besar Melinda yang bekerja dengan semangat kebersamaan.",
      ],
    },
    {
      name: "Trust",
      meaning: "Kepercayaan",
      text: [
        "Menjaga kepercayaan pasien dan keluarga melalui kejujuran, integritas, komunikasi yang baik, keterbukaan, serta konsistensi dalam memberikan pelayanan.",
      ],
    },
    {
      name: "Continuous Improvement",
      meaning: "Perbaikan Berkelanjutan",
      text: [
        "Tidak pernah merasa cukup dengan pencapaian hari ini. Terus belajar, mengevaluasi, berinovasi, dan memperbaiki diri untuk memberikan pelayanan yang semakin baik.",
      ],
    },
    {
      name: "Humility",
      meaning: "Kerendahan Hati",
      text: [
        "Menyadari bahwa setiap pencapaian merupakan hasil kerja bersama dan kepercayaan banyak pihak. Bersedia menerima masukan, mengakui kekurangan, dan terus belajar demi kepentingan pasien dan masyarakat.",
      ],
    },
  ],
} as const;

/** "Janji Pelayanan Melinda", supplied by Gaffer on 2026-12-01, verbatim. */
export const SERVICE_PROMISE = {
  title: "Janji Pelayanan Melinda",
  intro: "Kami berkomitmen untuk:",
  items: [
    "Menyambut setiap pasien dan keluarga dengan ramah dan penuh penghormatan.",
    "Mendengarkan kebutuhan dan keluhan pasien dengan sungguh-sungguh.",
    "Memberikan pelayanan sesuai kompetensi, standar profesi, dan ketentuan yang berlaku.",
    "Mengutamakan keselamatan, kenyamanan, dan martabat pasien.",
    "Menjalin komunikasi yang jujur, jelas, dan manusiawi.",
    "Saling menghormati dan mendukung sebagai satu keluarga besar Melinda.",
    "Terus memperbaiki diri dan tidak berhenti belajar.",
  ],
} as const;

export const LEADERSHIP_TEAM: readonly LeadershipMember[] = [
  {
    name: "dr. Ferdi Iskandar, S.H., M.Kn",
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
