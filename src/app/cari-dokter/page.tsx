import { ArrowUpRight } from "lucide-react";
import { DOCTORS } from "@/data/doctors";
import { HOSPITAL_INFO, buildWhatsAppUrl } from "@/data/hospitals";
import { DoctorDirectoryClient } from "@/components/hospital/DoctorDirectoryClient";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildItemListSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/cari-dokter",
  title: "Jadwal Dokter RSIA Melinda DHAI Kediri",
  description:
    "Cek jadwal dokter kandungan, anak, penyakit dalam, dan poli lain di RSIA Melinda Kediri. Cari berdasarkan nama atau hari dan konfirmasi kunjungan.",
  canonical: "/cari-dokter",
});

export default function CariDokterPage() {
  const waAdmissionUrl = buildWhatsAppUrl(
    "Halo Admission RSIA Melinda DHAI Kediri, saya ingin konfirmasi jadwal praktik dokter dan pendaftaran poliklinik.",
  );

  return (
    <div className="min-h-screen bg-white pb-16 sm:pb-24">
      <JsonLd
        data={buildItemListSchema({
          path: "/cari-dokter",
          name: "Tim Dokter Spesialis & Dokter Umum RSIA Melinda DHAI Kediri",
          items: DOCTORS.map((doc) => ({ name: doc.name, path: `/dokter/${doc.slug}` })),
        })}
      />
      <EditorialPageHeader
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Jadwal Dokter" }]}
        eyebrow="Tim Medis RSIA Melinda DHAI Kediri"
        title="Jadwal Dokter RSIA Melinda"
        description="Cari dokter berdasarkan nama, poli, atau hari praktik. Lihat jadwal dokter kandungan, anak, penyakit dalam, dan poli lain di RSIA Melinda DHAI Kediri. Hubungi pendaftaran untuk memastikan jadwal dan antrean sebelum berangkat."
        aside={
          <div className="flex flex-col items-start gap-1 text-left lg:items-end lg:text-right">
            <span className="melinda-meta uppercase tracking-[0.06em]">
              Konfirmasi Jadwal &amp; Antrean
            </span>
            <a
              href={waAdmissionUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1 text-[13.5px] font-[520] text-[#067577] transition-colors hover:text-[var(--text-accent)]"
            >
              <span>WA Admission {HOSPITAL_INFO.whatsappDisplay}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.65} />
            </a>
          </div>
        }
      />

      <div className="siloam-container mt-4">
        <DoctorDirectoryClient />
      </div>
    </div>
  );
}
