import { ArchiveTimeline, type ArchiveEntry } from "@/components/about/ArchiveTimeline";
import { OrgChart } from "@/components/about/OrgChart";
import { SectionHookRail } from "@/components/about/SectionHookRail";
import { AnimatedNumber } from "@/components/easyui";
import {
  HISTORY_MILESTONES,
  HOSPITAL_INFO,
  LEADERSHIP_TEAM,
} from "@/data/hospitals";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";
import { getMelindaNewsBySlug } from "@/data/news";

export const metadata = {
  title: "Tentang Kami, Sejarah & Manajemen — RSIA Melinda DHAI Kediri",
};

const governanceNews = getMelindaNewsBySlug("rsia-melinda-dan-sentra-ai-membangun-melindaos");

const directorStart = HOSPITAL_INFO.director.tenure.split("–")[0];

const MANAGEMENT_MILESTONES: ArchiveEntry[] = [
  {
    period: HOSPITAL_INFO.foundedDateDisplay,
    title: "Pendirian Badan Hukum",
    items: [`RSIA Melinda Kediri berdiri di bawah ${HOSPITAL_INFO.legalEntity} (${HOSPITAL_INFO.skMenkumham}).`],
  },
  {
    period: directorStart,
    title: "Awal Masa Jabatan Direktur Utama",
    items: [`${HOSPITAL_INFO.director.name} menjabat sebagai Direktur Utama sejak ${directorStart}.`],
  },
  ...(governanceNews ? [{
    period: governanceNews.publishedDate,
    title: "Pengembangan MelindaOS untuk Tata Kelola Rumah Sakit",
    items: [governanceNews.excerpt],
    source: { href: `/berita/${governanceNews.slug}`, label: "Baca berita MelindaOS" },
  }] : []),
];

