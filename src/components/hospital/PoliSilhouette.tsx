import type { DoctorRecord } from "@/data/doctors";

export type PoliKey = DoctorRecord["poli"];

export interface PoliEditorialMeta {
  poli: PoliKey;
  index: string;
  shortLabel: string;
  fullLabel: string;
  motifCaption: string;
  specialtyFilter: string;
  strokeHex: string;
  accentHex: string;
  washBg: string;
}

export const POLI_EDITORIAL_META: readonly PoliEditorialMeta[] = [
  {
    poli: "OBGYN",
    index: "01",
    shortLabel: "OBGYN",
    fullLabel: "Kebidanan & Kandungan",
    motifCaption: "Kehamilan, USG 4D & ERACS",
    specialtyFilter: "Kebidanan & Kandungan (OBGYN)",
    strokeHex: "#0b646b",
    accentHex: "#ee6225",
    washBg: "#eaf6f6",
  },
  {
    poli: "Anak",
    index: "02",
    shortLabel: "Anak",
    fullLabel: "Kesehatan Anak & NICU",
    motifCaption: "Bayi Baru Lahir & Tumbuh Kembang",
    specialtyFilter: "Kesehatan Anak (Pediatri)",
    strokeHex: "#039187",
    accentHex: "#ee6225",
    washBg: "#e9faf6",
  },
  {
    poli: "Penyakit Dalam",
    index: "03",
    shortLabel: "Penyakit Dalam",
    fullLabel: "Penyakit Dalam & MCU",
    motifCaption: "Kesehatan Dewasa & Skrining",
    specialtyFilter: "Penyakit Dalam (Interna)",
    strokeHex: "#0d746d",
    accentHex: "#ee6225",
    washBg: "#ebf7f6",
  },
  {
    poli: "Laktasi",
    index: "04",
    shortLabel: "Laktasi",
    fullLabel: "Konseling Laktasi",
    motifCaption: "Pendampingan Menyusui & ASI",
    specialtyFilter: "Konseling Laktasi",
    strokeHex: "#5b3ea8",
    accentHex: "#0e7c86",
    washBg: "#f3f0fc",
  },
  {
    poli: "Anestesi",
    index: "05",
    shortLabel: "Anestesi KIC",
    fullLabel: "Anestesi & Perawatan Intensif",
    motifCaption: "Pembiusan ERACS & Pemulihan",
    specialtyFilter: "Anestesi & Intensive Care",
    strokeHex: "#0e7c86",
    accentHex: "#ee6225",
    washBg: "#eaf6f7",
  },
  {
    poli: "Umum",
    index: "06",
    shortLabel: "Poli Umum",
    fullLabel: "Poliklinik Umum",
    motifCaption: "Pemeriksaan Kesehatan Keluarga",
    specialtyFilter: "Poli Umum",
    strokeHex: "#0b646b",
    accentHex: "#039187",
    washBg: "#eef7f7",
  },
  {
    poli: "IGD",
    index: "07",
    shortLabel: "IGD 24 Jam",
    fullLabel: "Gawat Darurat 24 Jam",
    motifCaption: "Penanganan Darurat Ibu & Anak",
    specialtyFilter: "IGD 24 Jam",
    strokeHex: "#d95218",
    accentHex: "#ee6225",
    washBg: "#fff3ec",
  },
] as const;

export function getPoliMeta(poli: PoliKey): PoliEditorialMeta {
  return POLI_EDITORIAL_META.find((item) => item.poli === poli) ?? POLI_EDITORIAL_META[0];
}

