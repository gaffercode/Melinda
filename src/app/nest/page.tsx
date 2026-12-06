import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumb, InteractiveTimeline, MagneticButton } from "@/components/easyui";
import { NestTimelineMotion } from "@/components/easyui/NestTimelineMotion";
import { CENTERS_OF_EXCELLENCE } from "@/data/coe";
import { DOCTORS } from "@/data/doctors";
import { MCU_PACKAGES } from "@/data/mcu";
import { HOSPITAL_INFO, INPATIENT_ROOM_CLASSES, NICU_BED_COUNT } from "@/data/hospitals";
import { DoctorCard } from "@/components/hospital/DoctorCard";
import { McuPackageCard } from "@/components/hospital/McuPackageCard";
import { ClinicalUnitGuide } from "@/components/hospital/ClinicalUnitGuide";
import { JsonLd } from "@/components/seo/JsonLd";
import { UNIT_CLINICAL_GUIDES } from "@/data/unit-guides";
import { buildBreadcrumbSchema, buildMedicalWebPageSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/nest",
  title: "NEST: Panduan Persalinan & Perawatan Bayi | RSIA Melinda",
  description:
    "Rencanakan kehamilan, persalinan normal 24 jam atau sesar metode ERACS, rawat inap, perawatan bayi NICU, dan konsultasi menyusui di RSIA Melinda Kediri.",
  image: "/media/facilities/eracs.webp",
});

const MATERNAL_STAGES = [
  {
    id: "stage-01",
    marker: "01",
    meta: "Antenatal",
    title: "Kontrol Kehamilan, USG 4D & M-NIPT",
    description:
      "Pemantauan pertumbuhan janin berkala sesuai kebijakan ANC 6 kali, skrining anatomi USG 2D/3D/4D, serta opsi tes darah skrining kromosom M-NIPT mulai usia kehamilan 10 minggu.",
  },
  {
    id: "stage-02",
    marker: "02",
    meta: "Persalinan",
    title: "Persalinan Normal 24 Jam & SC ERACS",
    description:
      "Kamar Bersalin (VK) dan Kamar Operasi siaga 24 jam dengan protokol SC ERACS (puasa prabedah modern, analgesia multimodal, dan mobilisasi dini 6 hingga 12 jam) bersama tim Sp.OG dan Sp.An-KIC.",
  },
  {
    id: "stage-03",
    marker: "03",
    meta: "Nifas & Neonatal",
    title: "IMD, NICU 24 Jam, Laktasi & Dapur Sehat Jawa",
    description:
      `Inisiasi Menyusu Dini, rawat gabung ibu-bayi, dukungan ${HOSPITAL_INFO.bedSummary.babyBoxes} box bayi serta ${NICU_BED_COUNT} bed NICU 24 jam, pendampingan konselor laktasi privat, dan menu pemulihan Dapur Sehat Jawa.`,
  },
  {
    id: "stage-04",
    marker: "04",
    meta: "Tumbuh Kembang",
    title: "Imunisasi IDAI & Kontrol Poli Anak",
    description:
      "Evaluasi bayi baru lahir, pemantauan kurva pertumbuhan berat dan tinggi badan, konsultasi MPASI, serta vaksinasi lengkap mengikuti jadwal rekomendasi IDAI.",
  },
] as const;

