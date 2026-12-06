import { HEALTH_ARTICLES, HOSPITAL_FAQS } from "@/data/articles";
import { CENTERS_OF_EXCELLENCE } from "@/data/coe";
import type { DoctorRecord } from "@/data/doctors";
import { HOSPITAL_BRANCHES, HOSPITAL_INFO, INPATIENT_ROOM_CLASSES, NICU_BED_COUNT } from "@/data/hospitals";
import { MCU_PACKAGES } from "@/data/mcu";
import { MELINDA_NEWS, type MelindaNewsItem } from "@/data/news";
import {
  type ClinicalUnitGuideData,
  getClinicalGuideByCoeSlug,
  getClinicalGuideByMcuSlug,
  UNIT_CLINICAL_GUIDES,
} from "@/data/unit-guides";
export { prefersMarkdown } from "@/lib/accept-markdown";

export type MarkdownDoctorSummary = Pick<
  DoctorRecord,
  | "slug"
  | "name"
  | "specialty"
  | "subSpecialty"
  | "poli"
  | "biography"
  | "clinicalFocus"
  | "education"
  | "languages"
  | "consultationFeeDisplay"
  | "verificationBadge"
  | "schedules"
>;

export interface MarkdownRenderResult {
  status: 200 | 404;
  body: string;
}

function renderClinicalGuideMarkdown(guide: ClinicalUnitGuideData): string[] {
  const lines: string[] = [];

  if (guide.answerFirstSummary) {
    lines.push("## Ringkasan Klinis Singkat", "", guide.answerFirstSummary, "");
  }

  if (guide.reviewedBy) {
    const dateSuffix = guide.lastReviewedIso ? ` · Diperbarui ${guide.lastReviewedIso}` : "";
    lines.push(`*Ditinjau klinis oleh ${guide.reviewedBy}${dateSuffix}*`, "");
  }

  if (guide.clinicalPillars.length > 0) {
    lines.push(
      `## ${guide.clinicalPillarsTitle}`,
      "",
      ...guide.clinicalPillars.map((p) => `- **${p.code} ${p.title}**: ${p.summary}`),
      "",
    );
  }

  if (guide.referenceTable.rows.length > 0) {
    lines.push(
      `## ${guide.referenceTable.title}`,
      "",
      ...(guide.referenceTable.caption ? [`*${guide.referenceTable.caption}*`, ""] : []),
      `| ${guide.referenceTable.headers.join(" | ")} |`,
      `| ${guide.referenceTable.headers.map(() => "---").join(" | ")} |`,
      ...guide.referenceTable.rows.map((row) => `| ${row.join(" | ")} |`),
      "",
    );
  }

  if (guide.urgentRedFlags.length > 0) {
    lines.push(
      `## ${guide.urgentHeading ?? "Tanda Bahaya (Segera ke IGD 24 Jam)"}`,
      "",
      ...guide.urgentRedFlags.map((flag) => `- ${flag}`),
      "",
    );
  }

  if (guide.faqs.length > 0) {
    lines.push(
      "## Pertanyaan Umum (FAQ)",
      "",
      ...guide.faqs.flatMap((faq) => [`### ${faq.question}`, "", faq.answer, ""]),
    );
  }

  if (guide.references.length > 0) {
    lines.push(
      `## ${guide.referencesEyebrow ?? "Referensi Pedoman Klinis"}`,
      "",
      ...guide.references.map((ref) => `- **${ref.organization}** (${ref.year}): ${ref.title}`),
      "",
    );
  }

  if (guide.educationalNotice) {
    lines.push(`> ${guide.educationalNotice}`, "");
  }

  return lines;
}

