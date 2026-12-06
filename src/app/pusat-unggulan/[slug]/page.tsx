import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Breadcrumb, MagneticButton } from "@/components/easyui";
import { CENTERS_OF_EXCELLENCE, getCoeBySlug } from "@/data/coe";
import { DOCTORS } from "@/data/doctors";
import { DoctorCard } from "@/components/hospital/DoctorCard";
import { OximeterFigure } from "@/components/hospital/OximeterFigure";
import { ClinicalUnitGuide } from "@/components/hospital/ClinicalUnitGuide";
import { JsonLd } from "@/components/seo/JsonLd";
import { getClinicalGuideByCoeSlug } from "@/data/unit-guides";
import { buildBreadcrumbSchema, buildMedicalWebPageSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return CENTERS_OF_EXCELLENCE.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const coe = getCoeBySlug((await params).slug);
  if (!coe) return {};
  const shortTitle = `${coe.shortName} | RSIA Melinda Kediri`;
  const title = coe.name.length <= 38 ? `${coe.name} | RSIA Melinda Kediri` : shortTitle;
  return buildPageMetadata({
    path: `/pusat-unggulan/${coe.slug}`,
    canonical: coe.slug === "ibu-dan-anak" ? "/nest" : `/pusat-unggulan/${coe.slug}`,
    title,
    description: coe.summary,
    image: coe.heroImage,
  });
}

