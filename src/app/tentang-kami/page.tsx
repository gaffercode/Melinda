import Link from "next/link";
import { AboutChoreography } from "@/components/about/AboutChoreography";
import styles from "@/components/about/AboutPage.module.css";
import { OrgChart } from "@/components/about/OrgChart";
import { Breadcrumb } from "@/components/easyui";
import {
  buildWhatsAppUrl,
  GOVERNANCE_CHART,
  HOSPITAL_INFO,
  MELINDA_STORY,
  NICU_BED_COUNT,
  SERVICE_PHILOSOPHY,
  SERVICE_PROMISE,
  type StoryBlock,
} from "@/data/hospitals";
import { getMelindaNewsBySlug } from "@/data/news";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildAboutPageSchema, buildBreadcrumbSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/tentang-kami",
  title: "Tentang RSIA Melinda DHAI Kediri | Sejarah & Manajemen",
  description:
    "Kenali sejarah RSIA Melinda DHAI Kediri sejak 2001, sambutan Direktur Utama, visi dan misi, serta struktur manajemen dan Komite Medik.",
  canonical: "/tentang-kami",
  image: "/media/brand/director-ferdi-desk.webp",
});

// The current director's own terms, read from the leaders list (Gaffer, 2026-12-01).
const directorTerms = MELINDA_STORY.leaders
  .filter((leader) => leader.name === HOSPITAL_INFO.director.name)
  .map((leader) => leader.period)
  .join(" dan ");

const governanceNews = getMelindaNewsBySlug("rsia-melinda-dan-sentra-ai-membangun-melindaos");

const directorStart = HOSPITAL_INFO.director.tenure.split("–")[0];

const GOVERNANCE_RECORDS = [
  // Gaffer, 2026-12-01: a yayasan from 2001, a PT from 1 June 2007; 2026-12-02: "Yayasan Melinda".
  {
    period: HOSPITAL_INFO.foundedDateDisplay,
    title: "Berdiri di Bawah Yayasan",
    text: "RSIA Melinda Kediri mulai melayani di bawah naungan Yayasan Melinda.",
  },
  {
    period: "1 Juni 2007",
    title: "Menjadi Perseroan Terbatas",
    text: `Pengelolaan rumah sakit beralih ke ${HOSPITAL_INFO.legalEntity}.`,
  },
  {
    period: directorStart,
    title: "Masa Jabatan Direktur Utama Saat Ini",
    text: `${HOSPITAL_INFO.director.name} menjabat sebagai Direktur Utama sejak ${directorStart}.`,
  },
  ...(governanceNews
    ? [{
        period: governanceNews.publishedDate,
        title: "Pengembangan MelindaOS untuk Tata Kelola Rumah Sakit",
        text: governanceNews.excerpt,
        source: { href: `/berita/${governanceNews.slug}`, label: "Baca berita MelindaOS" },
      }]
    : []),
];

const PHILOSOPHY_WORDS = SERVICE_PHILOSOPHY.statement.split(" ").map((word, position) => ({ word, id: `${position}:${word}` }));

// "The Story of Melinda" runs down beside the letter until 2005–2010; from 2011–2015 to the motto it scrolls
// sideways on wide screens (Gaffer, 2026-12-01), then the page goes down again.
const STORY_SPLIT = 2;
const STORY_VERTICAL = [MELINDA_STORY.prolog, ...MELINDA_STORY.chapters.slice(0, STORY_SPLIT)];
const STORY_SIDEWAYS = [...MELINDA_STORY.chapters.slice(STORY_SPLIT), MELINDA_STORY.epilog];

const METRICS = [
  { value: 25, suffix: "+", label: `Tahun melayani sejak ${HOSPITAL_INFO.foundedDateDisplay}` },
  { value: HOSPITAL_INFO.bedSummary.totalBeds, suffix: "", label: `Tempat tidur, ${HOSPITAL_INFO.bedSummary.babyBoxes} box bayi & ${NICU_BED_COUNT} bed NICU` },
  { value: 24, suffix: "/7", label: "IGD ibu-anak & ambulance buka setiap hari" },
  { value: 11, suffix: "", label: "Dokter spesialis & dokter umum aktif" },
];

function StoryText({ block }: { block: StoryBlock }) {
  if (block.kind === "h") {
    return <h4 className="melinda-body pt-2 font-semibold text-[var(--text-title)]">{block.text}</h4>;
  }
  if (block.kind === "strong") {
    return <p className="melinda-body font-medium text-[var(--text-title)]">{block.text}</p>;
  }
  return <p className="melinda-body">{block.text}</p>;
}