export function renderLlmsTxt(
  doctors: readonly MarkdownDoctorSummary[] = [],
  news: readonly MelindaNewsItem[] = MELINDA_NEWS,
): string {
  const base = HOSPITAL_INFO.websiteUrl;
  const doctorLines = doctors.map(
    (d) => `- [${d.name}](${base}/dokter/${d.slug}): ${d.specialty} (${d.subSpecialty})`,
  );
  // Exclude ibu-dan-anak here because its canonical URL (/nest) is already listed in When to Use This Site.
  const coeLines = CENTERS_OF_EXCELLENCE.filter((c) => c.slug !== "ibu-dan-anak").map(
    (c) => `- [${c.name}](${base}/pusat-unggulan/${c.slug}): ${c.summary}`,
  );
  const mcuLines = MCU_PACKAGES.map(
    (p) => `- [${p.title}](${base}/mcu/paket/${p.slug}): ${p.summary}`,
  );
  const branchLines = HOSPITAL_BRANCHES.map(
    (b) => `- [${b.name}](${base}/rumah-sakit/${b.slug}): ${b.summary}`,
  );
  const newsLines = news.map(
    (n) => `- [${n.title}](${base}/berita/${n.slug}): (${n.publishedDate}) ${n.excerpt}`,
  );
  const articleLines = HEALTH_ARTICLES.map(
    (a) => `- [${a.title}](${base}/jurnal-kesehatan/${a.slug}): ${a.excerpt}`,
  );

  return [
    `# ${HOSPITAL_INFO.brandName}`,
    "",
    `> Rumah Sakit Ibu dan Anak (RSIA) Tipe C terakreditasi LARS di Kota Kediri, Jawa Timur (berdiri ${HOSPITAL_INFO.foundedDateDisplay}, Kode RS Kemenkes ${HOSPITAL_INFO.kemenkesCode}, ID SATUSEHAT ${HOSPITAL_INFO.satusehatId}). Melayani kehamilan, persalinan normal 24 jam, operasi caesar metode SC ERACS, USG 4D, NICU 24 jam, poli anak, konseling laktasi, penyakit dalam, skrining genetik M-NIPT, BPJS Kesehatan, dan IGD 24 jam.`,
    "",
    `Entity disambiguation: ${HOSPITAL_INFO.brandName} (${base}) is an independent Mother and Child Hospital in Kota Kediri, East Java, Indonesia operated by ${HOSPITAL_INFO.legalEntity}. It is not affiliated with Melinda Hospital Bandung or any hospital group outside Kediri.`,
    "",
    `Clinical boundary: All medical guides and journal articles on this domain are educational and non-diagnostic. Patients must confirm schedules and clinical decisions directly with hospital admission (${HOSPITAL_INFO.whatsappDisplay}) or licensed physicians. For obstetric or pediatric emergencies, call IGD 24 Jam at ${HOSPITAL_INFO.admissionPhone} immediately.`,
    "",
    `Official identity: ${HOSPITAL_INFO.legalEntity} (${HOSPITAL_INFO.skMenkumham}) · Director: ${HOSPITAL_INFO.director.name} (${HOSPITAL_INFO.director.website}) · Address: ${HOSPITAL_INFO.address} · Email: ${HOSPITAL_INFO.email}.`,
    "",
    "## When to Use This Site",
    "",
    `- [Jadwal Dokter](${base}/cari-dokter): Verified specialist schedules (OBGYN, Pediatrics, Internal Medicine, Anesthesiology, Lactation) in Kediri.`,
    `- [NEST Persalinan & Perawatan Bayi](${base}/nest): 24-hour maternity, SC ERACS, NICU, and inpatient room options (${HOSPITAL_INFO.bedSummary.totalBeds} beds, ${NICU_BED_COUNT} NICU beds, ${HOSPITAL_INFO.bedSummary.babyBoxes} baby boxes).`,
    `- [BPJS Kesehatan & Asuransi](${base}/bpjs): FKTP referral flow, emergency IGD without referral, and ${HOSPITAL_INFO.privateInsurerCount} private and corporate insurers (excluding BPJS) plus AdMedika.`,
    `- [Rujukan Cepat](${base}/rujukan-cepat): Fast referral for midwives, clinics, and puskesmas partners (no login required, direct sheet: ${HOSPITAL_INFO.referralSheetUrl}).`,
    `- [Hubungi Kami & IGD 24 Jam](${base}/hubungi-kami): Emergency hotline ${HOSPITAL_INFO.admissionPhone}, WhatsApp ${HOSPITAL_INFO.whatsappDisplay}, and official email ${HOSPITAL_INFO.email}.`,
    "",
    "## Core Pages",
    "",
    `- [Beranda](${base}/): Ringkasan layanan ibu, anak, keluarga, kalkulator skrining, dan berita resmi.`,
    `- [Tentang Kami](${base}/tentang-kami): Sejarah sejak 2001, sambutan Direktur Utama, visi-misi, dan tata kelola.`,
    `- [Pendaftaran Online](${base}/daftar-online): Formulir pendaftaran poliklinik dan konfirmasi antrean WhatsApp admission.`,
    `- [Pusat Layanan Unggulan](${base}/pusat-unggulan): 8 unit klinis utama RSIA Melinda DHAI Kediri.`,
    `- [Fasilitas & Kamar Rawat Inap](${base}/rumah-sakit): Kelas VIP, Kelas 1, Kelas 2, Kelas 3 KRIS BPJS, dan NICU.`,
    `- [Medical Check-Up & Program](${base}/mcu): Katalog paket MCU, vaksinasi IDAI, M-NIPT, antar obat Hay Melinda, dan Dapur Sehat Jawa.`,
    `- [Berita & Edukasi](${base}/berita): Kabar resmi rumah sakit dan artikel edukasi kesehatan.`,
    `- [FAQ Pasien](${base}/faqs): Pertanyaan umum seputar jadwal, pendaftaran, BPJS, dan layanan.`,
    `- [Kebijakan Privasi](${base}/kebijakan-privasi): Perlindungan data pribadi pasien & pengunjung sesuai UU PDP.`,
    `- [Indeks Lengkap AI (llms-full.txt)](${base}/llms-full.txt): Ringkasan lengkap profil institusi, jadwal tim medis, dan panduan klinis dalam satu dokumen Markdown.`,
    `- [Peta Situs XML](${base}/sitemap.xml): Indeks URL kanonik resmi situs.`,
    "",
    "## Pusat Layanan Unggulan",
    "",
    ...coeLines,
    "",
    "## Unit & Fasilitas Rumah Sakit",
    "",
    ...branchLines,
    "",
    ...(doctorLines.length > 0 ? ["## Dokter Spesialis & Tim Medis", "", ...doctorLines, ""] : []),
    "## Program & Paket Kesehatan",
    "",
    ...mcuLines,
    "",
    ...(newsLines.length > 0 ? ["## Berita Melinda", "", ...newsLines, ""] : []),
    "## Jurnal Kesehatan",
    "",
    ...articleLines,
    "",
  ].join("\n");
}

