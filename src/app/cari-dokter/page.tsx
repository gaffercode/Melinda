import { ArrowUpRight } from "lucide-react";
import { SPECIALTY_FILTERS } from "@/data/doctors";
import { HOSPITAL_INFO, buildWhatsAppUrl } from "@/data/hospitals";
import { DoctorDirectoryClient } from "@/components/hospital/DoctorDirectoryClient";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";

export const metadata = {
  title: "Jadwal & Cari Dokter Spesialis — RSIA Melinda DHAI Kediri",
};

export default async function CariDokterPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; spesialis?: string; rs?: string; coe?: string }>;
}) {
  const params = await searchParams;
  const waAdmissionUrl = buildWhatsAppUrl(
    "Halo Admission RSIA Melinda DHAI Kediri, saya ingin konfirmasi jadwal praktik dokter dan pendaftaran poliklinik.",
  );

  return (
    <div className="min-h-screen bg-white pb-16 sm:pb-24">
      <EditorialPageHeader
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Jadwal Dokter" }]}
        eyebrow="Tim Medis RSIA Melinda DHAI Kediri"
        title="Jadwal & Dokter Spesialis"
        description="Lihat jadwal 11 dokter kami untuk poli harian, Saturday Clinic hari Sabtu, Private Clinic hari Minggu, serta IGD 24 jam di Jl. Balowerti II No. 59."
        aside={
          <div className="flex flex-col items-start gap-1 text-left lg:items-end lg:text-right">
            <span className="melinda-meta uppercase tracking-[0.06em]">
              Konfirmasi Jadwal &amp; Antrean
            </span>
            <a
              href={waAdmissionUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1 text-[13.5px] font-[520] text-[#0b646b] transition-colors hover:text-[#ee6225]"
            >
              <span>WA Admission {HOSPITAL_INFO.whatsappDisplay}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.65} />
            </a>
          </div>
        }
      />

      <div className="siloam-container mt-4">
        <DoctorDirectoryClient
          initialQuery={params.q ?? ""}
          initialSpecialty={params.spesialis ?? SPECIALTY_FILTERS[0]}
          initialHospital={params.rs ?? "all"}
          initialCoe={params.coe ?? "all"}
        />
      </div>
    </div>
  );
}
