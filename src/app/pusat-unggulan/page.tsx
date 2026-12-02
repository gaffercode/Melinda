import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CENTERS_OF_EXCELLENCE } from "@/data/coe";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";
import { PusatUnggulanShowcase } from "@/components/hospital/PusatUnggulanShowcase";

export const metadata = {
  title: "Pusat Layanan Unggulan Ibu, Anak & Keluarga — RSIA Melinda DHAI Kediri",
};

export default function PusatUnggulanPage() {
  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <EditorialPageHeader
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Pusat Layanan Unggulan" }]}
        eyebrow="01 — 08 · Pusat Layanan Unggulan"
        title="Pusat Layanan Unggulan"
        description="Delapan layanan utama yang saling terhubung: mulai dari persalinan ERACS, poli kandungan dan anak, penyakit dalam, konseling laktasi, anestesi, hingga IGD 24 jam."
        aside={
          <Link
            href="/cari-dokter"
            className="inline-flex items-center gap-1.5 text-[13px] font-[520] text-[#067577] transition-colors hover:text-[var(--text-accent)]"
          >
            <span className="melinda-roll">
              <span className="melinda-roll-in">
                <span>Lihat Jadwal 11 Dokter</span>
                <span aria-hidden="true">Lihat Jadwal 11 Dokter</span>
              </span>
            </span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.65} />
          </Link>
        }
      />

      {/* SWISS STYLE ORTHOGONAL GRID MATRIX WITH 8 DESCRIPTION-MATCHED CLINICAL MOTION SPECIMENS */}
      <PusatUnggulanShowcase items={CENTERS_OF_EXCELLENCE} />
    </div>
  );
}