export function renderLlmsFullTxt(
  doctors: readonly MarkdownDoctorSummary[] = [],
  news: readonly MelindaNewsItem[] = MELINDA_NEWS,
): string {
  const base = HOSPITAL_INFO.websiteUrl;
  const sections: string[] = [
    renderLlmsTxt(doctors, news).trimEnd(),
    "",
    "---",
    "",
    "## Profil & Kapasitas Lengkap RSIA Melinda DHAI Kediri",
    "",
    `- **Nama Resmi**: ${HOSPITAL_INFO.brandName} (${HOSPITAL_INFO.legalEntity}, ${HOSPITAL_INFO.skMenkumham})`,
    `- **Berdiri**: ${HOSPITAL_INFO.foundedDateDisplay} · **Akreditasi**: ${HOSPITAL_INFO.accreditation}`,
    `- **Kode RS Kemenkes**: ${HOSPITAL_INFO.kemenkesCode} · **ID SATUSEHAT**: ${HOSPITAL_INFO.satusehatId}`,
    `- **Direktur Utama**: ${HOSPITAL_INFO.director.name} (${HOSPITAL_INFO.director.tenure}) — ${HOSPITAL_INFO.director.website}`,
    `- **Alamat**: ${HOSPITAL_INFO.address} (Koordinat: ${HOSPITAL_INFO.geo.latitude}, ${HOSPITAL_INFO.geo.longitude})`,
    `- **Wilayah Layanan**: Kota Kediri, Kabupaten Kediri, dan Kediri Raya, Jawa Timur`,
    `- **IGD & Ambulans 24 Jam**: ${HOSPITAL_INFO.admissionPhone} · **WhatsApp Pendaftaran**: ${HOSPITAL_INFO.whatsappDisplay} · **Email**: ${HOSPITAL_INFO.email}`,
    `- **Kapasitas**: ${HOSPITAL_INFO.bedSummary.totalBeds} tempat tidur rawat inap, ${HOSPITAL_INFO.bedSummary.babyBoxes} box bayi, ${NICU_BED_COUNT} bed NICU 24 jam`,
    `- **Penjaminan**: BPJS Kesehatan (FKRTL standar KRIS) + ${HOSPITAL_INFO.privateInsurerCount} asuransi swasta & korporasi + AdMedika`,
    "",
    "### Kelas Kamar Rawat Inap",
    "",
    ...INPATIENT_ROOM_CLASSES.map(
      (r) => `- **${r.name}** (${r.classLabel}, ${r.bedsLabel}): ${r.tagline}`,
    ),
    "",
    "### Jadwal Tim Medis",
    "",
    ...doctors.map((d) => {
      const sched =
        d.schedules.length > 0
          ? d.schedules.map((s) => `${s.day} ${s.hours} (${s.mode}; ${s.statusLabel})`).join("; ")
          : `Konfirmasi via WA ${HOSPITAL_INFO.whatsappDisplay}`;
      return `- **${d.name}** (${d.specialty} — ${base}/dokter/${d.slug}): ${sched}`;
    }),
    "",
    "### Ringkasan Panduan Klinis Utama",
    "",
    ...Object.values(UNIT_CLINICAL_GUIDES).flatMap((guide) => [
      `#### ${guide.title}`,
      guide.answerFirstSummary ?? guide.overviewParagraphs[0],
      ...(guide.reviewedBy
        ? [`*Ditinjau oleh: ${guide.reviewedBy}${guide.lastReviewedIso ? ` (${guide.lastReviewedIso})` : ""}*`]
        : []),
      "",
    ]),
    "### Ringkasan Artikel Jurnal Kesehatan",
    "",
    ...HEALTH_ARTICLES.flatMap((article) => [
      `#### [${article.title}](${base}/jurnal-kesehatan/${article.slug})`,
      article.answerFirstSummary,
      `*Ditulis & diverifikasi oleh ${article.reviewedBy} · Diperbarui ${article.lastReviewedIso}*`,
      "",
    ]),
    "### Pertanyaan Umum (FAQ)",
    "",
    ...HOSPITAL_FAQS.flatMap((faq) => [`**${faq.q}**`, faq.a, ""]),
  ];

  return sections.join("\n");
}

