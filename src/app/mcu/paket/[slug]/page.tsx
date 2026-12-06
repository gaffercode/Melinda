import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { MCU_PACKAGES, getMcuBySlug } from "@/data/mcu";
import { buildWhatsAppUrl } from "@/data/hospitals";
import { McuBookTrigger } from "@/components/hospital/McuBookTrigger";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";
import { ClinicalUnitGuide } from "@/components/hospital/ClinicalUnitGuide";
import { JsonLd } from "@/components/seo/JsonLd";
import { getClinicalGuideByMcuSlug } from "@/data/unit-guides";
import { buildMedicalWebPageSchema } from "@/lib/schema";
import { buildPageMetadata, buildSeoTitle } from "@/lib/seo";

export function generateStaticParams() {
  return MCU_PACKAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const pkg = getMcuBySlug((await params).slug);
  if (!pkg) return {};
  return buildPageMetadata({
    path: `/mcu/paket/${pkg.slug}`,
    canonical: `/mcu/paket/${pkg.slug}`,
    title: buildSeoTitle(pkg.title),
    description: pkg.summary,
    image: pkg.image,
  });
}

export default async function McuDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "program-nutrisi-rasayana") permanentRedirect("/mcu/paket/dapur-sehat-jawa");
  const pkg = getMcuBySlug(slug);
  if (!pkg) notFound();
  const clinicalGuide = getClinicalGuideByMcuSlug(pkg.slug);

  const isProgramOutreach =
    pkg.slug === "melinda-voyage-outreach" || pkg.slug === "pelatihan-usg-klinis";
  const showFastingMeta = !pkg.isInformational && !isProgramOutreach;
  const durationLabel = /^\d/.test(pkg.durationEstimate)
    ? `Estimasi ${pkg.durationEstimate}`
    : pkg.durationEstimate;
  const waButtonLabel = pkg.isInformational
    ? "Tanya Program via WhatsApp"
    : pkg.slug === "melinda-voyage-outreach"
      ? "Ajukan Kunjungan via WhatsApp"
      : pkg.slug === "pelatihan-usg-klinis"
        ? "Info Jadwal & Daftar via WhatsApp"
        : "Tanya Tarif via WhatsApp";

  const waUrl = buildWhatsAppUrl(
    `Halo Admission RSIA Melinda DHAI Kediri, saya ingin menanyakan ${pkg.isInformational || isProgramOutreach ? "informasi program" : "detail dan reservasi layanan"} "${pkg.title}".`,
  );

  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <JsonLd
        data={buildMedicalWebPageSchema({
          path: `/mcu/paket/${pkg.slug}`,
          name: `${pkg.title} — RSIA Melinda DHAI Kediri`,
          description: pkg.summary,
          image: pkg.image,
          reviewedByName: clinicalGuide?.reviewedBy,
          lastReviewed: clinicalGuide?.lastReviewedIso,
          citations: clinicalGuide?.references.map((r) => `${r.organization}: ${r.title} (${r.year})`),
        })}
      />
      <EditorialPageHeader
        crumbs={[
          { label: "Beranda", href: "/" },
          { label: "Program & Layanan", href: "/mcu" },
          { label: pkg.title },
        ]}
        eyebrow={pkg.category}
        title={pkg.title}
        description={pkg.summary}
      />

      <div className="siloam-container mt-4 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-10 lg:col-span-8">
          <div className="overflow-hidden rounded-xl bg-[#eef7f7]">
            <img
              src={pkg.image}
              alt={pkg.title}
              width={1200}
              height={675}
              decoding="async"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 border-y border-[#e5f1f2] py-4 text-[13px] font-[450] text-[#526075]">
            <span>{pkg.hospitalAvailability}</span>
            {!pkg.isInformational ? (
              <>
                <span aria-hidden="true" className="text-[#c5dbe0]">·</span>
                <span>{durationLabel}</span>
                {showFastingMeta ? (
                  <>
                    <span aria-hidden="true" className="text-[#c5dbe0]">·</span>
                    <span>{pkg.fastingRequired ? "Cek ketentuan puasa lab" : "Tidak perlu puasa"}</span>
                  </>
                ) : null}
              </>
            ) : null}
          </div>

          <section>
            {!pkg.isInformational ? <p className="melinda-eyebrow">Rincian Paket</p> : null}
            <h2 className="melinda-h2 mt-1">
              {pkg.isInformational ? "Misi" : `Cakupan Layanan (${pkg.testsCount} Poin)`}
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              {pkg.includedItems.map((item) => (
                <li
                  key={item}
                  className="melinda-body flex items-start gap-2.5 border-t border-[#edf4f5] pt-3"
                >
                  <span className="mt-[9px] h-[3px] w-2 shrink-0 rounded-full bg-[#078d8f]/70" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {pkg.preparationNotes.length > 0 ? (
            <section className="border-t border-[#e5f1f2] pt-8">
              <p className="melinda-eyebrow">Sebelum Kunjungan</p>
              <h2 className="melinda-h2 mt-1">Persiapan Sebelum Datang</h2>
              <ul className="melinda-body mt-4 space-y-2.5">
                {pkg.preparationNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <span className="mt-[9px] h-[3px] w-2 shrink-0 rounded-full bg-[#f97316]/70" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <aside className="lg:col-span-4">
          <div className="sticky top-40 border-t border-[#078d8f] bg-[#f9fdfd] p-6">
            <p className="melinda-eyebrow">{pkg.isInformational ? "Informasi Program" : "Informasi & Reservasi"}</p>
            {pkg.originalPriceDisplay ? (
              <p className="mt-2 text-[12px] text-[#95a4b5] line-through">
                {pkg.originalPriceDisplay}
              </p>
            ) : null}
            <p className="melinda-h3 mt-1.5">{pkg.priceDisplay}</p>
            <p className="melinda-caption mt-2">
              {pkg.isInformational
                ? `Hubungi pendaftaran RSIA Melinda untuk informasi ${pkg.title}.`
                : "Konfirmasikan jadwal, tarif yang berlaku, dan penjaminan dengan petugas pendaftaran sebelum berkunjung."}
            </p>

            <div className="mt-6 space-y-2.5">
              {!pkg.isInformational ? (
                <McuBookTrigger
                  mcuSlug={pkg.slug}
                  className="siloam-btn-gold inline-flex h-11 w-full items-center justify-center gap-2 px-5 text-[13px]"
                />
              ) : null}
              <a
                href={waUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-10.5 w-full items-center justify-center gap-2 rounded-lg border border-[#cde2e4] bg-white px-4 text-[12.5px] font-[500] text-[#067577] transition-colors hover:border-[#078d8f]"
              >
                <span>{waButtonLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" strokeWidth={1.6} />
              </a>
            </div>

            <Link
              href="/mcu"
              className="mt-5 inline-block text-[12px] font-[460] text-[#64748b] hover:text-[#067577]"
            >
              ← Kembali ke daftar layanan
            </Link>
          </div>
        </aside>
      </div>

      {clinicalGuide ? (
        <div className="siloam-container mt-14">
          <ClinicalUnitGuide
            guide={clinicalGuide}
            compact
            hideOutpatientRegistration={isProgramOutreach}
            waLabel={isProgramOutreach ? waButtonLabel : undefined}
          />
        </div>
      ) : null}
    </div>
  );
}