export default function NestMaternityPage() {
  const maternalDoctors = DOCTORS.filter(
    (d) =>
      d.poli === "OBGYN" ||
      d.poli === "Anak" ||
      d.poli === "Anestesi" ||
      d.poli === "Laktasi",
  );
  const maternalPackages = MCU_PACKAGES.filter(
    (p) => p.category === "Persalinan & Ibu-Anak" || p.category === "Skrining Genetik & USG",
  ).slice(0, 4);

  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <JsonLd
        data={buildBreadcrumbSchema([
          { label: "Beranda", href: "/" },
          { label: "Pusat Layanan Unggulan", href: "/pusat-unggulan" },
          { label: "01 · Persalinan & ERACS" },
        ])}
      />
      <JsonLd
        data={buildMedicalWebPageSchema({
          path: "/nest",
          name: "NEST: Panduan Persalinan & Perawatan Bayi RSIA Melinda DHAI Kediri",
          description:
            "Panduan kehamilan, persalinan normal 24 jam, SC ERACS, rawat inap keluarga, NICU 24 jam, dan konseling laktasi di RSIA Melinda DHAI Kediri.",
          reviewedByName: UNIT_CLINICAL_GUIDES["persalinan-eracs"].reviewedBy,
          reviewedByRole: "Tim Spesialis OBGYN & Anestesi RSIA Melinda DHAI Kediri",
          lastReviewed: UNIT_CLINICAL_GUIDES["persalinan-eracs"].lastReviewedIso,
          citations: UNIT_CLINICAL_GUIDES["persalinan-eracs"].references.map((r) => `${r.organization}: ${r.title} (${r.year})`),
          image: "/media/facilities/eracs.webp",
        })}
      />
      {/* SWISS STYLE ARCHITECTURAL HEADER FOR UNIT 01 (ZERO HEARTBEAT WAVES) */}
      <header className="bg-white pt-6 pb-8 sm:pt-8 sm:pb-10">
        <div className="siloam-container">
          <Breadcrumb
            items={[
              { label: "Beranda", href: "/" },
              { label: "Pusat Layanan Unggulan", href: "/pusat-unggulan" },
              { label: "01 · Persalinan & ERACS" },
            ]}
          />

          {/* Horizontal Swiss Unit Switcher (01–08) */}
          <nav
            aria-label="Navigasi unit Pusat Unggulan"
            className="mt-5 grid grid-cols-2 border-t border-l border-[#e2e8f0] sm:grid-cols-4 lg:grid-cols-8"
          >
            {CENTERS_OF_EXCELLENCE.map((item, idx) => {
              const isCurrent = item.slug === "ibu-dan-anak";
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

          {/* Swiss Style Asymmetric 12-Column Split Masthead */}
          <div className="mt-6 grid grid-cols-1 border border-[#e2e8f0] lg:grid-cols-12">
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:border-r lg:border-[#e2e8f0] lg:p-10">
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#e2e8f0] pb-4">
                  <p className="melinda-eyebrow">Maternal &amp; Child Care · Terakreditasi LARS</p>
                  <span className="text-[28px] font-[380] leading-none tabular-nums tracking-[-0.04em] text-[var(--text-accent)] sm:text-[34px]">
                    01
                  </span>
                </div>

                <h1 className="melinda-h1 mt-5">
                  Panduan Persalinan &amp; Perawatan Bayi
                </h1>
                <p className="melinda-lead mt-4">
                  Pendampingan klinis menyeluruh mulai dari kontrol kehamilan dan USG 4D, persalinan normal 24 jam maupun operasi sesar metode ERACS berbasis bukti, perawatan bayi di ruang NICU 24 jam, hingga konseling menyusui di ruang rawat inap keluarga.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#e2e8f0] pt-5">
                <MagneticButton
                  href="/cari-dokter?spesialis=Kebidanan+%26+Kandungan+(OBGYN)"
                  className="inline-flex h-10.5 items-center gap-2 rounded-lg bg-[var(--text-accent)] px-5 text-[13px] font-[520] text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <span>Jadwal Dokter Kandungan</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.65} />
                </MagneticButton>
                <Link
                  href="/mcu/paket/persalinan-nyaman-eracs-dan-normal"
                  className="inline-flex items-center gap-1.5 text-[13px] font-[500] text-[#067577] transition-colors hover:text-[var(--text-accent)]"
                >
                  <span>Detail Paket Persalinan</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.65} />
                </Link>
              </div>
            </div>

            <div className="border-t border-[#e2e8f0] bg-[#eef7f7] lg:col-span-6 lg:border-t-0">
              <img
                src="/media/facilities/eracs.webp"
                alt="Layanan Persalinan Nyaman SC ERACS RSIA Melinda DHAI Kediri"
                width={766}
                height={736}
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-center lg:h-full lg:min-h-[360px] lg:aspect-auto"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="siloam-container space-y-16 pt-4 sm:space-y-20">
        {/* 01 — Swiss InteractiveTimeline (EasyUI) */}
        <section aria-label="Empat tahapan pendampingan ibu dan bayi">
          <div className="max-w-xl">
            <p className="melinda-eyebrow">Tahapan Pendampingan</p>
            <h2 className="melinda-h2 mt-1.5">Dari Kontrol Kehamilan hingga Poli Anak</h2>
          </div>

          <NestTimelineMotion>
            <InteractiveTimeline items={MATERNAL_STAGES} variant="swiss-grid" className="mt-7" />
          </NestTimelineMotion>
        </section>

        {/* 01B — Panduan Klinis Komprehensif Persalinan & SC ERACS */}
        <ClinicalUnitGuide guide={UNIT_CLINICAL_GUIDES["persalinan-eracs"]} />

        {/* 02 — Program Kehamilan & Persalinan */}
        <section aria-label="Program kehamilan dan persalinan unggulan">
          <div aria-hidden="true" className="melinda-editorial-rule mb-6" />
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="melinda-eyebrow">Program Pilihan</p>
              <h2 className="melinda-h2 mt-1">Pemeriksaan Kehamilan &amp; Paket Persalinan</h2>
            </div>
            <Link
              href="/mcu"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-[520] text-[#067577] transition-colors hover:text-[var(--text-accent)]"
            >
              <span>Semua Layanan &amp; Paket</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.65} />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {maternalPackages.map((pkg) => (
              <McuPackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        </section>

        {/* 03 — Pilihan Kamar Rawat Inap (Swiss Orthogonal Frame) */}
        <section aria-label="Pilihan kamar rawat inap ibu dan keluarga">
          <div aria-hidden="true" className="melinda-editorial-rule mb-6" />
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="melinda-eyebrow">Ruang Pemulihan</p>
              <h2 className="melinda-h2 mt-1">Pilihan Kamar Setelah Persalinan</h2>
            </div>
            <Link
              href="/rumah-sakit"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-[520] text-[#067577] transition-colors hover:text-[var(--text-accent)]"
            >
              <span>Lihat Fasilitas dan Kelas Kamar</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.65} />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 border-t border-l border-[#e2e8f0] md:grid-cols-3">
            {INPATIENT_ROOM_CLASSES.slice(0, 3).map((room, idx) => (
              <article
                key={room.id}
                className="group border-r border-b border-[#e2e8f0] bg-white"
              >
                <div className="flex items-center justify-between border-b border-[#e2e8f0] px-4 py-2.5 text-[11px]">
                  <span className="font-[540] tabular-nums tracking-[0.12em] text-[var(--text-accent)]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-[500] text-[#067577] uppercase">{room.sizeSqm}</span>
                </div>
                <div className="overflow-hidden border-b border-[#e2e8f0] bg-[#eef7f7]">
                  <img
                    src={room.photo}
                    alt={room.name}
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="melinda-h3">{room.name}</h3>
                  <p className="melinda-caption mt-1">{room.tagline}</p>
                  <ul className="mt-3 divide-y divide-[#edf5f6] border-t border-[#e2e8f0] pt-2 text-[12.5px] text-[#525c73]">
                    {room.highlights.slice(0, 3).map((h) => (
                      <li key={h} className="py-1.5">
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 04 — Tim Dokter Ibu & Anak */}
        <section aria-label="Tim dokter ibu dan anak">
          <div aria-hidden="true" className="melinda-editorial-rule mb-6" />
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="melinda-eyebrow">Tim Pendamping</p>
              <h2 className="melinda-h2 mt-1">
                Dokter Kandungan, Anak, Anestesi ERACS &amp; Konselor Laktasi
              </h2>
            </div>
            <Link
              href="/cari-dokter"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-[520] text-[#067577] transition-colors hover:text-[var(--text-accent)]"
            >
              <span>Lihat Semua Jadwal Dokter</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.65} />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {maternalDoctors.map((doc) => (
              <DoctorCard key={doc.slug} doctor={doc} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
