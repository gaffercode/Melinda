import type { RegionFilter } from "@/data/hospitals";
import { HospitalDirectoryClient } from "@/components/hospital/HospitalDirectoryClient";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";

export const metadata = {
  title: "Profil Fasilitas & Kamar Rawat Inap (VIP – KRIS) — RSIA Melinda DHAI Kediri",
};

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
        title="Fasilitas & 42 Tempat Tidur Rawat Inap"
        description="IGD & Ambulance 24 jam (0354-691016), Kamar VIP Tulip dan Rafflesia, Kelas 1–2, Kelas 3 standar KRIS BPJS, 20 box bayi, dan 2 bed NICU dalam satu lokasi."
      />

      <div className="siloam-container mt-4">
        <HospitalDirectoryClient initialRegion={initialRegion} initialQuery={params.q ?? ""} />
      </div>
    </div>
  );
}