/** A chapter's first block, with the rest behind "Baca selengkapnya". */
function ChapterBody({ blocks }: { blocks: readonly StoryBlock[] }) {
  const [opening, ...rest] = blocks;
  return (
    <>
      {opening ? <div className="mt-2"><StoryText block={opening} /></div> : null}
      {rest.length > 0 ? (
        <details className={`mt-2 ${styles.more}`}>
          <summary className="melinda-body cursor-pointer font-medium text-[var(--primary-ink)]">
            <span className={styles.moreOpen}>Baca selengkapnya</span>
            <span className={styles.moreClose}>Tutup</span>
          </summary>
          <div className="mt-3 max-w-[62ch] space-y-3">
            {rest.map((block) => <StoryText key={block.text} block={block} />)}
          </div>
        </details>
      ) : null}
    </>
  );
}

export default function TentangKamiPage() {
  return (
    <div>
      <JsonLd
        data={buildBreadcrumbSchema([
          { label: "Beranda", href: "/" },
          { label: "Tentang Kami" },
        ])}
      />
      <JsonLd data={buildAboutPageSchema()} />
      <section data-stage-chapter="about" data-stage-window className={styles.hero} aria-labelledby="tentang-judul">
        <div className={`siloam-container ${styles.heroInner}`}>
          <Breadcrumb items={[{ label: "Beranda", href: "/" }, { label: "Tentang Kami" }]} />
          <div className={`mt-5 ${styles.heroText}`}>
            <p className="melinda-eyebrow">Tentang {HOSPITAL_INFO.brandName}</p>
            <h1 id="tentang-judul" className="melinda-h1 mt-2">
              Melayani ibu, anak, dan keluarga sejak 2001.
            </h1>
            <p className="melinda-lead mt-3">
              {HOSPITAL_INFO.brandName} adalah rumah sakit khusus ibu dan anak di {HOSPITAL_INFO.city}.
              Kenali sejarah rumah sakit, arah pelayanan, serta tim yang mengelolanya.
            </p>
          </div>
          <div className={styles.heroFoot}>
            <a href="#sambutan" className={`melinda-caption font-medium text-[var(--primary-ink)] ${styles.scrollCue}`}>
              <span aria-hidden="true" className={styles.cueTrack} />
              Gulir ke cerita kami
            </a>
            <dl className="contents">
              <div className={styles.fact}>
                <dt className="melinda-caption">Berdiri</dt>
                <dd className="melinda-body mt-0.5 font-medium text-[var(--text-title)]">{HOSPITAL_INFO.foundedDateDisplay}</dd>
              </div>
              <div className={styles.fact}>
                <dt className="melinda-caption">Akreditasi</dt>
                <dd className="melinda-body mt-0.5 font-medium text-[var(--text-title)]">{HOSPITAL_INFO.accreditation}</dd>
              </div>
              <div className={styles.fact}>
                <dt className="melinda-caption">Alamat</dt>
                <dd className="melinda-body mt-0.5 font-medium text-[var(--text-title)]">{HOSPITAL_INFO.address}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
      {/* Reading content stays on a solid surface; only the hero is a window onto the stage. */}
      <div className="bg-white">

      <AboutChoreography>

        {/* Sambutan (left) and Sejarah (right) share one row (Gaffer, 2026-12-01); they stack below 1024 px. */}
        <div className={styles.chapter}>
          <div className={`siloam-container ${styles.pair}`}>
            {/* Verbatim Director Welcome Message (DO NOT ALTER COPY) */}
            <section id="sambutan" className={styles.pairCol} aria-labelledby="sambutan-judul">
              <p className="melinda-eyebrow">Dari pimpinan</p>
              <h2 id="sambutan-judul" className="melinda-h2 mt-1.5" data-kinetic>Sambutan Direktur Utama</h2>
              <div className={`mt-6 ${styles.signatory}`}>
                <div className={styles.portraitFrame}>
                  <img
                    src={HOSPITAL_INFO.director.photo}
                    alt={HOSPITAL_INFO.director.name}
                    width={720}
                    height={900}
                    decoding="async"
                    className="aspect-[4/5] w-full object-contain object-bottom"
                  />
                </div>
                <div>
                  <p className="melinda-h3">{HOSPITAL_INFO.director.name}</p>
                  <p className="melinda-caption mt-1">{HOSPITAL_INFO.director.welcomeSignatureTitle}</p>
                  <p className="melinda-meta mt-1">Masa jabatan {directorTerms}</p>
                  <p className="melinda-meta mt-1">
                    <a href={`mailto:${HOSPITAL_INFO.director.email}`} className="text-[var(--primary-ink)] underline underline-offset-2">
                      {HOSPITAL_INFO.director.email}
                    </a>
                  </p>
                  <p className="melinda-meta mt-1">
                    <a
                      href={HOSPITAL_INFO.director.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--primary-ink)] underline underline-offset-2"
                    >
                      ferdiiskandar.com
                    </a>
                  </p>
                </div>
              </div>
              <div className="mt-6 max-w-[62ch] space-y-3">
                {HOSPITAL_INFO.director.welcomeParagraphs.map((paragraph) => (
                  <p key={paragraph} className="melinda-body">{paragraph}</p>
                ))}
                <p className="melinda-body font-medium text-[var(--text-title)]">{HOSPITAL_INFO.director.welcomeClosing}</p>
              </div>
              <div className="mt-6 border-t border-[var(--swiss-line)] pt-6">
                <p className="melinda-body text-[var(--text-title)]">{HOSPITAL_INFO.director.welcomeSignoff}</p>
                <img
                  src={HOSPITAL_INFO.director.signature}
                  alt={`Tanda tangan ${HOSPITAL_INFO.director.name}`}
                  width={271}
                  height={150}
                  decoding="async"
                  className="mt-3 h-12 w-auto object-contain"
                />
                <p className="melinda-h3 mt-2">{HOSPITAL_INFO.director.name}</p>
                <p className="melinda-caption">{HOSPITAL_INFO.director.welcomeSignatureTitle}</p>
              </div>
            </section>

            {/* "The Story of Melinda" (Gaffer, 2026-12-01), verbatim from MELINDA_STORY. */}
            <section id="sejarah" className={styles.pairCol} aria-labelledby="sejarah-judul">
              <p className="melinda-eyebrow">{MELINDA_STORY.title}</p>
              <h2 id="sejarah-judul" className="melinda-h2 mt-1.5" data-kinetic>Awal Berdirinya RSIA Melinda DHAI</h2>
              <p className="melinda-lead mt-3">{MELINDA_STORY.subtitle}</p>
              <p className="melinda-caption mt-1">{MELINDA_STORY.scope}</p>

              <dl className={`mt-6 ${styles.leaders}`}>
                {MELINDA_STORY.leaders.map((leader) => (
                  <div key={leader.period}>
                    <dt className="melinda-caption tabular-nums">{leader.period}</dt>
                    <dd className="melinda-body font-medium text-[var(--text-title)]">{leader.name}</dd>
                  </div>
                ))}
              </dl>

              <div className={`mt-8 ${styles.timeline}`} data-timeline>
                <span aria-hidden="true" className={styles.track}>
                  <span className={styles.progress} data-timeline-progress />
                </span>
                <ol>
                  {STORY_VERTICAL.map((chapter) => (
                    <li key={chapter.period} className={styles.milestone} data-milestone>
                      <p className="melinda-eyebrow tabular-nums">{chapter.period}</p>
                      <h3 className="melinda-h3 mt-1">{chapter.title}</h3>
                      <ChapterBody blocks={chapter.blocks} />
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          </div>
        </div>

        {/* 2011–2015 → Epilog → motto: pinned and scrolled sideways from 1024 px (AboutChoreography); a plain
            vertical timeline below that and with reduced motion. */}
        <section className={styles.journey} aria-labelledby="perjalanan-judul" data-journey>
          <div className="siloam-container">
            <p className="melinda-eyebrow">{MELINDA_STORY.title}</p>
            <h2 id="perjalanan-judul" className="melinda-h2 mt-1.5" data-kinetic>Perkembangan RSIA Melinda sejak 2011</h2>
          </div>
          <div className="siloam-container mt-8" data-journey-frame>
            <div className={styles.journeyTrack} data-journey-track>
              <span aria-hidden="true" className={styles.journeyLine}>
                <span className={styles.journeyProgress} data-journey-progress />
              </span>
              <ol className={styles.panels}>
                {STORY_SIDEWAYS.map((chapter) => (
                  <li key={chapter.period} className={styles.milestone} data-panel>
                    <p className="melinda-eyebrow tabular-nums">{chapter.period}</p>
                    <h3 className="melinda-h3 mt-1">{chapter.title}</h3>
                    {"subtitle" in chapter ? <p className="melinda-caption mt-0.5" lang="en">{chapter.subtitle}</p> : null}
                    <ChapterBody blocks={chapter.blocks} />
                  </li>
                ))}
                <li className={`${styles.milestone} ${styles.mottoPanel}`} data-panel>
                  <p className="melinda-eyebrow">{MELINDA_STORY.title}</p>
                  <p className="melinda-h2 mt-2">{MELINDA_STORY.motto}</p>
                  <p className="melinda-lead mt-2 italic">{MELINDA_STORY.mottoId}</p>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section id="visi-misi" className={styles.chapter} aria-labelledby="visi-judul">
          <div className="siloam-container">
            <p className="melinda-eyebrow">Arah pelayanan</p>
            <h2 id="visi-judul" className="melinda-h2 mt-1.5" data-kinetic>Visi &amp; Misi</h2>
            <div className={`mt-6 ${styles.split}`}>
              <div>
                <h3 className="melinda-h3">Visi</h3>
                <p className="melinda-lead mt-2">{HOSPITAL_INFO.vision}</p>
              </div>
              <div>
                <h3 className="melinda-h3">Misi</h3>
                <p className="melinda-body mt-2">{HOSPITAL_INFO.missionIntro}</p>
                <ol className={`mt-4 ${styles.missions}`}>
                  {HOSPITAL_INFO.missions.map((mission, index) => (
                    <li key={mission}>
                      <span className="melinda-caption tabular-nums text-[var(--text-accent)]">{String(index + 1).padStart(2, "0")}</span>
                      <span className="melinda-body">{mission}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section id="filosofi" className={styles.chapter} aria-labelledby="filosofi-judul">
          <div className="siloam-container">
            <p className="melinda-eyebrow">Filosofi pelayanan</p>
            <h2 id="filosofi-judul" className="melinda-h2 mt-1.5 max-w-3xl" data-scrub-words>
              <span className="sr-only">{SERVICE_PHILOSOPHY.statement}</span>
              <span aria-hidden="true">
                {PHILOSOPHY_WORDS.map(({ word, id }) => (
                  <span key={id} data-word>{word} </span>
                ))}
              </span>
            </h2>
            <div className={`mt-6 ${styles.split}`}>
              <div className="max-w-[62ch] space-y-3">
                {SERVICE_PHILOSOPHY.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="melinda-body">{paragraph}</p>
                ))}
              </div>
              <div>
                <p className="melinda-body font-medium text-[var(--text-title)]">{SERVICE_PHILOSOPHY.valuesIntro}</p>
                <ul className={`mt-4 ${styles.values}`}>
                  {SERVICE_PHILOSOPHY.values.map((value) => (
                    <li key={value.name}>
                      <h3 className="melinda-h3" lang="en">{value.name}</h3>
                      <p className="melinda-caption mt-0.5">{value.meaning}</p>
                      <div className="mt-2 space-y-2">
                        {value.text.map((paragraph) => (
                          <p key={paragraph} className="melinda-body">{paragraph}</p>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="janji" className={styles.chapter} aria-labelledby="janji-judul">
          <div className={`siloam-container ${styles.split}`}>
            <div>
              <p className="melinda-eyebrow">Pedoman perilaku</p>
              <h2 id="janji-judul" className="melinda-h2 mt-1.5" data-kinetic>{SERVICE_PROMISE.title}</h2>
              <p className="melinda-lead mt-3">{SERVICE_PROMISE.intro}</p>
            </div>
            <ul className={styles.promises}>
              {SERVICE_PROMISE.items.map((item) => (
                <li key={item} className="melinda-body">{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.metrics} aria-label="RSIA Melinda dalam angka">
          <div className={`siloam-container ${styles.metricGrid}`}>
            {METRICS.map((metric) => (
              <div key={metric.label} className={styles.metric} data-count={metric.value}>
                <p className={`text-[28px] font-[380] leading-none tabular-nums tracking-[-0.04em] text-[var(--primary-ink)] sm:text-[34px] ${styles.metricValue}`}>
                  <span data-count-value style={{ minWidth: `${String(metric.value).length}ch` }}>
                    {metric.value}
                  </span>
                  {metric.suffix}
                </p>
                <p className="melinda-caption mt-2 max-w-[22ch]">{metric.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="manajemen" className={styles.chapter} aria-labelledby="manajemen-judul">
          <div className="siloam-container">
            <p className="melinda-eyebrow">Manajemen &amp; Komite Medik</p>
            <h2 id="manajemen-judul" className="melinda-h2 mt-1.5" data-kinetic>Dewan Komisaris, Direksi &amp; Komite Medik</h2>

            <div className="mt-6">
              <OrgChart root={GOVERNANCE_CHART} caption="Dewan Komisaris, Direksi & Komite Medik RSIA Melinda DHAI Kediri" />
            </div>

            <h3 className="melinda-h3 mt-10">Struktur organisasi</h3>
            <div className="mt-4">
              <OrgChart />
            </div>

            <h3 className="melinda-h3 mt-10">Perjalanan manajemen</h3>
            <ol className={`mt-4 ${styles.records}`}>
              {GOVERNANCE_RECORDS.map((record) => (
                <li key={record.title}>
                  <p className="melinda-caption tabular-nums">{record.period}</p>
                  <div>
                    <p className="melinda-h3">{record.title}</p>
                    <p className="melinda-body mt-1 max-w-[62ch]">{record.text}</p>
                    {"source" in record && record.source ? (
                      <Link
                        href={record.source.href}
                        className="melinda-body mt-2 inline-block font-medium text-[var(--primary-ink)] underline underline-offset-[3px]"
                      >
                        {record.source.label}
                      </Link>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
            <h3 className="melinda-h3 mt-10">Data resmi &amp; legalitas rumah sakit</h3>
            <dl className="mt-4 grid grid-cols-1 gap-4 border-t border-b border-[#e2e8f0] py-5 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <dt className="melinda-caption">Kode RS Kemenkes RI</dt>
                <dd className="melinda-body mt-1 font-medium tabular-nums text-[var(--text-title)]">
                  {HOSPITAL_INFO.kemenkesCode}
                </dd>
              </div>
              <div>
                <dt className="melinda-caption">ID Fasilitas SATUSEHAT</dt>
                <dd className="melinda-body mt-1 font-medium tabular-nums text-[var(--text-title)]">
                  {HOSPITAL_INFO.satusehatId}
                </dd>
              </div>
              <div>
                <dt className="melinda-caption">Status Akreditasi</dt>
                <dd className="melinda-body mt-1 font-medium text-[var(--text-title)]">
                  {HOSPITAL_INFO.accreditation} (LARS DHP)
                </dd>
              </div>
              <div>
                <dt className="melinda-caption">Badan Hukum</dt>
                <dd className="melinda-body mt-1 font-medium text-[var(--text-title)]">
                  {HOSPITAL_INFO.legalEntity} ({HOSPITAL_INFO.skMenkumham})
                </dd>
              </div>
              <div>
                <dt className="melinda-caption">Kapasitas Rawat Inap</dt>
                <dd className="melinda-body mt-1 font-medium tabular-nums text-[var(--text-title)]">
                  {HOSPITAL_INFO.bedSummary.totalBeds} tempat tidur ({NICU_BED_COUNT} bed NICU &amp; {HOSPITAL_INFO.bedSummary.babyBoxes} box bayi)
                </dd>
              </div>
              <div>
                <dt className="melinda-caption">Kontak Resmi &amp; Email</dt>
                <dd className="melinda-body mt-1 font-medium text-[var(--text-title)]">
                  {HOSPITAL_INFO.admissionPhone} · {HOSPITAL_INFO.email}
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </AboutChoreography>

      <section className={styles.closing} aria-labelledby="kunjungan-judul">
        <div className="siloam-container">
          <h2 id="kunjungan-judul" className="melinda-h2 text-white" data-kinetic>Jadwal dan kontak rumah sakit</h2>
          <p className="melinda-lead mt-3 max-w-[44ch] text-white/85">
            Lihat jadwal praktik sebelum datang ke {HOSPITAL_INFO.address}.
            Untuk konfirmasi, hubungi pendaftaran di {HOSPITAL_INFO.admissionPhone}.
          </p>
          <div className={`mt-6 ${styles.actions}`}>
            <Link href="/cari-dokter" className={`text-[13px] font-medium ${styles.action} ${styles.actionPrimary}`}>Lihat jadwal dokter</Link>
            <Link href="/hubungi-kami" className={`text-[13px] font-medium ${styles.action}`}>Hubungi kami</Link>
            <a href={buildWhatsAppUrl()} target="_blank" rel="noreferrer" className={`text-[13px] font-medium ${styles.action}`}>
              WhatsApp {HOSPITAL_INFO.whatsappDisplay}
            </a>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