export default function TentangKamiPage() {
  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <EditorialPageHeader
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Tentang Kami" }]}
        eyebrow={`${HOSPITAL_INFO.legalEntity} · ${HOSPITAL_INFO.accreditation}`}
        title={`Tentang ${HOSPITAL_INFO.brandName}`}
        description={`Melayani ibu, bayi baru lahir, dan keluarga sejak ${HOSPITAL_INFO.foundedDateDisplay} di ${HOSPITAL_INFO.address}.`}
      />

      <div className="siloam-container mt-4 space-y-16 sm:space-y-20">
        {/* 4 Animated KPIs (EasyUI AnimatedNumber) */}
        <section className="grid grid-cols-2 border-t border-l border-[#e2e8f0] lg:grid-cols-4">
          <div className="border-r border-b border-[#e2e8f0] p-5 sm:p-6">
            <p className="text-[32px] font-[420] leading-none tracking-[-0.03em] text-[#067577] sm:text-[38px]">
              <AnimatedNumber value={25} suffix="+" />
            </p>
            <p className="melinda-caption mt-2">Tahun melayani sejak 6 Juni 2001</p>
          </div>
          <div className="border-r border-b border-[#e2e8f0] p-5 sm:p-6">
            <p className="text-[32px] font-[420] leading-none tracking-[-0.03em] text-[#067577] sm:text-[38px]">
              <AnimatedNumber value={42} />
            </p>
            <p className="melinda-caption mt-2">Tempat tidur, 20 box bayi &amp; 2 bed NICU</p>
          </div>
          <div className="border-r border-b border-[#e2e8f0] p-5 sm:p-6">
            <p className="text-[32px] font-[420] leading-none tracking-[-0.03em] text-[#067577] sm:text-[38px]">
              <AnimatedNumber value={24} suffix="/7" />
            </p>
            <p className="melinda-caption mt-2">IGD ibu-anak &amp; ambulance buka setiap hari</p>
          </div>
          <div className="border-r border-b border-[#e2e8f0] p-5 sm:p-6">
            <p className="text-[32px] font-[420] leading-none tracking-[-0.03em] text-[#067577] sm:text-[38px]">
              <AnimatedNumber value={11} />
            </p>
            <p className="melinda-caption mt-2">Dokter spesialis &amp; dokter umum aktif</p>
          </div>
        </section>

        {/* Hook-sidebar rail from the welcome down to the org chart (SectionHookRail) */}
        <SectionHookRail className="space-y-16 sm:space-y-20">
          {/* Verbatim Director Welcome Message (DO NOT ALTER COPY) */}
          <section id="sambutan" className="grid grid-cols-1 gap-8 border-t border-[#e5f1f2] pt-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-xl bg-[#eef7f7]">
                <img
                  src={HOSPITAL_INFO.director.photo}
                  alt={HOSPITAL_INFO.director.name}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
              <div className="mt-5">
                <p className="melinda-h3">{HOSPITAL_INFO.director.name}</p>
                <p className="melinda-caption mt-0.5 text-[#067577]">
                  {HOSPITAL_INFO.director.role}
                </p>
                <img
                  src={HOSPITAL_INFO.director.signature}
                  alt={`Tanda tangan ${HOSPITAL_INFO.director.name}`}
                  className="mt-4 h-12 object-contain opacity-85"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="melinda-eyebrow" data-hook-anchor>
                Sambutan Direktur Utama · {HOSPITAL_INFO.skMenkumham}
              </p>

              <div className="melinda-lead mt-5 space-y-4">
                {HOSPITAL_INFO.director.welcomeParagraphs.map((paragraph, idx) => (
                  <p
                    key={paragraph}
                    className={idx === 0 ? "melinda-h3 text-[#0f172a]" : undefined}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-7 border-t border-[#edf4f5] pt-5">
                <p className="melinda-body font-[480] text-[#0f172a]">
                  {HOSPITAL_INFO.director.welcomeSignoff}
                </p>
                <p className="melinda-h3 mt-1 text-[#067577]">
                  {HOSPITAL_INFO.director.name}
                </p>
                <p className="melinda-caption">{HOSPITAL_INFO.director.role}</p>
              </div>
            </div>
          </section>

          {/* Vision & Mission */}
          <section>
            <div aria-hidden="true" className="melinda-editorial-rule mb-6" />
            <p className="melinda-eyebrow" data-hook-anchor>Arah Pelayanan</p>
            <h2 className="melinda-h2 mt-1.5">Visi &amp; Misi Pelayanan Ibu dan Anak</h2>
            <p className="melinda-lead mt-4 max-w-3xl text-[#0f172a]">{HOSPITAL_INFO.vision}</p>

            <div className="mt-7 grid grid-cols-1 gap-x-10 gap-y-5 md:grid-cols-2">
              {HOSPITAL_INFO.missions.map((mis, idx) => (
                <div
                  key={mis}
                  className="melinda-body flex items-start gap-3 border-t border-[#edf4f5] pt-4"
                >
                  <span className="mt-0.5 text-[11px] font-[540] tabular-nums text-[var(--text-accent)]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{mis}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Hospital archive */}
          <section id="sejarah" className="scroll-mt-24 lg:scroll-mt-44">
            <div aria-hidden="true" className="melinda-editorial-rule mb-6" />
            <p className="melinda-eyebrow" data-hook-anchor>Kronologi Institusi</p>
            <h2 className="melinda-h2 mt-1.5">Sejarah RSIA Melinda DHAI (2001 – Sekarang)</h2>

            <div className="mt-7">
              <ArchiveTimeline id="arsip-sejarah" title="Perjalanan Waktu RSIA Melinda" entries={HISTORY_MILESTONES} />
            </div>
          </section>

          {/* Leadership & Medical Committee */}
          <section id="manajemen" className="scroll-mt-24 lg:scroll-mt-44">
            <div aria-hidden="true" className="melinda-editorial-rule mb-6" />
            <p className="melinda-eyebrow" data-hook-anchor>Manajemen &amp; Komite Medik</p>
            <h2 className="melinda-h2 mt-1.5">Dewan Komisaris, Direksi &amp; Komite Medik</h2>

            <div className="mt-7">
              <ArchiveTimeline id="arsip-manajemen" title="Perjalanan Waktu Manajemen" entries={MANAGEMENT_MILESTONES} />
            </div>

            <div className="mt-10">
              <OrgChart />
            </div>

            <div className="mt-7 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {LEADERSHIP_TEAM.map((member) => (
                <div key={member.name} className="border-t border-[#ddeceb] pt-4">
                  <span className="melinda-eyebrow">{member.group}</span>
                  <h3 className="melinda-h3 mt-1.5">{member.name}</h3>
                  <p className="melinda-caption mt-0.5">{member.title}</p>
                </div>
              ))}
            </div>
          </section>
        </SectionHookRail>
      </div>
    </div>
  );
}
