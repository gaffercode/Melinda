export type MegaMenuKey = "layanan" | "coe" | "info";
export type NavItemKey = "dokter" | "layanan" | "igd" | "coe" | "kamar" | "info";

export interface HeaderNavLink {
  readonly label: string;
  readonly href: string;
}

export function resolveActiveRouteKey(pathname: string): NavItemKey | null {
  if (
    pathname.startsWith("/cari-dokter") ||
    pathname.startsWith("/jadwal-dokter") ||
    pathname.startsWith("/dokter")
  ) {
    return "dokter";
  }

  if (pathname.startsWith("/mcu")) {
    return "layanan";
  }

  if (pathname.startsWith("/pusat-unggulan") || pathname === "/nest") {
    return "coe";
  }

  if (pathname.startsWith("/rumah-sakit")) {
    return "kamar";
  }

  if (
    pathname.startsWith("/tentang-kami") ||
    pathname.startsWith("/berita") ||
    pathname.startsWith("/jurnal-kesehatan") ||
    pathname.startsWith("/bpjs") ||
    pathname.startsWith("/rujukan-cepat") ||
    pathname.startsWith("/hubungi-kami") ||
    pathname.startsWith("/faqs")
  ) {
    return "info";
  }

  return null;
}

export const LAYANAN_PRIMARY_LINKS: readonly HeaderNavLink[] = [
  { label: "Persalinan Nyaman & SC ERACS", href: "/nest" },
  { label: "OBGYN & USG 4D", href: "/mcu/paket/usg-4d-dan-fetomaternal" },
  { label: "NICU 24 Jam & Kesehatan Anak", href: "/pusat-unggulan/anak-perinatologi" },
  { label: "Poli Spesialis Penyakit Dalam", href: "/pusat-unggulan/penyakit-dalam" },
  { label: "Klinik Konseling Laktasi", href: "/pusat-unggulan/laktasi-nutrisi" },
];

export const LAYANAN_PROGRAM_LINKS: readonly HeaderNavLink[] = [
  { label: "Semua Layanan & Paket", href: "/mcu" },
  { label: "PrimeCare MCU (Sp.PD)", href: "/mcu/paket/mcu-primecare-penyakit-dalam" },
  { label: "Antar Obat Hay Melinda", href: "/mcu/paket/hay-melinda-antar-obat" },
  { label: "Skrining M-NIPT & HPV DNA", href: "/mcu/paket/skrining-genetik-m-nipt-hpv" },
  { label: "Baby Newborn Photography", href: "/mcu/paket/baby-newborn-photography" },
  { label: "Dapur Sehat Jawa", href: "/mcu/paket/dapur-sehat-jawa" },
  { label: "Imunisasi Anak & Ibu Hamil", href: "/mcu/paket/vaksinasi-anak-idai-dan-ibu-hamil" },
  { label: "Lab, EKG & Radiologi 24 Jam", href: "/mcu/paket/laboratorium-pk-dan-radiologi-24-jam" },
  { label: "Melinda Voyage Outreach", href: "/mcu/paket/melinda-voyage-outreach" },
];

export const INFO_FACILITY_LINKS: readonly HeaderNavLink[] = [
  { label: "Profil RS & Kamar VIP – KRIS", href: "/rumah-sakit" },
  { label: "Layanan Persalinan & Ibu-Anak", href: "/nest" },
  { label: "Mitra AdMedika & BPJS Kesehatan", href: "/bpjs" },
];

export const INFO_INSTITUTION_LINKS: readonly HeaderNavLink[] = [
  { label: "Sejarah & Manajemen RSIA Melinda", href: "/tentang-kami" },
  { label: "Pendaftaran Online & Hay Melinda", href: "/daftar-online" },
];

export const MOBILE_DRAWER_LINKS: readonly HeaderNavLink[] = [
  { label: "Pasien & Pengunjung (Beranda)", href: "/" },
  { label: "Jadwal & Cari Dokter", href: "/cari-dokter" },
  { label: "Layanan Kesehatan & Program", href: "/mcu" },
  { label: "Pusat Layanan Unggulan", href: "/pusat-unggulan" },
  { label: "Persalinan Nyaman & Ibu-Anak", href: "/nest" },
  { label: "Profil RS & Kamar VIP – KRIS", href: "/rumah-sakit" },
  { label: "Berita Melinda & Jurnal Kesehatan", href: "/berita" },
  { label: "Sambutan Direktur Utama", href: "/tentang-kami#sambutan" },
  { label: "Asuransi AdMedika & BPJS", href: "/bpjs" },
  { label: "Sejarah & Manajemen Kami", href: "/tentang-kami" },
  { label: "Hubungi Kami & FAQ", href: "/hubungi-kami" },
];
