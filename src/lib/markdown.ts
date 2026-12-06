import { HEALTH_ARTICLES, HOSPITAL_FAQS } from "@/data/articles";
import { CENTERS_OF_EXCELLENCE } from "@/data/coe";
import type { DoctorRecord } from "@/data/doctors";
import { HOSPITAL_BRANCHES, HOSPITAL_INFO, INPATIENT_ROOM_CLASSES, NICU_BED_COUNT } from "@/data/hospitals";
import { MCU_PACKAGES } from "@/data/mcu";
import { MELINDA_NEWS, type MelindaNewsItem } from "@/data/news";
import { UNIT_CLINICAL_GUIDES } from "@/data/unit-guides";
export { prefersMarkdown } from "@/lib/accept-markdown";

export type MarkdownDoctorSummary = Pick<
  DoctorRecord,
  "slug" | "name" | "specialty" | "subSpecialty" | "poli" | "biography" | "clinicalFocus" | "schedules"
>;

export interface MarkdownRenderResult {
  status: 200 | 404;
  body: string;
}

export function renderLlmsTxt(doctors: readonly MarkdownDoctorSummary[] = []): string {
  const base = HOSPITAL_INFO.websiteUrl;
  const doctorLines = doctors.map(
    (d) => `- [${d.name}](${base}/dokter/${d.slug}): ${d.specialty} (${d.subSpecialty})`,
  );
  const coeLines = CENTERS_OF_EXCELLENCE.map((c) => {
    const href = c.slug === "ibu-dan-anak" ? `${base}/nest` : `${base}/pusat-unggulan/${c.slug}`;
    return `- [${c.name}](${href}): ${c.summary}`;
  });
  const mcuLines = MCU_PACKAGES.map(
    (p) => `- [${p.title}](${base}/mcu/paket/${p.slug}): ${p.summary}`,
  );
  const articleLines = HEALTH_ARTICLES.map(
    (a) => `- [${a.title}](${base}/jurnal-kesehatan/${a.slug}): ${a.excerpt}`,
  );

  return [
    `# ${HOSPITAL_INFO.brandName}`,
    "",
    `> Rumah Sakit Ibu dan Anak (RSIA) Tipe C terakreditasi LARS di Kota Kediri, Jawa Timur (berdiri ${HOSPITAL_INFO.foundedDateDisplay}, Kode RS Kemenkes ${HOSPITAL_INFO.kemenkesCode}, ID SATUSEHAT ${HOSPITAL_INFO.satusehatId}). Melayani kehamilan, persalinan normal 24 jam, operasi caesar metode SC ERACS, USG 4D, NICU 24 jam, poli anak, konseling laktasi, penyakit dalam, skrining genetik M-NIPT, BPJS Kesehatan, dan IGD 24 jam.`,
    "",
    `Clinical boundary: All medical guides and journal articles on this domain are educational and non-diagnostic. Patients must confirm schedules and clinical decisions directly with hospital admission (${HOSPITAL_INFO.whatsappDisplay}) or licensed physicians. For obstetric or pediatric emergencies, call IGD 24 Jam at ${HOSPITAL_INFO.admissionPhone} immediately.`,
    "",
    `Official identity: ${HOSPITAL_INFO.legalEntity} (${HOSPITAL_INFO.skMenkumham}) · Director: ${HOSPITAL_INFO.director.name} · Address: ${HOSPITAL_INFO.address} · Email: ${HOSPITAL_INFO.email}.`,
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
    `- [Hubungi Kami](${base}/hubungi-kami): Alamat, peta lokasi, IGD 24 jam, dan kontak pendaftaran.`,
    `- [FAQ Pasien](${base}/faqs): Pertanyaan umum seputar jadwal, pendaftaran, BPJS, dan layanan.`,
    `- [Kebijakan Privasi](${base}/kebijakan-privasi): Perlindungan data pribadi pasien & pengunjung sesuai UU PDP.`,
    `- [Peta Situs XML](${base}/sitemap.xml): Indeks URL kanonik resmi situs.`,
    "",
    "## Pusat Layanan Unggulan",
    "",
    ...coeLines,
    "",
    ...(doctorLines.length > 0 ? ["## Dokter Spesialis & Tim Medis", "", ...doctorLines, ""] : []),
    "## Program & Paket Kesehatan",
    "",
    ...mcuLines,
    "",
    "## Jurnal Kesehatan",
    "",
    ...articleLines,
    "",
  ].join("\n");
}

function renderHomeMarkdown(doctors: readonly MarkdownDoctorSummary[], news: readonly MelindaNewsItem[]): string {
  const base = HOSPITAL_INFO.websiteUrl;
  return [
    `# ${HOSPITAL_INFO.brandName}`,
    "",
    `${HOSPITAL_INFO.brandName} adalah Rumah Sakit Ibu dan Anak (RSIA) Tipe C terakreditasi LARS di Kota Kediri, Jawa Timur, yang melayani kesehatan ibu, anak, dan keluarga sejak ${HOSPITAL_INFO.foundedDateDisplay}. Kapasitas ${HOSPITAL_INFO.bedSummary.totalBeds} tempat tidur (termasuk ${NICU_BED_COUNT} bed NICU 24 jam dan ${HOSPITAL_INFO.bedSummary.babyBoxes} box bayi), IGD 24 jam (${HOSPITAL_INFO.admissionPhone}), serta menerima BPJS Kesehatan dan ${HOSPITAL_INFO.privateInsurerCount} asuransi swasta & korporasi.`,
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
    `> Untuk peta dokumen lengkap bagi AI agent, lihat [llms.txt](${base}/llms.txt) dan [sitemap.xml](${base}/sitemap.xml).`,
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
        `Melayani ibu, anak, dan keluarga sejak ${HOSPITAL_INFO.foundedDateDisplay} di ${HOSPITAL_INFO.city}, ${HOSPITAL_INFO.province}.`,
        "",
        "## Identitas Resmi",
        `- **Badan Hukum**: ${HOSPITAL_INFO.legalEntity} (${HOSPITAL_INFO.skMenkumham})`,
        `- **Direktur Utama**: ${HOSPITAL_INFO.director.name} (${HOSPITAL_INFO.director.tenure})`,
        `- **Akreditasi**: ${HOSPITAL_INFO.accreditation} · Kode RS Kemenkes ${HOSPITAL_INFO.kemenkesCode}`,
        `- **Kapasitas**: ${HOSPITAL_INFO.bedSummary.totalBeds} tempat tidur (termasuk ${NICU_BED_COUNT} bed NICU intensif)`,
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
        "## Pilar Perawatan",
        ...guide.clinicalPillars.map((p) => `- **${p.title}**: ${p.summary}`),
        "",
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
          "## Fokus Klinis",
          ...doc.clinicalFocus.map((f) => `- ${f}`),
          "",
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
    const slug = clean.slice("/mcu/paket/".length);
    const pkg = MCU_PACKAGES.find((p) => p.slug === slug);
    if (pkg) {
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
          ...item.paragraphs,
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