export function PoliSilhouette({
  poli,
  variant = "watermark",
  className = "",
}: {
  poli: PoliKey;
  variant?: "watermark" | "emblem";
  className?: string;
}) {
  const isWatermark = variant === "watermark";
  const strokeWidth = isWatermark ? 1.35 : 1.75;
  const accentStrokeWidth = isWatermark ? 1.45 : 1.85;

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {poli === "OBGYN" ? (
        <>
          {isWatermark ? (
            <circle cx="66" cy="70" r="24" fill="currentColor" fillOpacity="0.06" />
          ) : null}
          <circle cx="54" cy="24" r="9.5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
          <path
            d="M47 34 C37 44 34 64 39 85 C42 97 46 104 48 110"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <path
            d="M60 35 C66 44 79 53 83 66 C87 79 79 93 64 98 C58 100 54 104 53 110"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <path
            d="M46 46 C51 59 61 68 74 69"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <path
            d="M62 79 C58 75 58 69 63 69 C65.4 69 67 70.8 67 72 C67 70.8 68.6 69 71 69 C76 69 76 75 72 79 L67 84 Z"
            stroke="#ee6225"
            strokeWidth={accentStrokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : null}

      {poli === "Anak" ? (
        <>
          {isWatermark ? (
            <circle cx="60" cy="64" r="26" fill="currentColor" fillOpacity="0.06" />
          ) : null}
          <circle cx="44" cy="48" r="10.5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
          <path d="M40.5 49 Q44 52 47.5 49" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
          <path
            d="M54 52 C68 50 82 56 86 67 C89 76 80 85 67 85 C53 85 40 79 37 69 C35.5 64 38 59 42 57"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <path
            d="M22 72 C33 96 74 101 97 78"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <path
            d="M80 24 L82.2 31.5 L89.5 33.5 L82.2 35.5 L80 43 L77.8 35.5 L70.5 33.5 L77.8 31.5 Z"
            stroke="#ee6225"
            strokeWidth={accentStrokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : null}

      {poli === "Penyakit Dalam" ? (
        <>
          {isWatermark ? (
            <circle cx="60" cy="60" r="27" fill="currentColor" fillOpacity="0.055" />
          ) : null}
          <path
            d="M30 22 H38 M72 22 H80 M34 22 V40 C34 54 44 63 55 63 C66 63 76 54 76 40 V22"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M55 63 V77 C55 92 71 99 84 91 C93 85 96 73 91 64"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <circle cx="89" cy="55" r="8.5" stroke="currentColor" strokeWidth={strokeWidth} />
          <circle cx="89" cy="55" r="3" stroke="#ee6225" strokeWidth={accentStrokeWidth} />
        </>
      ) : null}

      {poli === "Laktasi" ? (
        <>
          {isWatermark ? (
            <circle cx="60" cy="66" r="26" fill="currentColor" fillOpacity="0.06" />
          ) : null}
          <path
            d="M60 20 C60 20 84 49 84 68 C84 82.4 73.3 94 60 94 C46.7 94 36 82.4 36 68 C36 49 60 20 60 20 Z"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M23 68 C25 91 41 104 61 104 C81 104 95 92 98 73"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <circle cx="65" cy="72" r="6.5" stroke="#ee6225" strokeWidth={accentStrokeWidth} />
        </>
      ) : null}

      {poli === "Anestesi" ? (
        <>
          {isWatermark ? (
            <circle cx="60" cy="60" r="27" fill="currentColor" fillOpacity="0.055" />
          ) : null}
          <path
            d="M60 18 L92 31 V59 C92 80 78 96 60 104 C42 96 28 80 28 59 V31 L60 18 Z"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="42" y1="58" x2="78" y2="58" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
          <line x1="60" y1="40" x2="60" y2="76" stroke="#ee6225" strokeWidth={accentStrokeWidth} strokeLinecap="round" />
        </>
      ) : null}

      {poli === "Umum" ? (
        <>
          {isWatermark ? (
            <circle cx="60" cy="60" r="27" fill="currentColor" fillOpacity="0.055" />
          ) : null}
          <path
            d="M28 43 A36 36 0 1 1 28 77"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <path
            d="M53 38 H67 V53 H82 V67 H67 V82 H53 V67 H38 V53 H53 Z"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="60" r="4" stroke="#ee6225" strokeWidth={accentStrokeWidth} />
        </>
      ) : null}

      {poli === "IGD" ? (
        <>
          {isWatermark ? (
            <circle cx="60" cy="60" r="27" fill="#ee6225" fillOpacity="0.06" />
          ) : null}
          <circle cx="60" cy="60" r="36" stroke="currentColor" strokeWidth={strokeWidth} />
          <path
            d="M60 36 V84 M36 60 H84"
            stroke="#ee6225"
            strokeWidth={accentStrokeWidth}
            strokeLinecap="round"
          />
        </>
      ) : null}
    </svg>
  );
}
