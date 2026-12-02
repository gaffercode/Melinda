import type { RegionFilter } from "@/data/hospitals";
import { HospitalDirectoryClient } from "@/components/hospital/HospitalDirectoryClient";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/rumah-sakit",
  title: "Fasilitas & Kamar Rawat Inap | RSIA Melinda Kediri",
  description:
    "Lihat fasilitas poliklinik, IGD, NICU, ruang bersalin, serta foto dan pilihan kamar rawat inap RSIA Melinda DHAI Kediri.",
});

export default async function RumahSakitPage({
  searchParams,
}: {
  searchParams: Promise<{ wilayah?: string; q?: string }>;
}) {
  const params = await searchParams;
  const validRegions: RegionFilter[] = [
    "Semua",
    "Rumah Sakit Utama",
    "Gawat Darurat & NICU",
    "Poliklinik & Diagnostik",
    "Rawat Inap & Persalinan",
  ];
  const initialRegion = validRegions.includes(params.wilayah as RegionFilter)
    ? (params.wilayah as RegionFilter)
    : "Semua";

  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <EditorialPageHeader
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Profil RS & Kamar Rawat Inap" }]}
        eyebrow="Jl. Balowerti II No. 59 · Terakreditasi LARS"
        title="Fasilitas Rumah Sakit & Kamar Rawat Inap"
        description="Kenali lokasi poliklinik, IGD, NICU, ruang bersalin, serta pilihan kamar rawat inap dari VIP hingga kelas 3 di RSIA Melinda DHAI Kediri. Lihat fasilitas tiap kamar dan tanyakan ketersediaannya kepada petugas pendaftaran."
      />

      <div className="siloam-container mt-4">
        <HospitalDirectoryClient initialRegion={initialRegion} initialQuery={params.q ?? ""} />
      </div>
    </div>
  );
}
