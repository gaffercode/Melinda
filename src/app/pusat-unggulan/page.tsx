import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CENTERS_OF_EXCELLENCE } from "@/data/coe";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";
import { PusatUnggulanShowcase } from "@/components/hospital/PusatUnggulanShowcase";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildItemListSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/pusat-unggulan",
  title: "Layanan Ibu, Anak & Keluarga | RSIA Melinda Kediri",
  description:
    "Lihat layanan kandungan, persalinan, poli anak, NICU, laktasi, penyakit dalam, pemeriksaan penunjang, dan IGD 24 jam di RSIA Melinda Kediri.",
});

export default function PusatUnggulanPage() {
  return (
    <div className="min-h-screen">
      <JsonLd
        data={buildItemListSchema({
          path: "/pusat-unggulan",
          name: "Pusat Layanan Unggulan RSIA Melinda DHAI Kediri",
          items: CENTERS_OF_EXCELLENCE.map((coe) => ({
            name: coe.name,
            path: coe.slug === "ibu-dan-anak" ? "/nest" : `/pusat-unggulan/${coe.slug}`,
          })),
        })}
      />
      <EditorialPageHeader
        stageChapter="units"
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Pusat Layanan Unggulan" }]}
        eyebrow="01 — 08 · Pusat Layanan Unggulan"
        title="Pusat Layanan Unggulan"
        description="Untuk pemeriksaan kehamilan, mulai dari Poli Kandungan. Lihat juga layanan persalinan, Poli Anak dan NICU, konseling menyusui, penyakit dalam, anestesi, pemeriksaan penunjang, serta IGD 24 jam."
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
      {/* Only the header is a stage window; the unit grid and its gutters sit on white. */}
      <div className="bg-white pb-20 sm:pb-24">
        <PusatUnggulanShowcase items={CENTERS_OF_EXCELLENCE} />
      </div>
    </div>
  );
}
