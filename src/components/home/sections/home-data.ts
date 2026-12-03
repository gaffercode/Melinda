export type HeroTab = "all" | "doctor" | "service";

export const SMART_PLACEHOLDERS = [
  "Kebidanan & Kandungan (OBGYN)",
  "dr. Dibya Arfianda, Sp.OG",
  "Persalinan Nyaman SC ERACS",
  "Skrining Kromosom M-NIPT",
  "Tumbuh Kembang & Imunisasi Anak",
];

// Swiss-numbered 01–06 Pusat Unggulan (Persalinan & ERACS sampai Anestesi & KIC)
export const COE_SHOWCASE_SLIDES = [
  {
    index: "01",
    eyebrow: "Persalinan & ERACS",
    title: "Persalinan Normal & Sesar ERACS",
    desc: "Diskusikan pilihan persalinan dengan dokter kandungan. Kamar bersalin RSIA Melinda buka 24 jam.",
    image: "/media/facilities/coe-persalinan-konsultasi.webp",
    objectPosition: "55% 46%",
    href: "/nest",
  },
  {
    index: "02",
    eyebrow: "OBGYN & USG 4D",
    title: "Kebidanan, Kandungan & USG 4D",
    desc: "Cek jadwal Poli Kandungan untuk kontrol kehamilan, USG, program hamil, dan konsultasi kontrasepsi.",
    image: "/media/facilities/coe-obgyn-usg4d.webp",
    objectPosition: "22% 45%",
    href: "/pusat-unggulan/obgyn-fetomaternal",
  },
  {
    index: "03",
    eyebrow: "Anak & NICU",
    title: "Kesehatan Anak, Tumbuh Kembang & NICU",
    desc: "Kunjungi Poli Anak untuk imunisasi atau pemantauan tumbuh kembang. Kenali juga layanan bayi baru lahir dan NICU.",
    image: "/media/facilities/coe-anak-perinatologi.webp",
    objectPosition: "48% 45%",
    href: "/pusat-unggulan/anak-perinatologi",
  },
  {
    index: "04",
    eyebrow: "Penyakit Dalam & MCU",
    title: "Spesialis Penyakit Dalam & PrimeCare MCU",
    desc: "Konsultasikan kesehatan dewasa atau lihat pemeriksaan dalam paket PrimeCare MCU.",
    image: "/media/facilities/coe-mcu-penyakit-dalam-v2.webp",
    objectPosition: "50% 18%",
    href: "/pusat-unggulan/penyakit-dalam",
  },
  {
    index: "05",
    eyebrow: "Laktasi & Dapur Sehat Jawa",
    title: "Konseling Menyusui & Dapur Sehat Jawa",
    desc: "Tanyakan bantuan untuk posisi menyusui, pelekatan bayi, dan pengelolaan ASI perah.",
    image: "/media/facilities/coe-konseling-laktasi.webp",
    objectPosition: "50% 24%",
    href: "/pusat-unggulan/laktasi-nutrisi",
  },
  {
    index: "06",
    eyebrow: "Anestesi & KIC",
    title: "Anestesi ERACS & Perawatan Intensif",
    desc: "Kenali peran dokter anestesi sebelum operasi, selama tindakan, dan dalam pengendalian nyeri setelah operasi.",
    image: "/media/facilities/coe-anestesi-perawatan.webp",
    objectPosition: "50% 42%",
    href: "/pusat-unggulan/anestesi-perioperatif",
  },
] as const;

export const MELINDA_EDITORIAL_STATEMENTS = [
  {
    num: "01",
    title: "Kontrol Kehamilan & Persalinan SC ERACS",
    statement:
      "Mulai dari kontrol di Poli Kandungan dan bicarakan rencana persalinan dengan dokter. Lihat pilihan kamar untuk pemulihan.",
    linkLabel: "Layanan Persalinan & OBGYN",
    href: "/nest",
  },
  {
    num: "02",
    title: "Ruang NICU 24 Jam, Poli Anak & Laktasi",
    statement:
      "Lihat layanan perawatan bayi baru lahir, konsultasi menyusui, imunisasi, dan pemantauan tumbuh kembang anak.",
    linkLabel: "Kesehatan Anak & Laktasi",
    href: "/pusat-unggulan/anak-perinatologi",
  },
  {
    num: "03",
    title: "PrimeCare MCU & Penyakit Dalam",
    statement:
      "Lihat pemeriksaan yang tercakup dalam paket dan persiapan yang bisa dikonfirmasi sebelum berkunjung.",
    linkLabel: "PrimeCare MCU Sp.PD",
    href: "/mcu/paket/mcu-primecare-penyakit-dalam",
  },
  {
    num: "04",
    title: "BPJS Kesehatan & Asuransi",
    statement:
      "Ketahui alur rujukan JKN dan tanyakan manfaat polis asuransi sebelum datang ke rumah sakit.",
    linkLabel: "Lihat Panduan BPJS & Asuransi",
    href: "/bpjs",
  },
] as const;

