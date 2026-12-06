import { ArrowUpRight } from "lucide-react";
import { FastReferralClient } from "@/components/hospital/FastReferralClient";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";
import { HOSPITAL_INFO } from "@/data/hospitals";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/rujukan-cepat",
  title: "Rujukan Cepat Bidan & Faskes | RSIA Melinda Kediri",
  description:
    "Bidan, klinik, dan puskesmas dapat mengisi lembar Rujukan Cepat RSIA Melinda Kediri sebelum pasien tiba. Lihat tautan dan kontak tim IGD.",
});

export default function RujukanCepatPage() {
  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <EditorialPageHeader
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Program Rujukan Cepat" }]}
        eyebrow="Bidan, Puskesmas & Klinik Mitra · Tanpa Login"
        title="Rujukan Cepat dalam Satu Halaman"
        description={`Bidan, klinik, dan puskesmas dapat memberi kabar ke tim ${HOSPITAL_INFO.brandName} sebelum pasien tiba. Buka lembar rujukan untuk mengisi informasi ibu hamil, bayi, atau pasien yang memerlukan layanan spesialis.`}
        aside={
          <img
            src="/media/brand/logo-rujukan-cepat.png"
            alt="Logo Resmi Program Rujukan Cepat RSIA Melinda"
            width={359}
            height={226}
            decoding="async"
            className="h-12 w-auto object-contain sm:h-14"
          />
        }
      />

      <div className="siloam-container mt-4">
        <section className="flex flex-wrap items-center justify-between gap-5 rounded-xl border border-[#cde2e4] bg-[#f6fbfb] p-5 sm:p-6">
          <div>
            <p className="melinda-eyebrow text-[var(--text-accent)]">Jalur Utama Resmi</p>
            <h2 className="melinda-h2 mt-1">Jalur Utama Resmi — Lembar Rujukan Pasien</h2>
            <p className="melinda-body mt-1">Isi lembar rujukan tanpa akun dan cetak salinannya sebagai PDF bila diperlukan.</p>
          </div>
          <a
            href={HOSPITAL_INFO.referralSheetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#067577] px-6 text-[13px] font-[520] text-white transition-colors hover:bg-[#055f61]"
          >
            <span>Isi Lembar Rujukan</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </section>

        <p className="melinda-caption mt-10">
          Jalur Cadangan (Pra-Notifikasi Ringkas via WhatsApp) — bukan pengganti lembar rujukan resmi maupun panggilan IGD 24 Jam.
        </p>
        <div className="mt-3">
          <FastReferralClient />
        </div>
      </div>
    </div>
  );
}
