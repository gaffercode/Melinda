export interface PartnerLogoEntry {
  slug: string;
  name: string;
  src: string;
  /** Optically balanced height/max-width classes for compact homepage grid */
  homeClass: string;
  /** Optically balanced height/max-width classes for /bpjs directory grid */
  bpjsClass: string;
}

/**
 * 25 major official insurance, TPA, clinical lab, humanitarian, and banking partners
 * of RSIA Melinda DHAI Kediri. All assets are verified official marks stored locally
 * under `public/media/partners/` (see `public/media/partners/sources.txt`).
 */
export const MAJOR_PARTNER_LOGOS: readonly PartnerLogoEntry[] = [
  {
    slug: "bri-life",
    name: "BRI Life",
    src: "/media/partners/bri-life.svg",
    homeClass: "max-h-[24px] max-w-[116px]",
    bpjsClass: "max-h-[28px] max-w-[136px]",
  },
  {
    slug: "inhealth",
    name: "Mandiri Inhealth",
    src: "/media/partners/inhealth.webp",
    homeClass: "max-h-[30px] max-w-[116px]",
    bpjsClass: "max-h-[36px] max-w-[136px]",
  },
  {
    slug: "admedika",
    name: "AdMedika",
    src: "/media/partners/admedika.webp",
    homeClass: "max-h-[34px] max-w-[100px]",
    bpjsClass: "max-h-[42px] max-w-[118px]",
  },
  {
    slug: "car-life",
    name: "CAR Life Insurance",
    src: "/media/partners/car-life.webp",
    homeClass: "max-h-[28px] max-w-[118px]",
    bpjsClass: "max-h-[34px] max-w-[138px]",
  },
  {
    slug: "owlexa",
    name: "Owlexa Healthcare",
    src: "/media/partners/owlexa.webp",
    homeClass: "max-h-[30px] max-w-[118px]",
    bpjsClass: "max-h-[36px] max-w-[138px]",
  },
  {
    slug: "garda-medika",
    name: "Garda Medika",
    src: "/media/partners/garda-medika.webp",
    homeClass: "max-h-[32px] max-w-[112px]",
    bpjsClass: "max-h-[38px] max-w-[132px]",
  },
  {
    slug: "docdoc",
    name: "DocDoc",
    src: "/media/partners/docdoc.svg",
    homeClass: "max-h-[20px] max-w-[114px]",
    bpjsClass: "max-h-[24px] max-w-[134px]",
  },
  {
    slug: "medlink",
    name: "MedLink",
    src: "/media/partners/medlink.webp",
    homeClass: "max-h-[34px] max-w-[96px]",
    bpjsClass: "max-h-[42px] max-w-[112px]",
  },
  {
    slug: "healthmetrix",
    name: "HealthMetrics",
    src: "/media/partners/healthmetrix.webp",
    homeClass: "max-h-[26px] max-w-[122px]",
    bpjsClass: "max-h-[32px] max-w-[144px]",
  },
  {
    slug: "tirta-medical-centre",
    name: "Tirta Medical Centre",
    src: "/media/partners/tirta-medical-centre.svg",
    homeClass: "max-h-[32px] max-w-[114px]",
    bpjsClass: "max-h-[38px] max-w-[134px]",
  },
  {
    slug: "bca-life",
    name: "BCA Life",
    src: "/media/partners/bca-life.svg",
    homeClass: "max-h-[22px] max-w-[120px]",
    bpjsClass: "max-h-[26px] max-w-[142px]",
  },
  {
    slug: "bni-life",
    name: "BNI Life",
    src: "/media/partners/bni-life.svg",
    homeClass: "max-h-[32px] max-w-[106px]",
    bpjsClass: "max-h-[38px] max-w-[124px]",
  },
  {
    slug: "fwd",
    name: "FWD Insurance",
    src: "/media/partners/fwd.svg",
    homeClass: "max-h-[24px] max-w-[104px]",
    bpjsClass: "max-h-[30px] max-w-[122px]",
  },
  {
    slug: "jamkrindo",
    name: "Jamkrindo",
    src: "/media/partners/jamkrindo.webp",
    homeClass: "max-h-[30px] max-w-[116px]",
    bpjsClass: "max-h-[36px] max-w-[136px]",
  },
  {
    slug: "prudential",
    name: "Prudential",
    src: "/media/partners/prudential.svg",
    homeClass: "max-h-[20px] max-w-[120px]",
    bpjsClass: "max-h-[24px] max-w-[140px]",
  },
  {
    slug: "reliance",
    name: "Asuransi Reliance Indonesia",
    src: "/media/partners/reliance.webp",
    homeClass: "max-h-[30px] max-w-[118px]",
    bpjsClass: "max-h-[36px] max-w-[138px]",
  },
  {
    slug: "fullerton",
    name: "Fullerton Health",
    src: "/media/partners/fullerton.webp",
    homeClass: "max-h-[28px] max-w-[122px]",
    bpjsClass: "max-h-[34px] max-w-[144px]",
  },
  {
    slug: "bpjs-kesehatan",
    name: "BPJS Kesehatan",
    src: "/media/partners/bpjs-kesehatan.svg",
    homeClass: "max-h-[22px] max-w-[126px]",
    bpjsClass: "max-h-[28px] max-w-[152px]",
  },
  {
    slug: "sam-husada",
    name: "Sam Husada",
    src: "/media/partners/sam-husada.webp",
    homeClass: "max-h-[32px] max-w-[106px]",
    bpjsClass: "max-h-[38px] max-w-[126px]",
  },
  {
    slug: "sima",
    name: "SIMA Lab",
    src: "/media/partners/sima.webp",
    homeClass: "max-h-[26px] max-w-[124px]",
    bpjsClass: "max-h-[32px] max-w-[146px]",
  },
  {
    slug: "ultra-medika",
    name: "Ultra Medica",
    src: "/media/partners/ultra-medika.webp",
    homeClass: "max-h-[24px] max-w-[128px]",
    bpjsClass: "max-h-[30px] max-w-[152px]",
  },
  {
    slug: "pmi",
    name: "Palang Merah Indonesia (PMI)",
    src: "/media/partners/pmi.svg",
    homeClass: "max-h-[32px] max-w-[84px]",
    bpjsClass: "max-h-[40px] max-w-[96px]",
  },
  {
    slug: "bri",
    name: "Bank BRI",
    src: "/media/partners/bri.svg",
    homeClass: "max-h-[22px] max-w-[116px]",
    bpjsClass: "max-h-[26px] max-w-[136px]",
  },
  {
    slug: "bca",
    name: "Bank BCA",
    src: "/media/partners/bca.svg",
    homeClass: "max-h-[26px] max-w-[112px]",
    bpjsClass: "max-h-[32px] max-w-[132px]",
  },
  {
    slug: "bank-jatim",
    name: "Bank Jatim",
    src: "/media/partners/bank-jatim.svg",
    homeClass: "max-h-[28px] max-w-[116px]",
    bpjsClass: "max-h-[34px] max-w-[138px]",
  },
];

export const OFFICIAL_PARTNER_LOGOS = MAJOR_PARTNER_LOGOS;

export const PRIMARY_BPJS_PARTNER: PartnerLogoEntry =
  MAJOR_PARTNER_LOGOS.find((p) => p.slug === "bpjs-kesehatan") ?? MAJOR_PARTNER_LOGOS[0];

export const SECONDARY_PARTNER_LOGOS: readonly PartnerLogoEntry[] = MAJOR_PARTNER_LOGOS.filter(
  (p) => p.slug !== "bpjs-kesehatan",
);