export default async function CoeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const coe = getCoeBySlug(slug);
  if (!coe) notFound();

  const unitIndex = CENTERS_OF_EXCELLENCE.findIndex((c) => c.slug === coe.slug);
  const unitNum = String(unitIndex + 1).padStart(2, "0");

  const directSpecialists = DOCTORS.filter((d) => d.coeSlug === coe.slug);
  const specialists = directSpecialists.length > 0 ? directSpecialists : DOCTORS.slice(0, 3);
  const clinicalGuide = getClinicalGuideByCoeSlug(coe.slug);

  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <JsonLd
        data={buildBreadcrumbSchema([
          { label: "Beranda", href: "/" },
          { label: "Pusat Layanan Unggulan", href: "/pusat-unggulan" },
          { label: coe.shortName },
        ])}
      />
      <JsonLd
        data={buildMedicalWebPageSchema({
          path: coe.slug === "ibu-dan-anak" ? "/nest" : `/pusat-unggulan/${coe.slug}`,
          name: `${coe.name} — RSIA Melinda DHAI Kediri`,
          description: coe.summary,
          image: coe.heroImage,
          reviewedByName: clinicalGuide?.reviewedBy,
          lastReviewed: clinicalGuide?.lastReviewedIso,
          citations: clinicalGuide?.references.map((r) => `${r.organization}: ${r.title} (${r.year})`),
        })}
      />
      {/* SWISS STYLE TOP BAR & UNIT RAIL (01 Persalinan & ERACS -> 06 Anestesi & KIC + 07–08) */}
      <header className="bg-white pt-6 pb-8 sm:pt-8 sm:pb-10">
        <div className="siloam-container">
          <Breadcrumb
            items={[
              { label: "Beranda", href: "/" },
              { label: "Pusat Layanan Unggulan", href: "/pusat-unggulan" },
              { label: `${unitNum} · ${coe.shortName}` },
            ]}
          />

          {/* Horizontal Swiss Unit Switcher (01–08) */}
          <nav
            aria-label="Navigasi unit Pusat Unggulan"
            className="mt-5 grid grid-cols-2 border-t border-l border-[#e2e8f0] sm:grid-cols-4 lg:grid-cols-8"
          >
            {CENTERS_OF_EXCELLENCE.map((item, idx) => {
              const isCurrent = item.slug === coe.slug;
              const href = item.slug === "ibu-dan-anak" ? "/nest" : `/pusat-unggulan/${item.slug}`;
              return (
                <Link
                  key={item.slug}
                  href={href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`relative border-r border-b border-[#e2e8f0] px-3 py-2.5 transition-colors ${
                    isCurrent
                      ? "bg-[#067577] text-white"
                      : "bg-white text-[#525c73] hover:bg-[#f6fbfb] hover:text-[#067577]"
                  }`}
                >
                  <span
                    className={`block text-[10px] font-[540] tabular-nums tracking-[0.12em] ${
                      isCurrent ? "text-[var(--text-accent-on-dark)]" : "text-[#067577]"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-0.5 block truncate text-[11.5px] font-[480]">
                    {item.shortName}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Swiss Style Asymmetric 12-Column Architectural Masthead */}
          <div className="mt-6 grid grid-cols-1 border border-[#e2e8f0] lg:grid-cols-12">
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:border-r lg:border-[#e2e8f0] lg:p-10">
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#e2e8f0] pb-4">
                  <p className="melinda-eyebrow">{coe.nameEn}</p>
                  <span className="text-[28px] font-[380] leading-none tabular-nums tracking-[-0.04em] text-[var(--text-accent)] sm:text-[34px]">
                    {unitNum}
                  </span>
                </div>

                <h1 className="melinda-h1 mt-5">{coe.name}</h1>
                <p className="melinda-lead mt-4">{coe.description}</p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#e2e8f0] pt-5">
                <p className="melinda-caption font-[480] text-[#067577]">{coe.statsLabel}</p>
                <MagneticButton
                  href={`/cari-dokter?coe=${coe.slug}`}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--text-accent)] px-5 text-[12.5px] font-[520] text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <span>Lihat Jadwal Dokter</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.65} />
                </MagneticButton>
              </div>
            </div>

            <div
              className={`border-t border-[#e2e8f0] lg:col-span-5 lg:border-t-0 ${
                coe.slug === "diagnostik-nipt" ? "bg-[#f6f1eb]" : "bg-[#eef7f7]"
              }`}
            >
              <img
                src={coe.heroImage}
                alt={coe.name}
                width={coe.slug === "diagnostik-nipt" ? 960 : 1200}
                height={coe.slug === "diagnostik-nipt" ? 1200 : 750}
                decoding="async"
                className={
                  coe.slug === "diagnostik-nipt"
                    ? "aspect-[4/5] w-full object-contain lg:h-full lg:max-h-[460px] lg:aspect-auto"
                    : "aspect-[16/10] w-full object-cover object-top lg:h-full lg:min-h-[360px] lg:aspect-auto"
                }
              />
            </div>
          </div>
        </div>
      </header>

      <div className="siloam-container space-y-16 pt-4">
        {/* SWISS STYLE 3-COLUMN ORTHOGONAL SPECIFICATION GRID */}
        <section aria-label="Rincian layanan unit">
          <div className="grid grid-cols-1 border-t border-l border-[#e2e8f0] lg:grid-cols-3">
            {[
              { num: "01", title: "Cakupan Layanan", items: coe.subSpecialties },
              { num: "02", title: "Kondisi yang Ditangani", items: coe.conditions },
              { num: "03", title: "Tindakan & Penunjang", items: coe.procedures },
            ].map((col) => (
              <div
                key={col.num}
                className="border-r border-b border-[#e2e8f0] bg-white p-6 sm:p-7"
              >
                <div className="flex items-baseline justify-between border-b border-[#e2e8f0] pb-3.5">
                  <h2 className="melinda-h3">{col.title}</h2>
                  <span className="text-[11px] font-[540] tabular-nums tracking-[0.12em] text-[var(--text-accent)]">
                    {unitNum}.{col.num}
                  </span>
                </div>
                <ul className="mt-4 divide-y divide-[#edf5f6] text-[13.5px] leading-[1.65] text-[#525c73]">
                  {col.items.map((item, idx) => (
                    <li key={item} className="flex items-baseline gap-3 py-2.5 first:pt-0 last:pb-0">
                      <span className="shrink-0 text-[10.5px] font-[500] tabular-nums text-[var(--text-muted)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {coe.slug === "anak-perinatologi" ? <OximeterFigure /> : null}

        {clinicalGuide ? <ClinicalUnitGuide guide={clinicalGuide} /> : null}

        {/* Clinicians Roster */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[#e2e8f0] pt-6">
            <div>
              <p className="melinda-eyebrow">Tim Medis · Unit {unitNum}</p>
              <h2 className="melinda-h2 mt-1">{directSpecialists.length > 0 ? `Tim Layanan ${coe.shortName}` : "Dokter RSIA Melinda"}</h2>
            </div>
            <Link
              href={`/cari-dokter?coe=${coe.slug}`}
              className="inline-flex items-center gap-1.5 text-[12.5px] font-[520] text-[#067577] hover:text-[var(--text-accent)]"
            >
              <span>Semua Jadwal Dokter</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.65} />
            </Link>
          </div>
          <div className="mt-7 grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {specialists.map((doc) => (
              <DoctorCard key={doc.slug} doctor={doc} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