export type MaternalStage = "Hamil" | "PromilNifas";
export type WarningSymptom = "N" | "Y";
export type MaternalScreeningBadge =
  | "Edukasi Rutin"
  | "Anjuran Konsultasi Poli"
  | "Segera Evaluasi Medis / IGD";

export type DiastolicBpRange = "" | "<80" | "80-89" | "90-109" | ">=110";

export interface MaternalScreeningInput {
  maternalStage: MaternalStage | "";
  warningSymptom: WarningSymptom | "";
  weight: string | number;
  height: string | number;
  gestationWindow: string;
  systolicBp: string;
  diastolicBp: DiastolicBpRange;
}

export interface MaternalScreeningResult {
  badge: MaternalScreeningBadge;
  /** Null when weight or height is invalid; only urgent guidance is returned then. */
  bmi: string | null;
  milestoneNote: string;
  actionNote: string;
}

const MATERNAL_MILESTONE_MAP: Record<string, string> = {
  promil:
    "Pra-Hamil: Mulai konsumsi asam folat harian, cek kesehatan dasar, dan konsultasi rencana hamil bersama dokter kandungan.",
  t1: "Trimester 1 (1–13 Minggu): Lanjutkan asam folat, USG awal kehamilan, dan opsi tes darah M-NIPT mulai minggu ke-10.",
  t2: "Trimester 2 (14–27 Minggu): Waktu ideal untuk USG 4D, cek kadar Hb, dan pemeriksaan gula darah kehamilan.",
  t3_tdap:
    "Trimester 3 Awal (28–36 Minggu): Waktu yang tepat untuk vaksin Tdap ibu hamil (27–36 minggu) dan memantau gerak bayi setiap hari.",
  t3_term:
    "Trimester 3 Akhir (37–40+ Minggu): Siapkan tas bersalin, Buku KIA, dan diskusikan pilihan persalinan normal atau SC ERACS.",
  nifas:
    "Masa Nifas & Menyusui: Jaga asupan protein untuk pemulihan luka, jadwalkan kontrol nifas, konseling laktasi, dan imunisasi dasar bayi.",
};

export function computeMaternalScreening(
  input: MaternalScreeningInput,
): MaternalScreeningResult | null {
  if (!Object.hasOwn(MATERNAL_MILESTONE_MAP, input.gestationWindow)) return null;
  if (input.systolicBp === "" || input.diastolicBp === "" || input.warningSymptom === "") {
    return null;
  }

  const hasHighBp = input.systolicBp === "140-159" || input.diastolicBp === "90-109";
  const needsUrgentEval =
    input.warningSymptom === "Y" || input.systolicBp === ">=160" || input.diastolicBp === ">=110";

  // Urgent guidance must never depend on the measurements being valid.
  const w = Number(input.weight);
  const heightCm = Number(input.height);
  const measurementsValid =
    Number.isFinite(w) && Number.isFinite(heightCm) && w >= 30 && w <= 200 && heightCm >= 120 && heightCm <= 210;
  if (!measurementsValid && !needsUrgentEval) return null;
  const bmiVal = measurementsValid ? w / (heightCm / 100) ** 2 : null;

  const badge: MaternalScreeningBadge = needsUrgentEval
    ? "Segera Evaluasi Medis / IGD"
    : hasHighBp || (bmiVal !== null && (bmiVal >= 30 || bmiVal < 18.5))
      ? "Anjuran Konsultasi Poli"
      : "Edukasi Rutin";

  const actionNote = needsUrgentEval
    ? "Ada tanda waspada atau tekanan darah tinggi yang perlu segera diperiksa. Hubungi atau datang langsung ke IGD 24 Jam RSIA Melinda DHAI (0354-691016)."
    : hasHighBp
      ? "Tekanan darah perlu dipantau lebih dekat bersama dokter kandungan atau dokter penyakit dalam pada jadwal kontrol terdekat."
      : "Parameter dasar terlihat baik untuk panduan harian. Tetap lanjutkan kontrol kehamilan rutin minimal 6 kali bersama dokter.";

  return {
    badge,
    bmi: bmiVal === null ? null : bmiVal.toFixed(1),
    milestoneNote: MATERNAL_MILESTONE_MAP[input.gestationWindow],
    actionNote,
  };
}
