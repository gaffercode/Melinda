// Single Source of Truth (SSOT) for RSIA Melinda DHAI Kediri 11 Confirmed Clinicians & Schedules.
// Aligned to Gaffer's 2026-11-29 sign-off & MelindaOS KB/SK records.

import { buildWhatsAppUrl } from "./hospitals";

export type PracticeDay =
  | "Senin"
  | "Selasa"
  | "Rabu"
  | "Kamis"
  | "Jumat"
  | "Sabtu"
  | "Minggu";

export type RosterVerificationStatus =
  | "kb_verified"
  | "sk_verified"
  | "provisional_wa_confirm";

export interface DoctorScheduleSlot {
  day: PracticeDay | "Sesuai Perjanjian";
  hours: string;
  mode: "Reguler" | "Private Clinic" | "IGD 24 Jam" | "By Appointment";
  hospitalSlug: string;
  hospitalName: string;
  statusLabel: string;
}

export interface DoctorRecord {
  slug: string;
  name: string;
  shortName: string;
  poli: "OBGYN" | "Anak" | "Penyakit Dalam" | "Laktasi" | "Anestesi" | "Umum" | "IGD";
  specialty: string;
  subSpecialty: string;
  roleTitle?: string;
  coeSlug: string;
  primaryHospitalSlug: string;
  primaryHospitalName: string;
  photo?: string;
  avatarInitials: string;
  avatarBg: string;
  isByAppointment: boolean;
  verificationStatus: RosterVerificationStatus;
  verificationBadge: string;
  scheduleSummary: string;
  consultationFeeDisplay: string;
  languages: string[];
  biography: string;
  education: string[];
  clinicalFocus: string[];
  schedules: DoctorScheduleSlot[];
}

export const SCHEDULE_DISCLAIMER =
  "Jadwal praktik dapat berubah sewaktu-waktu sesuai tindakan medis. Silakan konfirmasi terlebih dahulu melalui WhatsApp Admission (+62 811-3650-101).";

export const PRACTICE_DAYS: readonly PracticeDay[] = [
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
  "Minggu",
] as const;

export const SPECIALTY_FILTERS = [
  "Semua Spesialisasi",
  "Kebidanan & Kandungan (OBGYN)",
  "Kesehatan Anak (Pediatri)",
  "Penyakit Dalam (Interna)",
  "Konseling Laktasi",
  "Anestesi & Intensive Care",
  "Poli Umum",
  "IGD 24 Jam",
] as const;

