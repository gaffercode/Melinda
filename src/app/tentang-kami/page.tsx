import Link from "next/link";
import type { CSSProperties } from "react";
import { AboutChoreography } from "@/components/about/AboutChoreography";
import { AboutHeroCanvas } from "@/components/about/AboutHeroCanvas";
import styles from "@/components/about/AboutPage.module.css";
import { OrgChart } from "@/components/about/OrgChart";
import { Breadcrumb } from "@/components/easyui";
import {
  buildWhatsAppUrl,
  HISTORY_MILESTONES,
  HOSPITAL_INFO,
  LEADERSHIP_TEAM,
  type LeadershipMember,
} from "@/data/hospitals";
import { getMelindaNewsBySlug } from "@/data/news";

export const metadata = {
  title: "Tentang Kami, Sejarah & Manajemen — RSIA Melinda DHAI Kediri",
};

const governanceNews = getMelindaNewsBySlug("rsia-melinda-dan-sentra-ai-membangun-melindaos");

const directorStart = HOSPITAL_INFO.director.tenure.split("–")[0];

const GOVERNANCE_RECORDS = [
  {
    period: HOSPITAL_INFO.foundedDateDisplay,
    title: "Pendirian Badan Hukum",
    text: `RSIA Melinda Kediri berdiri di bawah ${HOSPITAL_INFO.legalEntity} (${HOSPITAL_INFO.skMenkumham}).`,
  },
  {
    period: directorStart,
    title: "Awal Masa Jabatan Direktur Utama",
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

const HERO_LINES = ["Melayani ibu,", "bayi baru lahir,", "dan keluarga", "sejak 2001."];

const PHILOSOPHY = LEADERSHIP_TEAM.find((member) => member.name === HOSPITAL_INFO.director.name);
const PHILOSOPHY_WORDS = (PHILOSOPHY?.quote ?? "").split(" ").map((word, position) => ({ word, id: `${position}:${word}` }));

const METRICS = [
  { value: 25, suffix: "+", label: `Tahun melayani sejak ${HOSPITAL_INFO.foundedDateDisplay}` },
  { value: HOSPITAL_INFO.bedSummary.totalBeds, suffix: "", label: "Tempat tidur, 20 box bayi & 2 bed NICU" },
  { value: 24, suffix: "/7", label: "IGD ibu-anak & ambulance buka setiap hari" },
  { value: 11, suffix: "", label: "Dokter spesialis & dokter umum aktif" },
];

const GROUP_ORDER: readonly LeadershipMember["group"][] = ["Komisaris", "Direksi", "Manajemen", "Komite Medik"];

export default function TentangKamiPage() {
  return (
    <div className="bg-white">
      <section className={styles.hero} aria-labelledby="tentang-judul">
        <AboutHeroCanvas />
        <div className={`siloam-container ${styles.heroInner}`}>
          <Breadcrumb items={[{ label: "Beranda", href: "/" }, { label: "Tentang Kami" }]} />
          <h1 id="tentang-judul" className={styles.heroTitle}>
            <span className="sr-only">Tentang {HOSPITAL_INFO.brandName}: </span>
            {HERO_LINES.map((line, index) => (
              <span key={line} className={styles.line} style={{ "--line": index } as CSSProperties}>
                <span>{line} </span>
              </span>
            ))}
          </h1>
          <p className={styles.heroLead}>
            {HOSPITAL_INFO.brandName} adalah rumah sakit khusus ibu dan anak di {HOSPITAL_INFO.city},
            dikelola {HOSPITAL_INFO.legalEntity}.
          </p>
          <div className={styles.heroFoot}>
            <a href="#filosofi" className={styles.scrollCue}>
              <span aria-hidden="true" className={styles.cueTrack} />
              Gulir ke cerita kami
            </a>
            <dl className="contents">
              <div className={styles.fact}>
                <dt>Berdiri</dt>
                <dd>{HOSPITAL_INFO.foundedDateDisplay}</dd>
              </div>
              <div className={styles.fact}>
                <dt>Akreditasi</dt>
                <dd>{HOSPITAL_INFO.accreditation}</dd>
              </div>
              <div className={styles.fact}>
                <dt>Alamat</dt>
                <dd>{HOSPITAL_INFO.address}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <AboutChoreography>
        {PHILOSOPHY?.quote ? (
          <section id="filosofi" className={styles.chapter} aria-label="Filosofi pelayanan">
            <div className={`siloam-container ${styles.grid}`}>
              <p className={styles.label}>Filosofi pelayanan</p>
              <figure className={styles.body}>
                <blockquote className={styles.statement} data-scrub-words>
                  <p>
                    <span className="sr-only">{PHILOSOPHY.quote}</span>
                    <span aria-hidden="true">
                      {PHILOSOPHY_WORDS.map(({ word, id }) => (
                        <span key={id} data-word>{word} </span>
                      ))}
                    </span>
                  </p>
                </blockquote>
                <figcaption className={styles.attribution}>
                  <strong>{PHILOSOPHY.name}</strong>
                  {PHILOSOPHY.title}
                </figcaption>
              </figure>
            </div>
          </section>
        ) : null}

        {/* Verbatim Director Welcome Message (DO NOT ALTER COPY) */}
        <section id="sambutan" className={styles.chapter} aria-labelledby="sambutan-judul">
          <div className={`siloam-container ${styles.grid}`}>
            <div className={styles.portrait}>
              <p className={styles.label}>Dari pimpinan</p>
              <div className={`${styles.portraitFrame} mt-6`}>
                <img
                  src={HOSPITAL_INFO.director.photo}
                  alt={HOSPITAL_INFO.director.name}
                  width={640}
                  height={800}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            </div>
            <div className={styles.letter}>
              <h2 id="sambutan-judul" className={styles.title}>Sambutan Direktur Utama</h2>
              <div className={styles.letterBody}>
                {HOSPITAL_INFO.director.welcomeParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 max-w-[62ch] border-t border-[var(--swiss-line)] pt-6">
                <p className="melinda-body text-[var(--text-title)]">{HOSPITAL_INFO.director.welcomeSignoff}</p>
                <img
                  src={HOSPITAL_INFO.director.signature}
                  alt={`Tanda tangan ${HOSPITAL_INFO.director.name}`}
                  width={240}
                  height={96}
                  className="mt-3 h-12 w-auto object-contain"
                />
                <p className="melinda-h3 mt-2">{HOSPITAL_INFO.director.name}</p>
                <p className="melinda-caption">{HOSPITAL_INFO.director.role}</p>
                <p className="melinda-caption">{HOSPITAL_INFO.skMenkumham}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="sejarah" className={styles.chapter} aria-labelledby="sejarah-judul">
          <div className={`siloam-container ${styles.grid}`}>
            <p className={styles.label}>Kronologi institusi</p>
            <div className={styles.body}>
              <h2 id="sejarah-judul" className={styles.title}>Sejarah RSIA Melinda DHAI (2001 – Sekarang)</h2>
              <div className={styles.timeline} data-timeline>
                <span aria-hidden="true" className={styles.track}>
                  <span className={styles.progress} data-timeline-progress />
                </span>
                <ol>
                {HISTORY_MILESTONES.map((milestone) => (
                  <li key={milestone.period} className={styles.milestone} data-milestone>
                    <p className={styles.period}>{milestone.period}</p>
                    <div>
                      <h3 className={styles.milestoneTitle}>{milestone.title}</h3>
                      <ul className={styles.milestoneList}>
                        {milestone.items.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                  </li>
                ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section id="visi-misi" className={styles.chapter} aria-labelledby="visi-judul">
          <div className={`siloam-container ${styles.grid}`}>
            <div className={`${styles.label} ${styles.sticky}`}>
              <p>Arah pelayanan</p>
              <h2 id="visi-judul" className={`${styles.title} mt-3`}>Visi &amp; Misi</h2>
            </div>
            <div className={styles.body}>
              <p className={styles.label}>Visi</p>
              <p className={`${styles.vision} mt-3`}>{HOSPITAL_INFO.vision}</p>
              <p className={`${styles.label} mt-12`}>Misi</p>
              <ol className={`${styles.missions} mt-4`}>
                {HOSPITAL_INFO.missions.map((mission, index) => (
                  <li key={mission}>
                    <span className={styles.missionIndex}>{String(index + 1).padStart(2, "0")}</span>
                    <span>{mission}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className={styles.metrics} aria-label="RSIA Melinda dalam angka">
          <div className={`siloam-container ${styles.metricGrid}`}>
            {METRICS.map((metric) => (
              <div key={metric.label} className={styles.metric} data-count={metric.value}>
                <p className={styles.metricValue}>
                  <span data-count-value style={{ minWidth: `${String(metric.value).length}ch` }}>
                    {metric.value}
                  </span>
                  {metric.suffix}
                </p>
                <p className={styles.metricLabel}>{metric.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="manajemen" className={styles.chapter} aria-labelledby="manajemen-judul">
          <div className={`siloam-container ${styles.grid}`}>
            <p className={styles.label}>Manajemen &amp; Komite Medik</p>
            <div className={styles.body}>
              <h2 id="manajemen-judul" className={styles.title}>Dewan Komisaris, Direksi &amp; Komite Medik</h2>
              <div className="mt-10">
                {GROUP_ORDER.map((group) => (
                  <div key={group} className={styles.group}>
                    <h3 className={styles.groupName}>{group}</h3>
                    <ul className={styles.groupMembers}>
                      {LEADERSHIP_TEAM.filter((member) => member.group === group).map((member) => (
                        <li key={member.name}>
                          <p className={styles.memberName}>{member.name}</p>
                          <p className={styles.memberRole}>{member.title}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="siloam-container mt-16">
            <h3 className={styles.subTitle}>Struktur organisasi</h3>
            <div className="mt-6">
              <OrgChart />
            </div>
          </div>

          <div className={`siloam-container ${styles.grid} mt-16`}>
            <h3 className={`${styles.label} ${styles.subTitle}`}>Perjalanan manajemen</h3>
            <ol className={`${styles.body} ${styles.records}`}>
              {GOVERNANCE_RECORDS.map((record) => (
                <li key={record.title}>
                  <p className={styles.recordPeriod}>{record.period}</p>
                  <div>
                    <p className={styles.memberName}>{record.title}</p>
                    <p className="melinda-body mt-1 max-w-[62ch]">{record.text}</p>
                    {"source" in record && record.source ? (
                      <Link href={record.source.href} className={styles.recordLink}>{record.source.label}</Link>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </AboutChoreography>

      <section className={styles.closing} aria-labelledby="kunjungan-judul">
        <div className="siloam-container">
          <h2 id="kunjungan-judul" className={styles.closingTitle}>Rencanakan kunjungan Anda.</h2>
          <p className={styles.closingText}>
            {HOSPITAL_INFO.address}. Pendaftaran: {HOSPITAL_INFO.admissionPhone}.
          </p>
          <div className={styles.actions}>
            <Link href="/jadwal-dokter" className={`${styles.action} ${styles.actionPrimary}`}>Lihat jadwal dokter</Link>
            <Link href="/hubungi-kami" className={styles.action}>Hubungi kami</Link>
            <a href={buildWhatsAppUrl()} target="_blank" rel="noreferrer" className={styles.action}>
              WhatsApp {HOSPITAL_INFO.whatsappDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
