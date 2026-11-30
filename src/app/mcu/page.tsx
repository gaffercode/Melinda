import { MCU_CATEGORIES } from "@/data/mcu";
import { McuCatalogClient } from "@/components/hospital/McuCatalogClient";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";

export const metadata = {
  title: "Medical Check-Up (MCU), Persalinan, M-NIPT & Program Unggulan — RSIA Melinda DHAI Kediri",
};

export default async function McuPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string; q?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <EditorialPageHeader
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Program & Layanan Kesehatan" }]}
        eyebrow="Melinda PrimeCare MCU & Program Pilihan"
        title="Medical Check-Up, Persalinan & Program Kesehatan"
        description="Temukan paket PrimeCare MCU bersama dokter penyakit dalam, persalinan SC ERACS, USG 4D, tes darah M-NIPT, imunisasi anak, hingga antar obat Hay Melinda."
      />

      <div className="siloam-container mt-4">
        <McuCatalogClient
          initialCategory={params.kategori ?? MCU_CATEGORIES[0]}
          initialQuery={params.q ?? ""}
        />
      </div>
    </div>
  );
}
