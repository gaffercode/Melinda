import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CENTERS_OF_EXCELLENCE } from "@/data/coe";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";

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
            <span>Lihat Jadwal 11 Dokter</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.65} />
          </Link>
        }
      />

      {/* SWISS STYLE ORTHOGONAL GRID MATRIX (Zero Generic Icons) */}
      <div className="siloam-container mt-6">
        <div className="grid grid-cols-1 border-t border-l border-[#e2e8f0] md:grid-cols-2">
          {CENTERS_OF_EXCELLENCE.map((coe, idx) => {
            const detailHref =
              coe.slug === "ibu-dan-anak" ? "/nest" : `/pusat-unggulan/${coe.slug}`;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <article
                key={coe.slug}
                className="group relative flex flex-col justify-between border-r border-b border-[#e2e8f0] bg-white transition-colors hover:bg-[#fafdfd]"
              >
                {/* Swiss Top Hover Rule */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#f97316] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />

                <div>
                  {/* Swiss Top Index Bar */}
                  <div className="grid grid-cols-12 items-center border-b border-[#e2e8f0]">
                    <div className="col-span-2 border-r border-[#e2e8f0] px-4 py-3 text-[13px] font-[540] tabular-nums tracking-[0.12em] text-[var(--text-accent)]">
                      {num}
                    </div>
                    <div className="col-span-10 px-4 py-3 text-[11px] font-[500] tracking-[0.09em] text-[#64748b] uppercase">
                      {coe.nameEn}
                    </div>
                  </div>

                  {/* Swiss Content & Ruled List */}
                  <div className="p-6 sm:p-7">
                    <h2 className="melinda-h2">
                      <Link
                        href={detailHref}
                        className="transition-colors group-hover:text-[#067577]"
                      >
                        {coe.name}
                      </Link>
                    </h2>

                    <p className="melinda-body mt-3">{coe.description}</p>

                    <ul className="mt-5 divide-y divide-[#edf5f6] border-t border-[#e2e8f0] text-[12.5px] text-[#525c73]">
                      {coe.subSpecialties.slice(0, 3).map((item, sIdx) => (
                        <li key={item} className="flex items-baseline gap-3 py-2">
                          <span className="text-[10.5px] font-[520] tabular-nums text-[var(--text-muted)]">
                            {num}.{sIdx + 1}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Swiss Bottom Ledger Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e2e8f0] bg-[#fafdfd] px-6 py-3.5 text-[12px]">
                  <span className="font-[460] text-[#067577]">{coe.statsLabel}</span>
                  <div className="flex items-center gap-5">
                    <Link
                      href={`/cari-dokter?coe=${coe.slug}`}
                      className="font-[480] text-[#64748b] transition-colors hover:text-[#067577]"
                    >
                      Jadwal Dokter
                    </Link>
                    <Link
                      href={detailHref}
                      className="inline-flex items-center gap-1 font-[520] text-[#067577] transition-colors hover:text-[var(--text-accent)]"
                    >
                      <span>Detail Unit</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.65} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