function renderHomeMarkdown(doctors: readonly MarkdownDoctorSummary[], news: readonly MelindaNewsItem[]): string {
  const base = HOSPITAL_INFO.websiteUrl;
  return [
    `# ${HOSPITAL_INFO.brandName}`,
    "",
    `${HOSPITAL_INFO.brandName} adalah Rumah Sakit Ibu dan Anak (RSIA) Tipe C terakreditasi LARS di Kota Kediri, Jawa Timur, yang melayani kesehatan ibu, anak, dan keluarga sejak ${HOSPITAL_INFO.foundedDateDisplay} di bawah ${HOSPITAL_INFO.legalEntity} (bukan bagian dari jaringan rumah sakit bernama serupa di Bandung atau kota lain). Kapasitas ${HOSPITAL_INFO.bedSummary.totalBeds} tempat tidur (termasuk ${NICU_BED_COUNT} bed NICU 24 jam dan ${HOSPITAL_INFO.bedSummary.babyBoxes} box bayi), IGD 24 jam (${HOSPITAL_INFO.admissionPhone}), serta menerima BPJS Kesehatan dan ${HOSPITAL_INFO.privateInsurerCount} asuransi swasta & korporasi.`,
    "",
    "## Kontak & Lokasi Resmi",
    "",
    `- **Alamat**: ${HOSPITAL_INFO.address}`,
    `- **IGD 24 Jam**: ${HOSPITAL_INFO.admissionPhone}`,
    `- **WhatsApp Pendaftaran**: ${HOSPITAL_INFO.whatsappDisplay}`,
    `- **Email Resmi**: ${HOSPITAL_INFO.email}`,
    `- **Kode RS Kemenkes**: ${HOSPITAL_INFO.kemenkesCode} · **SATUSEHAT ID**: ${HOSPITAL_INFO.satusehatId}`,
    "",
    "## Pusat Layanan Unggulan",
    "",
    ...CENTERS_OF_EXCELLENCE.map((c) => {
      const href = c.slug === "ibu-dan-anak" ? "/nest" : `/pusat-unggulan/${c.slug}`;
      return `- [${c.name}](${base}${href}): ${c.summary}`;
    }),
    "",
    ...(doctors.length > 0
      ? [
          "## Tim Dokter Spesialis",
          "",
          ...doctors.map((d) => `- [${d.name}](${base}/dokter/${d.slug}) — ${d.specialty}`),
          "",
        ]
      : []),
    "## Berita Terbaru",
    "",
    ...news.slice(0, 4).map((n) => `- [${n.title}](${base}/berita/${n.slug}) (${n.publishedDate}): ${n.excerpt}`),
    "",
    `> Untuk peta dokumen lengkap bagi AI agent, lihat [llms.txt](${base}/llms.txt), [llms-full.txt](${base}/llms-full.txt), dan [sitemap.xml](${base}/sitemap.xml).`,
    "",
  ].join("\n");
}

