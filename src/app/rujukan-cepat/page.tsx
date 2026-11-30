import { FastReferralClient } from "@/components/hospital/FastReferralClient";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";
import { HOSPITAL_INFO } from "@/data/hospitals";

export const metadata = {
  title: "Rujukan Cepat 1 Halaman (Bidan, Puskesmas & Faskes Mitra) — RSIA Melinda DHAI Kediri",
};

export default function RujukanCepatPage() {
  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <EditorialPageHeader
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Program Rujukan Cepat" }]}
        eyebrow="Bidan, Puskesmas & Klinik Mitra · Tanpa Login"
        title="Rujukan Cepat dalam Satu Halaman"
        description={`Kirim info rujukan ibu hamil, bayi/NICU, atau poli spesialis langsung ke tim IGD ${HOSPITAL_INFO.brandName} tanpa perlu membuat akun.`}
        aside={
          <img
            src="/media/brand/logo-rujukan-cepat.png"
            alt="Logo Resmi Program Rujukan Cepat RSIA Melinda"
            className="h-12 w-auto object-contain sm:h-14"
          />
        }
      />

      <div className="siloam-container mt-4">
        <FastReferralClient />
      </div>
    </div>
  );
}
