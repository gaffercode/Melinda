import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MagneticButton, SpotlightCard } from "@/components/easyui";
import { HOSPITAL_INFO, buildWhatsAppUrl } from "@/data/hospitals";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/daftar-online",
  title: "Daftar Online & Antar Obat Hay Melinda | RSIA Melinda",
  description:
    "Pilih dokter dan hari praktik, lalu konfirmasi pendaftaran RSIA Melinda Kediri melalui WhatsApp. Tanyakan juga layanan antar obat Hay Melinda.",
});

const DIGITAL_PILLARS = [
  {
    num: "01",
    title: "Pendaftaran Poliklinik",
    desc: "Buka jadwal dokter, pilih poli dan waktu praktik, lalu ajukan janji kunjungan.",
    status: "Tersedia di Website",
  },
  {
    num: "02",
    title: "WhatsApp Pendaftaran",
    desc: `Konfirmasi jadwal, antrean, dan alur pembayaran lewat ${HOSPITAL_INFO.whatsappDisplay}.`,
    status: "Konfirmasi Kunjungan",
  },
  {
    num: "03",
    title: "Antar Obat Hay Melinda",
    desc: "Tanyakan ketersediaan, area, dan biaya pengantaran obat resep sebelum pulang.",
    status: "Atur Pengantaran",
  },
  {
    num: "04",
    title: "IGD & Ambulance 24 Jam",
    desc: `Untuk kondisi gawat darurat atau koordinasi ambulans, telepon ${HOSPITAL_INFO.admissionPhone}.`,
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
        description="Untuk daftar berobat, pilih dokter dan hari praktik, lalu hubungi pendaftaran untuk konfirmasi. Jika membutuhkan obat resep dikirim ke rumah, tanyakan layanan Hay Melinda kepada petugas."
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
            <h2 className="melinda-h2">Pilih jadwal dan konfirmasi kunjungan</h2>
            <p className="melinda-body mt-1">
              Gunakan jadwal untuk memilih waktu praktik. Hubungi petugas jika perlu cek ketersediaan antrean.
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
              <span>Chat WhatsApp Pendaftaran</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.65} />
            </MagneticButton>
          </div>
        </section>
      </div>
    </div>
  );
}
