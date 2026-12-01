import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MagneticButton, SpotlightCard } from "@/components/easyui";
import { HOSPITAL_INFO, buildWhatsAppUrl } from "@/data/hospitals";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";

export const metadata = {
  title: "Pendaftaran Online & Layanan Antar Obat Hay Melinda — RSIA Melinda DHAI Kediri",
};

const DIGITAL_PILLARS = [
  {
    num: "01",
    title: "Pendaftaran Poliklinik",
    desc: "Pilih jadwal 11 dokter RSIA Melinda DHAI secara online sebelum berangkat ke rumah sakit.",
    status: "Tersedia di Website",
  },
  {
    num: "02",
    title: "WhatsApp Admission",
    desc: `Cek jam praktik dokter dan manfaat polis asuransi di ${HOSPITAL_INFO.whatsappDisplay}.`,
    status: "Respons Harian",
  },
  {
    num: "03",
    title: "Antar Obat Hay Melinda",
    desc: "Obat resep diperiksa apoteker lalu dikirim tersegel langsung ke rumah agar ibu tidak perlu antre.",
    status: "8 Depo Farmasi RS",
  },
  {
    num: "04",
    title: "IGD & Ambulance 24 Jam",
    desc: `Penanganan darurat ibu hamil, bayi, anak, dan umum setiap saat di ${HOSPITAL_INFO.admissionPhone}.`,
    status: "Buka 24 Jam",
  },
] as const;

export default function LayananDigitalMelindaPage() {
  const waUrl = buildWhatsAppUrl(
    "Halo Admission RSIA Melinda DHAI Kediri, saya ingin menggunakan layanan pendaftaran online / menanyakan pengantaran obat Hay Melinda.",
  );

  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <EditorialPageHeader
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Pendaftaran Online & Hay Melinda" }]}
        eyebrow="Akses Pasien & Antar Obat"
        title="Pendaftaran Online & Hay Melinda"
        description="Memudahkan ibu hamil, ibu menyusui, dan keluarga di Kediri untuk atur jadwal periksa serta terima obat di rumah tanpa antre."
      />

      <div className="siloam-container mt-6 space-y-16">
        <div className="grid grid-cols-1 border-t border-l border-[#e2e8f0] sm:grid-cols-2 lg:grid-cols-4">
          {DIGITAL_PILLARS.map((f) => (
            <SpotlightCard key={f.num} className="border-r border-b border-[#e2e8f0] bg-white p-6">
              <span className="text-[11px] font-[540] tabular-nums tracking-[0.1em] text-[var(--text-accent)]">
                {f.num}
              </span>
              <h2 className="melinda-h3 mt-2.5">{f.title}</h2>
              <p className="melinda-caption mt-2">{f.desc}</p>
              <p className="mt-4 text-[11.5px] font-[500] text-[#067577]">{f.status}</p>
            </SpotlightCard>
          ))}
        </div>

        <section className="flex flex-col justify-between gap-6 border-t border-[#e5f1f2] pt-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="melinda-h2">Siap Rencanakan Kunjungan ke RSIA Melinda DHAI?</h2>
            <p className="melinda-body mt-1">
              Jl. Balowerti II No. 59, Kota Kediri · Pilih dokter spesialis atau hubungi WA Admission.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/cari-dokter"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#cde2e4] px-4 text-[12.5px] font-[500] text-[#067577] transition-colors hover:border-[#078d8f]"
            >
              <span>Lihat Jadwal Dokter</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.65} />
            </Link>
            <MagneticButton
              href={waUrl}
              external
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[var(--text-accent)] px-5 text-[12.5px] font-[520] text-white transition-colors hover:bg-[var(--accent-hover)]"
            >
              <span>Chat WA Admission</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.65} />
            </MagneticButton>
          </div>
        </section>
      </div>
    </div>
  );
}
