import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SmoothAccordion } from "@/components/easyui";
import { HOSPITAL_INFO, buildWhatsAppUrl } from "@/data/hospitals";
import type { ClinicalUnitGuideData } from "@/data/unit-guides";

export function ClinicalUnitGuide({
  guide,
  compact = false,
  hideOutpatientRegistration = false,
  waLabel = "Tanya WA Admission",
}: {
  guide: ClinicalUnitGuideData;
  compact?: boolean;
  hideOutpatientRegistration?: boolean;
  waLabel?: string;
}) {
  const waHref = buildWhatsAppUrl(
    `Halo Admission RSIA Melinda DHAI Kediri, saya ingin berkonsultasi mengenai layanan ${guide.title}.`,
  );

  return (
    <div className={compact ? "space-y-12" : "space-y-16"}>
      {/* 1. Ringkasan Klinis & Pendekatan Layanan */}
      <section aria-label={guide.title}>
        <div aria-hidden="true" className="melinda-editorial-rule mb-6" />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="melinda-eyebrow">{guide.eyebrow}</p>
            <h2 className="melinda-h2 mt-2">{guide.title}</h2>
            <p className="melinda-caption mt-4">
              Disusun mengikuti pedoman klinis nasional dan internasional terkini sesuai lingkup layanan RSIA Melinda DHAI Kediri.
            </p>
            {guide.reviewedBy ? (
              <div className="mt-4 border-t border-[#e2e8f0] pt-3">
                <p className="melinda-meta text-[#067577]">
                  Ditinjau klinis: <span className="font-[520] text-[#0f172a]">{guide.reviewedBy}</span>
                </p>
                {guide.lastReviewedIso ? (
                  <p className="melinda-meta mt-0.5 tabular-nums">
                    Pembaruan pedoman: <time dateTime={guide.lastReviewedIso}>{guide.lastReviewedIso}</time>
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
          <div className="max-w-[65ch] space-y-4 lg:col-span-8">
            {guide.answerFirstSummary ? (
              <div className="border-l-2 border-[#067577] bg-[#f7fafb] px-5 py-4">
                <p className="melinda-eyebrow text-[#067577]">Ringkasan Singkat</p>
                <p className="melinda-body mt-1.5 text-[15px] leading-[1.72] text-[#0f172a]">
                  {guide.answerFirstSummary}
                </p>
              </div>
            ) : null}
            {guide.overviewParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 42)} className="melinda-body text-[15px] leading-[1.78]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Empat Pilar / Tahapan Klinis */}
      <section aria-label={guide.clinicalPillarsTitle}>
        <div aria-hidden="true" className="melinda-editorial-rule mb-6" />
        <div className="max-w-2xl">
          <p className="melinda-eyebrow">{guide.clinicalPillarsEyebrow}</p>
          <h2 className="melinda-h2 mt-1.5">{guide.clinicalPillarsTitle}</h2>
        </div>

        <div className="mt-7 grid grid-cols-1 border-t border-l border-[#e2e8f0] md:grid-cols-2">
          {guide.clinicalPillars.map((pillar) => (
            <article
              key={pillar.code}
              className="border-r border-b border-[#e2e8f0] bg-white p-6 sm:p-8"
            >
              <div className="flex items-baseline justify-between gap-4 border-b border-[#e2e8f0] pb-3.5">
                <p className="melinda-eyebrow">{pillar.phase}</p>
                <span className="text-[12px] font-[520] tabular-nums tracking-[0.1em] text-[var(--text-accent)]">
                  {pillar.code}
                </span>
              </div>
              <h3 className="melinda-h3 mt-4">{pillar.title}</h3>
              <p className="melinda-body mt-2.5 max-w-[60ch]">{pillar.summary}</p>
              <ul className="mt-4 divide-y divide-[#edf5f6] border-t border-[#edf5f6] text-[13.5px] leading-[1.68] text-[#525c73]">
                {pillar.points.map((point) => (
                  <li key={point.slice(0, 36)} className="flex items-start gap-2.5 py-2.5 last:pb-0">
                    <span
                      aria-hidden="true"
                      className="mt-[9px] h-[3px] w-2 shrink-0 rounded-full bg-[#078d8f]/75"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Tabel Acuan Klinis Praktis */}
      <section aria-label={guide.referenceTable.title}>
        <div aria-hidden="true" className="melinda-editorial-rule mb-6" />
        <div className="max-w-3xl">
          <p className="melinda-eyebrow">{guide.referenceTable.eyebrow}</p>
          <h2 className="melinda-h2 mt-1.5">{guide.referenceTable.title}</h2>
          <p className="melinda-caption mt-2">{guide.referenceTable.caption}</p>
        </div>

        <div className="mt-6 overflow-x-auto border border-[#e2e8f0]">
          <table className="w-full min-w-[620px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#e2e8f0] bg-[#f7fafb]">
                {guide.referenceTable.headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="px-4 py-3 text-[12px] font-[520] tracking-[0.04em] text-[#067577] uppercase sm:px-5"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0] bg-white text-[13.5px] leading-[1.65] text-[#525c73]">
              {guide.referenceTable.rows.map((row) => (
                <tr key={row[0]} className="align-top transition-colors hover:bg-[#fafdfd]">
                  {row.map((cell, cellIdx) => (
                    <td
                      key={`${row[0]}-${guide.referenceTable.headers[cellIdx] ?? cell}`}
                      className={`px-4 py-3.5 sm:px-5 ${
                        cellIdx === 0 ? "font-[500] text-[#0f172a]" : "tabular-nums"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Panduan Kunjungan, Tanda Bahaya & Persiapan */}
      <section aria-label={guide.whenToConsultTitle}>
        <div aria-hidden="true" className="melinda-editorial-rule mb-6" />
        <h2 className="sr-only">{guide.whenToConsultTitle}</h2>
        <div className="grid grid-cols-1 border-t border-l border-[#e2e8f0] lg:grid-cols-3">
          <div className="border-r border-b border-[#e2e8f0] bg-white p-6 sm:p-7">
            <p className="melinda-eyebrow">{guide.routineEyebrow ?? "Kontrol Terjadwal"}</p>
            <h3 className="melinda-h3 mt-2">{guide.routineHeading ?? "Kapan Perlu Berkonsultasi"}</h3>
            <ul className="mt-4 divide-y divide-[#edf5f6] text-[13.5px] leading-[1.68] text-[#525c73]">
              {guide.routineIndications.map((item) => (
                <li key={item.slice(0, 36)} className="py-2.5 first:pt-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-r border-b border-[#e2e8f0] bg-[#fffaf7] p-6 sm:p-7">
            <p className="melinda-eyebrow text-[var(--text-accent)]">
              {guide.urgentEyebrow ?? "Kewaspadaan Medis"}
            </p>
            <h3 className="melinda-h3 mt-2">
              {guide.urgentHeading ?? "Tanda Bahaya (Segera ke IGD 24 Jam)"}
            </h3>
            <ul className="mt-4 divide-y divide-[#f7e5da] text-[13.5px] leading-[1.68] text-[#4b5563]">
              {guide.urgentRedFlags.map((item) => (
                <li key={item.slice(0, 36)} className="py-2.5 first:pt-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-[#f3dfd2] pt-3 text-[12.5px] font-[500] text-[var(--text-accent)]">
              Hotline IGD 24 Jam:{" "}
              <a href={HOSPITAL_INFO.admissionTelHref} className="patient-inline-action text-[var(--text-accent)]">
                {HOSPITAL_INFO.admissionPhone}
              </a>
            </p>
          </div>

          <div className="border-r border-b border-[#e2e8f0] bg-[#f7fafb] p-6 sm:p-7">
            <p className="melinda-eyebrow">{guide.preparationEyebrow ?? "Sebelum Kunjungan"}</p>
            <h3 className="melinda-h3 mt-2">{guide.preparationTitle}</h3>
            <ol className="mt-4 divide-y divide-[#e4eff0] text-[13.5px] leading-[1.68] text-[#525c73]">
              {guide.preparationSteps.map((step, idx) => (
                <li key={step.slice(0, 36)} className="flex items-baseline gap-3 py-2.5 first:pt-0 last:pb-0">
                  <span className="shrink-0 text-[12px] font-[500] tabular-nums text-[#067577]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 5. Pertanyaan yang Sering Diajukan (FAQ) */}
      <section aria-label="Pertanyaan yang sering diajukan">
        <div aria-hidden="true" className="melinda-editorial-rule mb-6" />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="melinda-eyebrow">Tanya Jawab Klinis</p>
            <h2 className="melinda-h2 mt-2">Pertanyaan yang Sering Diajukan</h2>
            <p className="melinda-body mt-3">
              Jika masih ada hal yang ingin dipastikan mengenai jadwal dokter, persiapan kunjungan, atau penjaminan, tim Admission kami siap membantu.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#067577] px-4 text-[13px] font-[500] text-white transition-colors hover:bg-[#055f61]"
              >
                <span>{waLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.65} />
              </a>
              {!hideOutpatientRegistration ? (
                <Link
                  href="/daftar-online"
                  className="inline-flex h-10 items-center rounded-lg border border-[#cde2e4] bg-white px-4 text-[13px] font-[500] text-[#067577] transition-colors hover:border-[#078d8f]"
                >
                  Daftar Online
                </Link>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-8">
            <SmoothAccordion items={guide.faqs} defaultOpenId={guide.faqs[0]?.id} />
          </div>
        </div>
      </section>

      {/* 6. Rujukan Klinis & Catatan Edukatif */}
      <section aria-label="Rujukan klinis dan catatan edukatif">
        <div className="border border-[#e2e8f0] bg-[#f7fafb] p-6 sm:p-7">
          <p className="melinda-eyebrow">
            {guide.referencesEyebrow ?? "Referensi Pedoman Klinis"}
          </p>
          <ul className="mt-3 divide-y divide-[#e4eff0] text-[13px] leading-[1.65] text-[#525c73]">
            {guide.references.map((ref) => (
              <li
                key={`${ref.organization}-${ref.title}`}
                className="flex flex-col justify-between gap-1 py-2.5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span>
                  <strong className="font-[520] text-[#0f172a]">{ref.organization}.</strong>{" "}
                  {ref.title}
                </span>
                <span className="shrink-0 text-[12px] font-[480] tabular-nums text-[#067577]">
                  {ref.year}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-[#e2e8f0] pt-3.5 text-[12.5px] leading-[1.65] text-[#526275]">
            {guide.educationalNotice}
          </p>
        </div>
      </section>
    </div>
  );
}
