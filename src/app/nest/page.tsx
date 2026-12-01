import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumb, InteractiveTimeline, MagneticButton } from "@/components/easyui";
import { NestTimelineMotion } from "@/components/easyui/NestTimelineMotion";
import { CENTERS_OF_EXCELLENCE } from "@/data/coe";
import { DOCTORS } from "@/data/doctors";
import { MCU_PACKAGES } from "@/data/mcu";
import { INPATIENT_ROOM_CLASSES } from "@/data/hospitals";
import { DoctorCard } from "@/components/hospital/DoctorCard";
import { McuPackageCard } from "@/components/hospital/McuPackageCard";

export const metadata = {
  title: "Persalinan Nyaman, SC ERACS & Ibu-Anak — RSIA Melinda DHAI Kediri",
};

const MATERNAL_STAGES = [
  {
    id: "stage-01",
    marker: "01",
    meta: "Kehamilan",
    title: "Kontrol Kehamilan, USG 4D & M-NIPT",
    description:
      "Pemantauan rutin pertumbuhan bayi dengan USG 4D serta tes darah skrining kromosom M-NIPT mulai usia hamil 10 minggu.",
  },
  {
    id: "stage-02",
    marker: "02",
    meta: "Persalinan",
    title: "Persalinan Normal & SC ERACS",
    description:
      "Kamar bersalin buka 24 jam dan operasi sesar ERACS bersama dokter kandungan serta dokter anestesi agar ibu pulih lebih cepat.",
  },
  {
    id: "stage-03",
    marker: "03",
    meta: "Pasca-Lahir",
    title: "NICU 24 Jam, Laktasi & Dapur Sehat Jawa",
    description:
      "Perawatan 20 box bayi dan 2 bed NICU, konseling menyusui, menu Dapur Sehat Jawa, serta foto bayi baru lahir.",
  },
  {
    id: "stage-04",
    marker: "04",
    meta: "Tumbuh Kembang",
    title: "Imunisasi IDAI & Poli Anak",
    description:
      "Pemantauan berat badan, tumbuh kembang, panduan MPASI, dan jadwal vaksinasi anak lengkap bersama dokter spesialis anak.",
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
            className="mt-5 grid grid-cols-2 border-t border-l border-[#dbe9eb] sm:grid-cols-4 lg:grid-cols-8"
          >
            {CENTERS_OF_EXCELLENCE.map((item, idx) => {
              const isCurrent = item.slug === "ibu-dan-anak";
              const href = item.slug === "ibu-dan-anak" ? "/nest" : `/pusat-unggulan/${item.slug}`;
              return (
                <Link
                  key={item.slug}
                  href={href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`relative border-r border-b border-[#dbe9eb] px-3 py-2.5 transition-colors ${
                    isCurrent
                      ? "bg-[#0b646b] text-white"
                      : "bg-white text-[#525c73] hover:bg-[#f6fbfb] hover:text-[#0b646b]"
                  }`}
                >
                  <span
                    className={`block text-[10px] font-[540] tabular-nums tracking-[0.12em] ${
                      isCurrent ? "text-[var(--text-accent-on-dark)]" : "text-[#0e7c86]"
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
          <div className="mt-6 grid grid-cols-1 border border-[#dbe9eb] lg:grid-cols-12">
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:border-r lg:border-[#dbe9eb] lg:p-10">
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#dbe9eb] pb-4">
                  <p className="melinda-eyebrow">Maternal &amp; Child Care · Terakreditasi LARS</p>
                  <span className="text-[28px] font-[380] leading-none tabular-nums tracking-[-0.04em] text-[var(--text-accent)] sm:text-[34px]">
                    01
                  </span>
                </div>

                <h1 className="melinda-h1 mt-5">
                  Persalinan Nyaman SC ERACS &amp; Pendampingan Ibu-Anak
                </h1>
                <p className="melinda-lead mt-4">
                  Pendampingan lengkap mulai dari kontrol USG 4D, persalinan normal 24 jam atau operasi sesar ERACS, perawatan bayi di ruang NICU, hingga konseling menyusui.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#dbe9eb] pt-5">
                <MagneticButton
                  href="/cari-dokter?spesialis=Kebidanan+%26+Kandungan+(OBGYN)"
                  className="inline-flex h-10.5 items-center gap-2 rounded-lg bg-[var(--text-accent)] px-5 text-[13px] font-[520] text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <span>Jadwal Dokter OBGYN &amp; Anak</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.65} />
                </MagneticButton>
                <Link
                  href="/mcu/paket/persalinan-nyaman-eracs-dan-normal"
                  className="inline-flex items-center gap-1.5 text-[13px] font-[500] text-[#0b646b] transition-colors hover:text-[var(--text-accent)]"
                >
                  <span>Detail Paket Persalinan</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.65} />
                </Link>
              </div>
            </div>

            <div className="border-t border-[#dbe9eb] bg-[#eef7f7] lg:col-span-6 lg:border-t-0">
              <img
                src="/media/facilities/eracs.webp"
                alt="Layanan Persalinan Nyaman SC ERACS RSIA Melinda DHAI Kediri"
                className="aspect-[16/10] w-full object-cover lg:h-[360px] lg:aspect-auto"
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
            <h2 className="melinda-h2 mt-1.5">Empat Langkah Bersama RSIA Melinda</h2>
          </div>

          <NestTimelineMotion>
            <InteractiveTimeline items={MATERNAL_STAGES} variant="swiss-grid" className="mt-7" />
          </NestTimelineMotion>
        </section>

        {/* 02 — Program Kehamilan & Persalinan */}
        <section aria-label="Program kehamilan dan persalinan unggulan">
          <div aria-hidden="true" className="melinda-editorial-rule mb-6" />
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="melinda-eyebrow">Program Pilihan</p>
              <h2 className="melinda-h2 mt-1">Program Kehamilan, Persalinan &amp; Ibu-Anak</h2>
            </div>
            <Link
              href="/mcu"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-[520] text-[#0b646b] transition-colors hover:text-[var(--text-accent)]"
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
              <h2 className="melinda-h2 mt-1">Pilihan Kamar Rawat Inap Keluarga</h2>
            </div>
            <Link
              href="/rumah-sakit"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-[520] text-[#0b646b] transition-colors hover:text-[var(--text-accent)]"
            >
              <span>Lihat 8 Kelas Kamar (VIP – KRIS)</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.65} />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 border-t border-l border-[#dbe9eb] md:grid-cols-3">
            {INPATIENT_ROOM_CLASSES.slice(0, 3).map((room, idx) => (
              <article
                key={room.id}
                className="group border-r border-b border-[#dbe9eb] bg-white"
              >
                <div className="flex items-center justify-between border-b border-[#dbe9eb] px-4 py-2.5 text-[11px]">
                  <span className="font-[540] tabular-nums tracking-[0.12em] text-[var(--text-accent)]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-[500] text-[#0e7c86] uppercase">{room.sizeSqm}</span>
                </div>
                <div className="overflow-hidden border-b border-[#dbe9eb] bg-[#eef7f7]">
                  <img
                    src={room.photo}
                    alt={room.name}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="melinda-h3">{room.name}</h3>
                  <p className="melinda-caption mt-1">{room.tagline}</p>
                  <ul className="mt-3 divide-y divide-[#edf5f6] border-t border-[#dbe9eb] pt-2 text-[12.5px] text-[#525c73]">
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
              <p className="melinda-eyebrow">Tim Dokter</p>
              <h2 className="melinda-h2 mt-1">
                Dokter Kandungan, Anak, Anestesi ERACS &amp; Konselor Laktasi
              </h2>
            </div>
            <Link
              href="/cari-dokter"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-[520] text-[#0b646b] transition-colors hover:text-[var(--text-accent)]"
            >
              <span>Lihat 11 Dokter &amp; Jadwal</span>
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