export const DOCTORS: readonly DoctorRecord[] = [
  {
    slug: "dibya-arfianda",
    name: "dr. Dibya Arfianda, Sp.OG., M.Ked.Klin.",
    shortName: "dr. Dibya Arfianda, Sp.OG",
    poli: "OBGYN",
    specialty: "Kebidanan & Kandungan (OBGYN)",
    subSpecialty: "Spesialis Kandungan • Ketua Komite Medik",
    roleTitle: "Ketua Komite Medik",
    coeSlug: "obgyn-fetomaternal",
    primaryHospitalSlug: "rsia-melinda-dhai-kediri",
    primaryHospitalName: "RSIA Melinda DHAI Kediri",
    photo: "/media/doctors/dr-dibya.webp",
    avatarInitials: "DA",
    avatarBg: "#0b646b",
    isByAppointment: false,
    verificationStatus: "kb_verified",
    verificationBadge: "Jadwal Terverifikasi",
    scheduleSummary: "Senin, Kamis, Jumat 18.30–20.00 WIB • Minggu Private Clinic 09.00–16.00 WIB",
    consultationFeeDisplay: "Umum, Asuransi & BPJS",
    languages: ["Indonesia", "Jawa", "English"],
    biography:
      "Dokter Spesialis Kandungan dan Ketua Komite Medik RSIA Melinda DHAI Kediri. Melayani kontrol kehamilan, USG 4D, kehamilan berisiko tinggi, serta persalinan normal dan operasi sesar ERACS.",
    education: [
      "Spesialis Obstetri & Ginekologi (Sp.OG) & Magister Kedokteran Klinik (M.Ked.Klin.)",
      "Ketua Komite Medik RSIA Melinda DHAI Kediri",
    ],
    clinicalFocus: [
      "Kontrol kehamilan rutin & USG 2D/3D/4D",
      "Persalinan normal & operasi sesar metode ERACS",
      "Skrining kromosom janin M-NIPT & kesehatan serviks",
      "Kehamilan berisiko tinggi & Private Clinic hari Minggu",
    ],
    schedules: [
      {
        day: "Senin",
        hours: "18.30 – 20.00 WIB",
        mode: "Reguler",
        hospitalSlug: "rsia-melinda-dhai-kediri",
        hospitalName: "RSIA Melinda DHAI Kediri",
        statusLabel: "Poli Reguler",
      },
      {
        day: "Kamis",
        hours: "18.30 – 20.00 WIB",
        mode: "Reguler",
        hospitalSlug: "rsia-melinda-dhai-kediri",
        hospitalName: "RSIA Melinda DHAI Kediri",
        statusLabel: "Poli Reguler",
      },
      {
        day: "Jumat",
        hours: "18.30 – 20.00 WIB",
        mode: "Reguler",
        hospitalSlug: "rsia-melinda-dhai-kediri",
        hospitalName: "RSIA Melinda DHAI Kediri",
        statusLabel: "Poli Reguler",
      },
      {
        day: "Minggu",
        hours: "09.00 – 16.00 WIB",
        mode: "Private Clinic",
        hospitalSlug: "poliklinik-spesialis-dan-diagnostik-melinda",
        hospitalName: "Private Clinic RSIA Melinda DHAI",
        statusLabel: "Dengan Perjanjian",
      },
    ],
  },
  {
    slug: "boyong-baskoro",
    name: "dr. Boyong Baskoro, Sp.OG",
    shortName: "dr. Boyong Baskoro, Sp.OG",
    poli: "OBGYN",
    specialty: "Kebidanan & Kandungan (OBGYN)",
    subSpecialty: "Spesialis Kandungan • Anggota Komite Medik",
    roleTitle: "Anggota Komite Medik",
    coeSlug: "obgyn-fetomaternal",
    primaryHospitalSlug: "rsia-melinda-dhai-kediri",
    primaryHospitalName: "RSIA Melinda DHAI Kediri",
    photo: "/media/doctors/dr-boyong.webp",
    avatarInitials: "BB",
    avatarBg: "#b8255f",
    isByAppointment: false,
    verificationStatus: "provisional_wa_confirm",
    verificationBadge: "Konfirmasi via WA Admission",
    scheduleSummary: "Senin 15.00–18.00 WIB • Sabtu 10.00–selesai (Saturday Clinic)",
    consultationFeeDisplay: "Umum, Asuransi & BPJS",
    languages: ["Indonesia", "Jawa"],
    biography:
      "Dokter Spesialis Kandungan RSIA Melinda DHAI Kediri yang juga membuka Saturday Clinic setiap Sabtu, memudahkan ibu dan pasangan bekerja untuk kontrol kehamilan dan USG di akhir pekan.",
    education: [
      "Dokter Spesialis Obstetri & Ginekologi (Sp.OG)",
      "Anggota Komite Medik RSIA Melinda DHAI Kediri",
    ],
    clinicalFocus: [
      "Kontrol kehamilan rutin & pemeriksaan USG",
      "Saturday Clinic — layanan poli kandungan hari Sabtu",
      "Persalinan normal & operasi sesar ERACS",
      "Program hamil, konsultasi kandungan & KB",
    ],
    schedules: [
      {
        day: "Senin",
        hours: "15.00 – 18.00 WIB",
        mode: "Reguler",
        hospitalSlug: "rsia-melinda-dhai-kediri",
        hospitalName: "RSIA Melinda DHAI Kediri",
        statusLabel: "Konfirmasi via WA Admission",
      },
      {
        day: "Sabtu",
        hours: "10.00 WIB – selesai",
        mode: "Reguler",
        hospitalSlug: "poliklinik-spesialis-dan-diagnostik-melinda",
        hospitalName: "Saturday Clinic RSIA Melinda DHAI",
        statusLabel: "Saturday Clinic (Konfirmasi WA)",
      },
    ],
  },
  {
    slug: "sutoko-andrianto",
    name: "Dr. Sutoko Andrianto, Sp.OG (K)",
    shortName: "Dr. Sutoko Andrianto, Sp.OG (K)",
    poli: "OBGYN",
    specialty: "Kebidanan & Kandungan (OBGYN)",
    subSpecialty: "Konsultan Spesialis Kandungan",
    coeSlug: "obgyn-fetomaternal",
    primaryHospitalSlug: "rsia-melinda-dhai-kediri",
    primaryHospitalName: "RSIA Melinda DHAI Kediri",
    photo: "/media/doctors/dr-soetoko.webp",
    avatarInitials: "SA",
    avatarBg: "#a61e69",
    isByAppointment: true,
    verificationStatus: "provisional_wa_confirm",
    verificationBadge: "Konfirmasi via WA Admission",
    scheduleSummary: "By Appointment (Sesuai perjanjian via Admission)",
    consultationFeeDisplay: "Reservasi via Admission",
    languages: ["Indonesia", "Jawa"],
    biography:
      "Konsultan senior Spesialis Kandungan RSIA Melinda DHAI Kediri. Melayani konsultasi kasus kehamilan khusus, rujukan spesialistik, dan tindakan kandungan berdasarkan perjanjian via Admission.",
    education: [
      "Doktor & Konsultan Spesialis Obstetri & Ginekologi — Sp.OG (K)",
    ],
    clinicalFocus: [
      "Konsultasi kasus kebidanan & kandungan khusus",
      "Pendampingan kehamilan berisiko tinggi",
      "Tindakan operasi kandungan terencana",
      "Konsultasi kesehatan reproduksi wanita",
    ],
    schedules: [
      {
        day: "Sesuai Perjanjian",
        hours: "By Appointment",
        mode: "By Appointment",
        hospitalSlug: "rsia-melinda-dhai-kediri",
        hospitalName: "RSIA Melinda DHAI Kediri",
        statusLabel: "Konfirmasi via WA Admission",
      },
    ],
  },
  {
    slug: "hidayati-utami-dewi",
    name: "dr. Hidayati Utami Dewi, Sp.A",
    shortName: "dr. Hidayati Utami Dewi, Sp.A",
    poli: "Anak",
    specialty: "Kesehatan Anak (Pediatri)",
    subSpecialty: "Spesialis Anak • Anggota Komite Medik",
    roleTitle: "Anggota Komite Medik",
    coeSlug: "anak-perinatologi",
    primaryHospitalSlug: "rsia-melinda-dhai-kediri",
    primaryHospitalName: "RSIA Melinda DHAI Kediri",
    photo: "/media/doctors/dr-hidayati.webp",
    avatarInitials: "HU",
    avatarBg: "#039187",
    isByAppointment: false,
    verificationStatus: "kb_verified",
    verificationBadge: "Jadwal Terverifikasi",
    scheduleSummary: "Rabu & Jumat 18.00–20.00 WIB",
    consultationFeeDisplay: "Umum, Asuransi & BPJS",
    languages: ["Indonesia", "Jawa"],
    biography:
      "Dokter Spesialis Anak RSIA Melinda DHAI Kediri. Melayani perawatan bayi baru lahir dan ruang NICU, kontrol tumbuh kembang, konsultasi gizi serta MPASI, dan imunisasi anak sesuai jadwal IDAI.",
    education: [
      "Dokter Spesialis Ilmu Kesehatan Anak (Sp.A)",
      "Anggota Komite Medik RSIA Melinda DHAI Kediri",
    ],
    clinicalFocus: [
      "Perawatan bayi baru lahir, prematur & ruang NICU",
      "Kontrol tumbuh kembang, gizi anak & panduan MPASI",
      "Imunisasi dasar & lanjutan sesuai jadwal IDAI",
      "Penanganan demam, infeksi, alergi & batuk pilek anak",
    ],
    schedules: [
      {
        day: "Rabu",
        hours: "18.00 – 20.00 WIB",
        mode: "Reguler",
        hospitalSlug: "rsia-melinda-dhai-kediri",
        hospitalName: "RSIA Melinda DHAI Kediri",
        statusLabel: "Poli Anak Terverifikasi",
      },
      {
        day: "Jumat",
        hours: "18.00 – 20.00 WIB",
        mode: "Reguler",
        hospitalSlug: "rsia-melinda-dhai-kediri",
        hospitalName: "RSIA Melinda DHAI Kediri",
        statusLabel: "Poli Anak Terverifikasi",
      },
    ],
  },
  {
    slug: "al-imroatus-sholihah",
    name: "dr. Al Imroatus Sholihah, Sp.PD",
    shortName: "dr. Al Imroatus Sholihah, Sp.PD",
    poli: "Penyakit Dalam",
    specialty: "Penyakit Dalam (Interna)",
    subSpecialty: "Spesialis Penyakit Dalam • Anggota Komite Medik",
    roleTitle: "Anggota Komite Medik",
    coeSlug: "penyakit-dalam",
    primaryHospitalSlug: "rsia-melinda-dhai-kediri",
    primaryHospitalName: "RSIA Melinda DHAI Kediri",
    photo: "/media/doctors/dr-al-imroatus.webp",
    avatarInitials: "AI",
    avatarBg: "#0d746d",
    isByAppointment: true,
    verificationStatus: "provisional_wa_confirm",
    verificationBadge: "Konfirmasi via WA Admission",
    scheduleSummary: "By Appointment & On-Call (Konfirmasi via Admission)",
    consultationFeeDisplay: "Konfirmasi via Admission",
    languages: ["Indonesia", "Jawa"],
    biography:
      "Dokter Spesialis Penyakit Dalam RSIA Melinda DHAI Kediri. Melayani konsultasi kesehatan dewasa, PrimeCare MCU, perawatan diabetes dan hipertensi, serta pendampingan medis bagi ibu hamil.",
    education: [
      "Dokter Spesialis Penyakit Dalam (Sp.PD)",
      "Anggota Komite Medik RSIA Melinda DHAI Kediri",
    ],
    clinicalFocus: [
      "Perawatan diabetes, tekanan darah tinggi & kolesterol",
      "Pendampingan ibu hamil dengan gula darah tinggi atau darah tinggi",
      "Keluhan lambung, tiroid & infeksi pada orang dewasa",
      "Pemeriksaan Medical Check-Up & persiapan operasi",
    ],
    schedules: [
      {
        day: "Sesuai Perjanjian",
        hours: "By Appointment & On-Call",
        mode: "By Appointment",
        hospitalSlug: "rsia-melinda-dhai-kediri",
        hospitalName: "RSIA Melinda DHAI Kediri",
        statusLabel: "Konfirmasi via WA Admission",
      },
    ],
  },
  {
    slug: "andreanti-laktasi",
    name: "Andreanti Dewi Anggraeni, S.E., M.M.",
    shortName: "Andreanti Dewi A., S.E., M.M.",
    poli: "Laktasi",
    specialty: "Konseling Laktasi",
    subSpecialty: "Konselor Laktasi & Pendampingan Menyusui",
    coeSlug: "laktasi-nutrisi",
    primaryHospitalSlug: "rsia-melinda-dhai-kediri",
    primaryHospitalName: "RSIA Melinda DHAI Kediri",
    photo: "/media/doctors/konselor-dea-v2.webp",
    avatarInitials: "AD",
    avatarBg: "#5b2eb8",
    isByAppointment: true,
    verificationStatus: "provisional_wa_confirm",
    verificationBadge: "Konfirmasi via WA Admission",
    scheduleSummary: "By Appointment (Konseling Menyusui & ASI Eksklusif)",
    consultationFeeDisplay: "Reservasi via Admission",
    languages: ["Indonesia", "Jawa"],
    biography:
      "Konselor Laktasi RSIA Melinda DHAI Kediri yang mendampingi ibu sejak persiapan menyusui saat hamil, melatih posisi pelekatan bayi, hingga mengatur penyimpanan ASI perah bagi ibu bekerja.",
    education: [
      "Pelatihan Konseling Menyusui & Manajemen Laktasi",
      "Magister Manajemen (M.M.) & Sarjana Ekonomi (S.E.)",
    ],
    clinicalFocus: [
      "Persiapan menyusui sejak hamil & Inisiasi Menyusu Dini",
      "Perbaikan posisi & pelekatan bayi agar menyusui nyaman",
      "Solusi payudara bengkak, puting lecet & relaktasi",
      "Panduan memerah dan menyimpan ASI untuk ibu bekerja",
    ],
    schedules: [
      {
        day: "Sesuai Perjanjian",
        hours: "By Appointment",
        mode: "By Appointment",
        hospitalSlug: "poliklinik-spesialis-dan-diagnostik-melinda",
        hospitalName: "Klinik Laktasi RSIA Melinda DHAI",
        statusLabel: "Konfirmasi via WA Admission",
      },
    ],
  },
  {
    slug: "hanifah-anestesi",
    name: "dr. Hanifah Ratih, Sp.An-KIC",
    shortName: "dr. Hanifah Ratih, Sp.An-KIC",
    poli: "Anestesi",
    specialty: "Anestesi & Intensive Care",
    subSpecialty: "Spesialis Anestesi Konsultan Intensive Care",
    roleTitle: "Anggota Komite Medik",
    coeSlug: "anestesi-perioperatif",
    primaryHospitalSlug: "rsia-melinda-dhai-kediri",
    primaryHospitalName: "RSIA Melinda DHAI Kediri",
    photo: "/media/doctors/dr-hanifah.webp",
    avatarInitials: "HR",
    avatarBg: "#0e7c86",
    isByAppointment: true,
    verificationStatus: "sk_verified",
    verificationBadge: "Sesuai Jadwal Tindakan",
    scheduleSummary: "Tindakan Terjadwal, SC ERACS & Siaga On-Call",
    consultationFeeDisplay: "Terintegrasi Tindakan",
    languages: ["Indonesia", "English"],
    biography:
      "Dokter Spesialis Anestesi Konsultan Perawatan Intensif (Sp.An-KIC) RSIA Melinda DHAI Kediri. Menangani pembiusan operasi sesar ERACS yang nyaman, pengendalian nyeri, dan keselamatan kamar operasi.",
    education: [
      "Spesialis Anestesiologi & Terapi Intensif — Konsultan Intensive Care (Sp.An-KIC)",
      "Anggota Komite Medik RSIA Melinda DHAI Kediri",
    ],
    clinicalFocus: [
      "Pembiusan khusus operasi sesar metode ERACS",
      "Pengendalian nyeri pasca-operasi agar ibu cepat pulih",
      "Pemeriksaan keamanan fisik sebelum operasi",
      "Penanganan gawat darurat & perawatan intensif",
    ],
    schedules: [
      {
        day: "Sesuai Perjanjian",
        hours: "Sesuai Jadwal Operasi / ERACS & Siaga On-Call",
        mode: "By Appointment",
        hospitalSlug: "paviliun-persalinan-dan-rawat-inap-melinda",
        hospitalName: "Kamar Operasi & Intensif RSIA Melinda DHAI",
        statusLabel: "Terverifikasi SK Medis",
      },
    ],
  },
  {
    slug: "dedi-wahyu",
    name: "dr. Dedi Wahyu Indrawijaya",
    shortName: "dr. Dedi Wahyu Indrawijaya",
    poli: "Umum",
    specialty: "Poli Umum",
    subSpecialty: "Dokter Umum • Anggota Komite Medik",
    roleTitle: "Anggota Komite Medik",
    coeSlug: "gawat-darurat-igd",
    primaryHospitalSlug: "rsia-melinda-dhai-kediri",
    primaryHospitalName: "RSIA Melinda DHAI Kediri",
    avatarInitials: "DW",
    avatarBg: "#0b646b",
    isByAppointment: false,
    verificationStatus: "provisional_wa_confirm",
    verificationBadge: "Konfirmasi via WA Admission",
    scheduleSummary: "Senin & Selasa 15.00–20.00 WIB",
    consultationFeeDisplay: "Umum, Asuransi & BPJS",
    languages: ["Indonesia", "Jawa"],
    biography:
      "Dokter Umum RSIA Melinda DHAI Kediri yang melayani pemeriksaan kesehatan harian keluarga, keluhan demam atau flu, serta konsultasi awal sebelum rujukan ke spesialis.",
    education: [
      "Dokter Umum — Profesi Dokter",
      "Anggota Komite Medik RSIA Melinda DHAI Kediri",
    ],
    clinicalFocus: [
      "Pemeriksaan kesehatan harian anak, ibu & dewasa",
      "Penanganan keluhan awal demam, flu & nyeri ringan",
      "Cek kesehatan dasar & surat keterangan sehat",
      "Koordinasi rujukan ke dokter spesialis di RSIA Melinda",
    ],
    schedules: [
      {
        day: "Senin",
        hours: "15.00 – 20.00 WIB",
        mode: "Reguler",
        hospitalSlug: "rsia-melinda-dhai-kediri",
        hospitalName: "Poli Umum RSIA Melinda DHAI",
        statusLabel: "Konfirmasi via WA Admission",
      },
      {
        day: "Selasa",
        hours: "15.00 – 20.00 WIB",
        mode: "Reguler",
        hospitalSlug: "rsia-melinda-dhai-kediri",
        hospitalName: "Poli Umum RSIA Melinda DHAI",
        statusLabel: "Konfirmasi via WA Admission",
      },
    ],
  },
  {
    slug: "dewanti-kusuma",
    name: "dr. Dewanti Kusuma Sari",
    shortName: "dr. Dewanti Kusuma Sari",
    poli: "Umum",
    specialty: "Poli Umum",
    subSpecialty: "Dokter Umum • Anggota Komite Medik",
    roleTitle: "Anggota Komite Medik",
    coeSlug: "gawat-darurat-igd",
    primaryHospitalSlug: "rsia-melinda-dhai-kediri",
    primaryHospitalName: "RSIA Melinda DHAI Kediri",
    avatarInitials: "DK",
    avatarBg: "#0e7c86",
    isByAppointment: false,
    verificationStatus: "provisional_wa_confirm",
    verificationBadge: "Konfirmasi via WA Admission",
    scheduleSummary: "Rabu & Kamis 15.00–20.00 WIB",
    consultationFeeDisplay: "Umum, Asuransi & BPJS",
    languages: ["Indonesia", "Jawa"],
    biography:
      "Dokter Umum RSIA Melinda DHAI Kediri yang melayani konsultasi kesehatan keluarga setiap Rabu dan Kamis sore dengan pemeriksaan yang teliti dan komunikatif.",
    education: [
      "Dokter Umum — Profesi Dokter",
      "Anggota Komite Medik RSIA Melinda DHAI Kediri",
    ],
    clinicalFocus: [
      "Konsultasi kesehatan harian untuk seluruh keluarga",
      "Penanganan keluhan demam, batuk pilek & pencernaan",
      "Cek tekanan darah & pemeriksaan kesehatan dasar",
      "Tindak lanjut hasil laboratorium rawat jalan",
    ],
    schedules: [
      {
        day: "Rabu",
        hours: "15.00 – 20.00 WIB",
        mode: "Reguler",
        hospitalSlug: "rsia-melinda-dhai-kediri",
        hospitalName: "Poli Umum RSIA Melinda DHAI",
        statusLabel: "Konfirmasi via WA Admission",
      },
      {
        day: "Kamis",
        hours: "15.00 – 20.00 WIB",
        mode: "Reguler",
        hospitalSlug: "rsia-melinda-dhai-kediri",
        hospitalName: "Poli Umum RSIA Melinda DHAI",
        statusLabel: "Konfirmasi via WA Admission",
      },
    ],
  },
  {
    slug: "maya-kusumawati",
    name: "dr. Maya Kusumawati",
    shortName: "dr. Maya Kusumawati",
    poli: "Umum",
    specialty: "Poli Umum",
    subSpecialty: "Dokter Umum • Kepala Unit Rawat Jalan",
    roleTitle: "Anggota Komite Medik • Kanit Rawat Jalan",
    coeSlug: "gawat-darurat-igd",
    primaryHospitalSlug: "rsia-melinda-dhai-kediri",
    primaryHospitalName: "RSIA Melinda DHAI Kediri",
    avatarInitials: "MK",
    avatarBg: "#b86e00",
    isByAppointment: false,
    verificationStatus: "provisional_wa_confirm",
    verificationBadge: "Konfirmasi via WA Admission",
    scheduleSummary: "Jumat & Sabtu 15.00–20.00 WIB",
    consultationFeeDisplay: "Umum, Asuransi & BPJS",
    languages: ["Indonesia", "Jawa"],
    biography:
      "Dokter Umum dan Kepala Unit Rawat Jalan RSIA Melinda DHAI Kediri. Melayani konsultasi Poliklinik Umum setiap Jumat dan Sabtu sore sekaligus memastikan kenyamanan layanan rawat jalan.",
    education: [
      "Dokter Umum — Profesi Dokter",
      "Anggota Komite Medik & Kanit Rawat Jalan RSIA Melinda DHAI",
    ],
    clinicalFocus: [
      "Konsultasi Poliklinik Umum hari Jumat & Sabtu",
      "Penanganan keluhan kesehatan umum anak dan dewasa",
      "Pemeriksaan kesehatan dasar & edukasi pencegahan",
      "Tindak lanjut pemeriksaan laboratorium dasar",
    ],
    schedules: [
      {
        day: "Jumat",
        hours: "15.00 – 20.00 WIB",
        mode: "Reguler",
        hospitalSlug: "rsia-melinda-dhai-kediri",
        hospitalName: "Poli Umum RSIA Melinda DHAI",
        statusLabel: "Konfirmasi via WA Admission",
      },
      {
        day: "Sabtu",
        hours: "15.00 – 20.00 WIB",
        mode: "Reguler",
        hospitalSlug: "rsia-melinda-dhai-kediri",
        hospitalName: "Poli Umum RSIA Melinda DHAI",
        statusLabel: "Konfirmasi via WA Admission",
      },
    ],
  },
  {
    slug: "lismardiana",
    name: "dr. Lismardiana",
    shortName: "dr. Lismardiana",
    poli: "IGD",
    specialty: "IGD 24 Jam",
    subSpecialty: "Dokter Jaga IGD 24 Jam • Anggota Komite Medik",
    roleTitle: "Anggota Komite Medik",
    coeSlug: "gawat-darurat-igd",
    primaryHospitalSlug: "instalasi-gawat-darurat-dan-nicu-melinda",
    primaryHospitalName: "IGD 24 Jam RSIA Melinda DHAI",
    avatarInitials: "LM",
    avatarBg: "#c81e3a",
    isByAppointment: false,
    verificationStatus: "provisional_wa_confirm",
    verificationBadge: "Siaga IGD 24 Jam",
    scheduleSummary: "IGD 24 Jam (Shift giliran bulanan RSIA Melinda DHAI)",
    consultationFeeDisplay: "Layanan Gawat Darurat 24/7",
    languages: ["Indonesia", "Jawa"],
    biography:
      "Dokter Jaga IGD 24 Jam RSIA Melinda DHAI Kediri yang menangani kondisi darurat kehamilan, bayi baru lahir, demam kejang anak, dan keluhan darurat keluarga sepanjang hari.",
    education: [
      "Dokter Umum Terlatih Gawat Darurat Ibu, Bayi & Umum",
      "Anggota Komite Medik RSIA Melinda DHAI Kediri",
    ],
    clinicalFocus: [
      "Penanganan cepat tanda bahaya kehamilan di IGD",
      "Penanganan darurat bayi baru lahir & demam kejang anak",
      "Observasi awal, infus, terapi uap & perawatan luka",
      "Koordinasi langsung Kamar Bersalin, NICU & Ambulance 0354-691016",
    ],
    schedules: [
      {
        day: "Senin",
        hours: "Siaga 24 Jam (Shift Giliran IGD)",
        mode: "IGD 24 Jam",
        hospitalSlug: "instalasi-gawat-darurat-dan-nicu-melinda",
        hospitalName: "IGD 24 Jam RSIA Melinda DHAI",
        statusLabel: "Siaga 24/7 (0354-691016)",
      },
      {
        day: "Selasa",
        hours: "Siaga 24 Jam (Shift Giliran IGD)",
        mode: "IGD 24 Jam",
        hospitalSlug: "instalasi-gawat-darurat-dan-nicu-melinda",
        hospitalName: "IGD 24 Jam RSIA Melinda DHAI",
        statusLabel: "Siaga 24/7 (0354-691016)",
      },
      {
        day: "Rabu",
        hours: "Siaga 24 Jam (Shift Giliran IGD)",
        mode: "IGD 24 Jam",
        hospitalSlug: "instalasi-gawat-darurat-dan-nicu-melinda",
        hospitalName: "IGD 24 Jam RSIA Melinda DHAI",
        statusLabel: "Siaga 24/7 (0354-691016)",
      },
      {
        day: "Kamis",
        hours: "Siaga 24 Jam (Shift Giliran IGD)",
        mode: "IGD 24 Jam",
        hospitalSlug: "instalasi-gawat-darurat-dan-nicu-melinda",
        hospitalName: "IGD 24 Jam RSIA Melinda DHAI",
        statusLabel: "Siaga 24/7 (0354-691016)",
      },
      {
        day: "Jumat",
        hours: "Siaga 24 Jam (Shift Giliran IGD)",
        mode: "IGD 24 Jam",
        hospitalSlug: "instalasi-gawat-darurat-dan-nicu-melinda",
        hospitalName: "IGD 24 Jam RSIA Melinda DHAI",
        statusLabel: "Siaga 24/7 (0354-691016)",
      },
      {
        day: "Sabtu",
        hours: "Siaga 24 Jam (Shift Giliran IGD)",
        mode: "IGD 24 Jam",
        hospitalSlug: "instalasi-gawat-darurat-dan-nicu-melinda",
        hospitalName: "IGD 24 Jam RSIA Melinda DHAI",
        statusLabel: "Siaga 24/7 (0354-691016)",
      },
      {
        day: "Minggu",
        hours: "Siaga 24 Jam (Shift Giliran IGD)",
        mode: "IGD 24 Jam",
        hospitalSlug: "instalasi-gawat-darurat-dan-nicu-melinda",
        hospitalName: "IGD 24 Jam RSIA Melinda DHAI",
        statusLabel: "Siaga 24/7 (0354-691016)",
      },
    ],
  },
] as const;

export function getDoctorBySlug(slug: string): DoctorRecord | undefined {
  return DOCTORS.find((doc) => doc.slug === slug);
}

export function getDoctorWhatsAppBookingUrl(doctor: DoctorRecord, customNote?: string): string {
  const baseMsg = `Halo Admission RSIA Melinda DHAI Kediri, saya ingin konfirmasi jadwal dan reservasi konsultasi ${doctor.shortName} (${doctor.specialty}).`;
  const msg = customNote ? `${baseMsg} ${customNote}` : baseMsg;
  return buildWhatsAppUrl(msg);
}