export function renderRouteMarkdown(
  rawPath: string,
  opts?: {
    doctors?: readonly MarkdownDoctorSummary[];
    news?: readonly MelindaNewsItem[];
  },
): MarkdownRenderResult {
  const clean = (rawPath || "/").split("?")[0].replace(/\/+$/, "") || "/";
  const base = HOSPITAL_INFO.websiteUrl;
  const doctors = opts?.doctors ?? [];
  const news = opts?.news ?? MELINDA_NEWS;

  if (clean === "/") {
    return { status: 200, body: renderHomeMarkdown(doctors, news) };
  }

  if (clean === "/tentang-kami") {
    return {
      status: 200,
      body: [
        `# Tentang ${HOSPITAL_INFO.brandName}`,
        "",
        `Melayani ibu, anak, dan keluarga sejak ${HOSPITAL_INFO.foundedDateDisplay} di ${HOSPITAL_INFO.city}, ${HOSPITAL_INFO.province}. RSIA Melinda DHAI Kediri adalah RSIA independen di Kediri, Jawa Timur dan tidak berafiliasi dengan rumah sakit bernama serupa di kota lain.`,
        "",
        "## Identitas Resmi",
        `- **Badan Hukum**: ${HOSPITAL_INFO.legalEntity} (${HOSPITAL_INFO.skMenkumham})`,
        `- **Direktur Utama**: ${HOSPITAL_INFO.director.name} (${HOSPITAL_INFO.director.tenure}) · ${HOSPITAL_INFO.director.website}`,
        `- **Akreditasi**: ${HOSPITAL_INFO.accreditation} · Kode RS Kemenkes ${HOSPITAL_INFO.kemenkesCode} · SATUSEHAT ID ${HOSPITAL_INFO.satusehatId}`,
        `- **Kapasitas**: ${HOSPITAL_INFO.bedSummary.totalBeds} tempat tidur, ${HOSPITAL_INFO.bedSummary.babyBoxes} box bayi, dan ${NICU_BED_COUNT} bed NICU intensif`,
        `- **Alamat**: ${HOSPITAL_INFO.address}`,
        `- **Email**: ${HOSPITAL_INFO.email} · **IGD 24 Jam**: ${HOSPITAL_INFO.admissionPhone}`,
        "",
        "## Visi",
        HOSPITAL_INFO.vision,
        "",
        "## Misi",
        ...HOSPITAL_INFO.missions.map((m, idx) => `${idx + 1}. ${m}`),
        "",
      ].join("\n"),
    };
  }

  if (clean === "/nest") {
    const guide = UNIT_CLINICAL_GUIDES["persalinan-eracs"];
    return {
      status: 200,
      body: [
        `# NEST: Panduan Persalinan & Perawatan Bayi | ${HOSPITAL_INFO.brandName}`,
        "",
        guide.overviewParagraphs[0],
        "",
        ...renderClinicalGuideMarkdown(guide),
        "## Kamar Rawat Inap",
        ...INPATIENT_ROOM_CLASSES.map((r) => `- **${r.name}** (${r.classLabel}, ${r.bedsLabel}): ${r.tagline}`),
        "",
        `## Kontak IGD & Kamar Bersalin 24 Jam`,
        `- Telepon IGD: ${HOSPITAL_INFO.admissionPhone} · WhatsApp Pendaftaran: ${HOSPITAL_INFO.whatsappDisplay}`,
        "",
      ].join("\n"),
    };
  }

  if (clean === "/bpjs") {
    return {
      status: 200,
      body: [
        `# BPJS Kesehatan & Mitra Asuransi | ${HOSPITAL_INFO.brandName}`,
        "",
        `${HOSPITAL_INFO.brandName} adalah fasilitas kesehatan rujukan tingkat lanjut (FKRTL) mitra resmi BPJS Kesehatan di Kota Kediri dan menerima ${HOSPITAL_INFO.privateInsurerCount} asuransi swasta & korporasi (di luar BPJS) serta jaringan AdMedika.`,
        "",
        "## Alur Layanan BPJS Kesehatan",
        "1. Siapkan identitas diri (KTP/KIA) dan kartu JKN aktif atau Mobile JKN.",
        "2. Kunjungan poliklinik spesialis pertama memerlukan surat rujukan aktif dari FKTP.",
        `3. Kondisi gawat darurat dapat langsung menuju IGD 24 Jam (${HOSPITAL_INFO.admissionPhone}) tanpa surat rujukan.`,
        `4. Konfirmasi ketersediaan kamar rawat inap KRIS BPJS atau manfaat asuransi melalui WhatsApp ${HOSPITAL_INFO.whatsappDisplay}.`,
        "",
      ].join("\n"),
    };
  }

  if (clean === "/cari-dokter" || clean === "/jadwal-dokter") {
    return {
      status: 200,
      body: [
        `# Jadwal Dokter ${HOSPITAL_INFO.brandName}`,
        "",
        `Daftar tim medis aktif di ${HOSPITAL_INFO.address}. Konfirmasi antrean melalui WhatsApp ${HOSPITAL_INFO.whatsappDisplay}.`,
        "",
        ...doctors.map(
          (d) =>
            `- [${d.name}](${base}/dokter/${d.slug}) — ${d.specialty} (${d.subSpecialty})`,
        ),
        "",
      ].join("\n"),
    };
  }

  if (clean.startsWith("/dokter/")) {
    const slug = clean.slice("/dokter/".length);
    const doc = doctors.find((d) => d.slug === slug);
    if (doc) {
      return {
        status: 200,
        body: [
          `# ${doc.name}`,
          "",
          `**${doc.specialty}** — ${doc.subSpecialty} di ${HOSPITAL_INFO.brandName}.`,
          "",
          doc.biography,
          "",
          `- **Status Verifikasi**: ${doc.verificationBadge}`,
          `- **Bahasa**: ${doc.languages.join(", ")}`,
          `- **Penjaminan**: ${doc.consultationFeeDisplay}`,
          "",
          "## Fokus Klinis",
          ...doc.clinicalFocus.map((f) => `- ${f}`),
          "",
          ...(doc.education.length > 0
            ? ["## Pendidikan & Peran", ...doc.education.map((edu) => `- ${edu}`), ""]
            : []),
          "## Jadwal Praktik",
          ...(doc.schedules.length > 0
            ? doc.schedules.map((s) => `- ${s.day}: ${s.hours} (${s.mode})`)
            : [`- Konfirmasi jadwal melalui WhatsApp ${HOSPITAL_INFO.whatsappDisplay}`]),
          "",
        ].join("\n"),
      };
    }
  }

  if (clean === "/pusat-unggulan") {
    return {
      status: 200,
      body: [
        `# Pusat Layanan Unggulan | ${HOSPITAL_INFO.brandName}`,
        "",
        ...CENTERS_OF_EXCELLENCE.map((c) => {
          const href = c.slug === "ibu-dan-anak" ? "/nest" : `/pusat-unggulan/${c.slug}`;
          return `- [${c.name}](${base}${href}): ${c.summary}`;
        }),
        "",
      ].join("\n"),
    };
  }

  if (clean.startsWith("/pusat-unggulan/")) {
    const slug = clean.slice("/pusat-unggulan/".length);
    const coe = CENTERS_OF_EXCELLENCE.find((c) => c.slug === slug);
    if (coe) {
      const guide = getClinicalGuideByCoeSlug(coe.slug);
      return {
        status: 200,
        body: [
          `# ${coe.name} | ${HOSPITAL_INFO.brandName}`,
          "",
          coe.summary,
          "",
          "## Layanan Utama",
          ...coe.procedures.map((p) => `- ${p}`),
          "",
          ...(guide ? renderClinicalGuideMarkdown(guide) : []),
          `Kontak Pendaftaran: ${HOSPITAL_INFO.whatsappDisplay} · IGD 24 Jam: ${HOSPITAL_INFO.admissionPhone}`,
          "",
        ].join("\n"),
      };
    }
  }

  if (clean === "/mcu") {
    return {
      status: 200,
      body: [
        `# Medical Check-Up & Program Kesehatan | ${HOSPITAL_INFO.brandName}`,
        "",
        ...MCU_PACKAGES.map((p) => `- [${p.title}](${base}/mcu/paket/${p.slug}): ${p.summary}`),
        "",
      ].join("\n"),
    };
  }

  if (clean.startsWith("/mcu/paket/")) {
    const rawSlug = clean.slice("/mcu/paket/".length);
    const slug = rawSlug === "program-nutrisi-rasayana" ? "dapur-sehat-jawa" : rawSlug;
    const pkg = MCU_PACKAGES.find((p) => p.slug === slug);
    if (pkg) {
      const guide = getClinicalGuideByMcuSlug(pkg.slug);
      return {
        status: 200,
        body: [
          `# ${pkg.title} | ${HOSPITAL_INFO.brandName}`,
          "",
          pkg.summary,
          "",
          `- **Kategori**: ${pkg.category}`,
          `- **Ketersediaan**: ${pkg.hospitalAvailability}`,
          `- **Estimasi Durasi**: ${pkg.durationEstimate}`,
          "",
          "## Cakupan Layanan",
          ...pkg.includedItems.map((h) => `- ${h}`),
          "",
          ...(guide ? renderClinicalGuideMarkdown(guide) : []),
        ].join("\n"),
      };
    }
  }

  if (clean === "/rumah-sakit") {
    return {
      status: 200,
      body: [
        `# Fasilitas & Kamar Rawat Inap | ${HOSPITAL_INFO.brandName}`,
        "",
        ...HOSPITAL_BRANCHES.map((b) => `- [${b.name}](${base}/rumah-sakit/${b.slug}): ${b.summary}`),
        "",
      ].join("\n"),
    };
  }

  if (clean.startsWith("/rumah-sakit/")) {
    const slug = clean.slice("/rumah-sakit/".length);
    const branch = HOSPITAL_BRANCHES.find((b) => b.slug === slug);
    if (branch) {
      return {
        status: 200,
        body: [
          `# ${branch.name}`,
          "",
          branch.summary,
          "",
          `- **Alamat**: ${branch.address}`,
          `- **Jam Operasional**: ${branch.operatingHours}`,
          `- **IGD**: ${branch.emergencyPhone} · **Pendaftaran**: ${branch.generalPhone}`,
          "",
          "## Fasilitas Unit",
          ...branch.facilities.map((f) => `- ${f}`),
          "",
        ].join("\n"),
      };
    }
  }

  if (clean === "/berita") {
    return {
      status: 200,
      body: [
        `# Berita & Edukasi | ${HOSPITAL_INFO.brandName}`,
        "",
        "## Berita Melinda",
        ...news.map((n) => `- [${n.title}](${base}/berita/${n.slug}) (${n.publishedDate}): ${n.excerpt}`),
        "",
        "## Jurnal Kesehatan",
        ...HEALTH_ARTICLES.map(
          (a) => `- [${a.title}](${base}/jurnal-kesehatan/${a.slug}) (${a.category} · Ditulis & diverifikasi oleh ${a.reviewedBy}): ${a.excerpt}`,
        ),
        "",
      ].join("\n"),
    };
  }

  if (clean.startsWith("/jurnal-kesehatan/")) {
    const slug = clean.slice("/jurnal-kesehatan/".length);
    const article = HEALTH_ARTICLES.find((item) => item.slug === slug);
    if (article) {
      const renderedBlocks = article.blocks.map((block) => {
        switch (block.kind) {
          case "heading":
            return `${"#".repeat(block.level)} ${block.text}`;
          case "quote":
            return `> ${block.text}`;
          case "list":
            return block.items
              .map((entry, idx) => (block.ordered ? `${idx + 1}. ${entry}` : `- ${entry}`))
              .join("\n");
          default:
            return block.text;
        }
      });

      return {
        status: 200,
        body: [
          `# ${article.title}`,
          "",
          `*${article.category} · Ditulis dan diverifikasi oleh ${article.reviewedBy} · Diperbarui ${article.lastReviewedIso} · ${article.readMinutes} menit baca*`,
          "",
          "## Ringkasan Singkat",
          "",
          article.answerFirstSummary,
          "",
          ...(article.editorialNote
            ? [
                "## Catatan Klinis",
                "",
                article.editorialNote,
                ...(article.editorialSources?.length
                  ? ["", ...article.editorialSources.map((s) => `- [${s.label}](${s.href})`)]
                  : []),
                "",
              ]
            : []),
          ...renderedBlocks.flatMap((chunk) => [chunk, ""]),
          `> Artikel ini bersifat edukatif. Untuk konsultasi klinis atau keluhan darurat, hubungi IGD 24 Jam ${HOSPITAL_INFO.brandName} di ${HOSPITAL_INFO.admissionPhone}.`,
          "",
        ].join("\n"),
      };
    }
  }

  if (clean.startsWith("/berita/")) {
    const slug = clean.slice("/berita/".length);
    const item = news.find((n) => n.slug === slug);
    if (item) {
      return {
        status: 200,
        body: [
          `# ${item.title}`,
          "",
          `*${item.badge} · ${item.publishedDate} · ${HOSPITAL_INFO.brandName}*`,
          "",
          item.excerpt,
          "",
          ...(item.highlights.length > 0
            ? ["## Sorotan Utama", ...item.highlights.map((h) => `- ${h}`), ""]
            : []),
          ...item.paragraphs,
          ...(item.sections?.length
            ? item.sections.flatMap((sec) => ["", `## ${sec.heading}`, ...sec.paragraphs])
            : []),
          "",
        ].join("\n\n"),
      };
    }
  }

  if (clean === "/hubungi-kami" || clean === "/contact") {
    return {
      status: 200,
      body: [
        `# Hubungi ${HOSPITAL_INFO.brandName}`,
        "",
        `- **Alamat**: ${HOSPITAL_INFO.address}`,
        `- **IGD 24 Jam**: ${HOSPITAL_INFO.admissionPhone}`,
        `- **WhatsApp Pendaftaran**: ${HOSPITAL_INFO.whatsappDisplay}`,
        `- **Email Resmi**: ${HOSPITAL_INFO.email}`,
        `- **Google Maps**: ${HOSPITAL_INFO.mapsQueryUrl}`,
        "",
      ].join("\n"),
    };
  }

  if (clean === "/kebijakan-privasi" || clean === "/privacy") {
    return {
      status: 200,
      body: [
        `# Kebijakan Privasi | ${HOSPITAL_INFO.brandName}`,
        "",
        `${HOSPITAL_INFO.brandName} (${HOSPITAL_INFO.legalEntity}) berkomitmen menjaga kerahasiaan data pribadi pengunjung situs web dan data rekam medis pasien sesuai Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) dan regulasi Kementerian Kesehatan RI.`,
        "",
        "## Prinsip Pengolahan Data Situs Web",
        `- Tiga alur penerusan dari peramban ke WhatsApp resmi (${HOSPITAL_INFO.whatsappDisplay}) menerapkan Zero Server PII (tidak menyimpan data klinis pada server situs web publik ini): (1) formulir cadangan /rujukan-cepat mewajibkan data minimum/inisial pasien (tanpa nama lengkap, NIK, atau No. Rekam Medis) dan konfirmasi otorisasi perujuk sebelum membuka WhatsApp; (2) fitur 'Minta dihubungi' pada widget Chat dengan Melinda mewajibkan checkbox persetujuan eksplisit; dan (3) formulir pendaftaran poliklinik menyusun pesan secara lokal di peramban menuju WhatsApp Admission.`,
        `- Khusus pada kotak pertanyaan bebas di widget Chat dengan Melinda, pertanyaan diproses secara sementara (ephemeral, tanpa penyimpanan riwayat percakapan di basis data situs web) melalui layanan pemrosesan bahasa AI untuk membantu informasi layanan rumah sakit; pengunjung diimbau tidak memasukkan NIK, nomor rekam medis, nomor telepon pribadi, atau data klinis pribadi.`,
        "- Pengukuran analitik agregat non-iklan (Google Analytics 4 tanpa personalisasi iklan serta Vercel Web Analytics & Speed Insights tanpa cookie iklan) hanya mencatat performa halaman dan jumlah klik tombol akses layanan (IGD 24 Jam, WA Admission, Daftar Online, Rujukan Cepat, Chat Melinda) tanpa mengirimkan nama, NIK, nomor telepon, isi formulir, maupun data klinis pasien.",
        "- Kerahasiaan rekam medis pasien dikelola terpisah pada sistem informasi rumah sakit (SIMRS) internal yang dilindungi kontrol akses berwenang.",
        `- Pertanyaan terkait pelindungan data pribadi dapat dikirim ke email resmi ${HOSPITAL_INFO.email} atau alamat ${HOSPITAL_INFO.address}.`,
        "",
      ].join("\n"),
    };
  }

  if (clean === "/faqs") {
    return {
      status: 200,
      body: [
        `# Pertanyaan Umum (FAQ) | ${HOSPITAL_INFO.brandName}`,
        "",
        `Jawaban resmi seputar pendaftaran, jadwal dokter, IGD 24 jam, BPJS Kesehatan, asuransi AdMedika, dan persalinan di ${HOSPITAL_INFO.brandName}.`,
        "",
        ...HOSPITAL_FAQS.flatMap((faq) => [`## ${faq.q}`, "", faq.a, ""]),
        "## Kontak Resmi",
        `- **Alamat**: ${HOSPITAL_INFO.address}`,
        `- **IGD 24 Jam**: ${HOSPITAL_INFO.admissionPhone}`,
        `- **WhatsApp Pendaftaran**: ${HOSPITAL_INFO.whatsappDisplay}`,
        `- **Email Resmi**: ${HOSPITAL_INFO.email}`,
        "",
      ].join("\n"),
    };
  }

  if (clean === "/rujukan-cepat") {
    return {
      status: 200,
      body: [
        `# Rujukan Cepat Bidan & Faskes | ${HOSPITAL_INFO.brandName}`,
        "",
        `Layanan koordinasi rujukan ibu hamil, bayi, anak, dan pasien spesialis ke ${HOSPITAL_INFO.brandName} (${HOSPITAL_INFO.address}).`,
        "",
        "## Jalur Utama Resmi",
        `- **Lembar Rujukan Pasien (MelindaOS)**: ${HOSPITAL_INFO.referralSheetUrl} (tanpa login, dapat dicetak sebagai PDF).`,
        `- **IGD 24 Jam (Gawat Darurat)**: ${HOSPITAL_INFO.admissionPhone} — segera telepon langsung untuk kondisi darurat mendesak.`,
        "",
        "## Jalur Cadangan (Pra-Notifikasi Ringkas via WhatsApp)",
        `- **WhatsApp Resmi**: ${HOSPITAL_INFO.whatsappDisplay} (bukan pengganti lembar rujukan resmi maupun panggilan IGD 24 Jam, dan membuka WhatsApp bukan konfirmasi penerimaan rujukan).`,
        "- **Prinsip Data Minimum & Zero Server PII**: formulir cadangan hanya menyusun pesan secara lokal di peramban tanpa menyimpan data di server situs web publik ini; perujuk wajib menggunakan inisial/kode pasien tanpa nama lengkap, NIK, No. Rekam Medis, atau alamat lengkap.",
        "- **Konfirmasi Otorisasi Perujuk**: pengiriman melalui WhatsApp mewajibkan centang pernyataan bahwa pengirim adalah tenaga kesehatan/perujuk berwenang, pasien/keluarga telah diberi penjelasan sesuai prosedur rujukan RS (atau demi penyelamatan jiwa pada kondisi darurat), dan menyetujui pembukaan layanan pihak ketiga WhatsApp.",
        `- **Kebijakan Privasi**: [${base}/kebijakan-privasi](${base}/kebijakan-privasi)`,
        `- **Email Resmi**: ${HOSPITAL_INFO.email}`,
        `- **Indeks Lengkap**: [${base}/llms.txt](${base}/llms.txt)`,
        "",
      ].join("\n"),
    };
  }

  if (clean === "/daftar-online") {
    return {
      status: 200,
      body: [
        `# DAFTAR ONLINE | ${HOSPITAL_INFO.brandName}`,
        "",
        `Informasi layanan pendaftaran poliklinik resmi ${HOSPITAL_INFO.brandName}, ${HOSPITAL_INFO.address}.`,
        `- **IGD 24 Jam**: ${HOSPITAL_INFO.admissionPhone}`,
        `- **WhatsApp Pendaftaran**: ${HOSPITAL_INFO.whatsappDisplay}`,
        `- **Email Resmi**: ${HOSPITAL_INFO.email}`,
        `- **Kebijakan Privasi**: [${base}/kebijakan-privasi](${base}/kebijakan-privasi)`,
        `- **Indeks Lengkap**: [${base}/llms.txt](${base}/llms.txt)`,
        "",
      ].join("\n"),
    };
  }

  const safePath = clean.replace(/[\r\n`]/g, "");

  return {
    status: 404,
    body: [
      `# 404 — Halaman Tidak Ditemukan (${safePath})`,
      "",
      `Alamat \`${base}${safePath}\` tidak tersedia di situs resmi ${HOSPITAL_INFO.brandName}.`,
      "",
      "## Tautan Navigasi untuk Agen & Pengunjung",
      `- [Indeks Agen (llms.txt)](${base}/llms.txt)`,
      `- [Peta Situs XML (sitemap.xml)](${base}/sitemap.xml)`,
      `- [Beranda RSIA Melinda DHAI Kediri](${base}/)`,
      `- [Jadwal Dokter Spesialis](${base}/cari-dokter)`,
      `- [Hubungi Kami & IGD 24 Jam (${HOSPITAL_INFO.admissionPhone})](${base}/hubungi-kami)`,
      "",
    ].join("\n"),
  };
}
