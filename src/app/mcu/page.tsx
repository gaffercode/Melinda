import { MCU_CATEGORIES } from "@/data/mcu";
import { McuCatalogClient } from "@/components/hospital/McuCatalogClient";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/mcu",
  title: "Medical Check-Up & Program Kesehatan | RSIA Melinda Kediri",
  description:
    "Bandingkan paket medical check-up RSIA Melinda Kediri. Lihat isi paket, persiapan pemeriksaan, serta program persalinan, USG, dan imunisasi.",
});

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
        description="Bandingkan isi paket medical check-up dan persiapan pemeriksaannya. Katalog RSIA Melinda juga memuat informasi layanan persalinan, USG, skrining kehamilan, imunisasi, dan pengantaran obat."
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
