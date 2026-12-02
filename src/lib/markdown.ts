import { CENTERS_OF_EXCELLENCE } from "@/data/coe";
import type { DoctorRecord } from "@/data/doctors";
import { HOSPITAL_BRANCHES, HOSPITAL_INFO, INPATIENT_ROOM_CLASSES } from "@/data/hospitals";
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

  return [
    `# ${HOSPITAL_INFO.brandName}`,
    "",
    `> Rumah Sakit Ibu dan Anak (RSIA) Tipe C terakreditasi LARS di Kota Kediri, Jawa Timur (berdiri ${HOSPITAL_INFO.foundedDateDisplay}, Kode RS Kemenkes ${HOSPITAL_INFO.kemenkesCode}, ID SATUSEHAT ${HOSPITAL_INFO.satusehatId}). Melayani kehamilan, persalinan normal 24 jam, operasi caesar metode SC ERACS, USG 4D, NICU 24 jam, poli anak, konseling laktasi, penyakit dalam, skrining genetik M-NIPT, BPJS Kesehatan, dan IGD 24 jam.`,
    "",
    "## When to Use This Site",
    "",
    `- Finding verified specialist schedules (OBGYN, Pediatrics, Internal Medicine, Anesthesiology, Lactation) in Kediri: [Jadwal Dokter](${base}/cari-dokter)`,
    `- Checking 24-hour maternity, SC ERACS, NICU, and inpatient room options (42 beds, 2 NICU beds, 20 baby boxes): [NEST Persalinan & Perawatan Bayi](${base}/nest)`,
    `- Checking BPJS Kesehatan FKTP referral flow, emergency IGD without referral, and 24 insurance/AdMedika partners: [BPJS Kesehatan & Asuransi](${base}/bpjs)`,
    `- Emergency obstetric or pediatric escalation: call IGD 24 Jam directly at ${HOSPITAL_INFO.admissionPhone} (do not wait for chat or online forms in emergencies).`,
    `- Fast referral for midwives, clinics, and puskesmas partners (no login required): [Rujukan Cepat](${base}/rujukan-cepat) or ${HOSPITAL_INFO.referralSheetUrl}`,
    "- Clinical boundary: All medical guides on this domain are educational and non-diagnostic. Patients must confirm schedules and clinical decisions directly with hospital admission or licensed physicians.",
    "",
    "## Official Contact & Identity",
    "",
    `- Address: ${HOSPITAL_INFO.address}`,
    `- IGD 24 Jam / Telepon: ${HOSPITAL_INFO.admissionPhone}`,
    `- WhatsApp Pendaftaran: ${HOSPITAL_INFO.whatsappDisplay}`,
    `- Official Email: ${HOSPITAL_INFO.email}`,
    `- Legal Entity: ${HOSPITAL_INFO.legalEntity} (${HOSPITAL_INFO.skMenkumham})`,
    `- Director: ${HOSPITAL_INFO.director.name} (${HOSPITAL_INFO.director.role})`,
    `- Privacy Policy: [${base}/kebijakan-privasi](${base}/kebijakan-privasi)`,
    `- Sitemap: [${base}/sitemap.xml](${base}/sitemap.xml)`,
    "",
    "## Core Pages",
    "",
    `- [Beranda](${base}/): Ringkasan layanan ibu, anak, keluarga, kalkulator skrining, dan berita resmi.`,
    `- [Tentang Kami](${base}/tentang-kami): Sejarah sejak 2001, sambutan Direktur Utama, visi-misi, dan tata kelola.`,
    `- [Pusat Layanan Unggulan](${base}/pusat-unggulan): 8 unit klinis utama RSIA Melinda DHAI Kediri.`,
    `- [Fasilitas & Kamar Rawat Inap](${base}/rumah-sakit): Kelas VIP, Kelas 1, Kelas 2, Kelas 3 KRIS BPJS, dan NICU.`,
    `- [Medical Check-Up & Program](${base}/mcu): Katalog paket MCU, vaksinasi IDAI, M-NIPT, antar obat Hay Melinda, dan Dapur Sehat Jawa.`,
    `- [Berita & Edukasi](${base}/berita): Kabar resmi rumah sakit dan artikel edukasi kesehatan.`,
    `- [Hubungi Kami](${base}/hubungi-kami): Alamat, peta lokasi, IGD 24 jam, dan kontak pendaftaran.`,
    `- [FAQ Pasien](${base}/faqs): Pertanyaan umum seputar jadwal, pendaftaran, BPJS, dan layanan.`,
    `- [Kebijakan Privasi](${base}/kebijakan-privasi): Perlindungan data pribadi pasien & pengunjung sesuai UU PDP.`,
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
  ].join("\n");
}

function renderHomeMarkdown(doctors: readonly MarkdownDoctorSummary[], news: readonly MelindaNewsItem[]): string {
  const base = HOSPITAL_INFO.websiteUrl;
  return [
    `# ${HOSPITAL_INFO.brandName}`,
    "",
    `${HOSPITAL_INFO.brandName} adalah Rumah Sakit Ibu dan Anak (RSIA) Tipe C terakreditasi LARS di Kota Kediri, Jawa Timur, yang melayani kesehatan ibu, anak, dan keluarga sejak ${HOSPITAL_INFO.foundedDateDisplay}. Kapasitas ${HOSPITAL_INFO.bedSummary.totalBeds} tempat tidur (termasuk 2 bed NICU 24 jam dan 20 box bayi), IGD 24 jam (${HOSPITAL_INFO.admissionPhone}), serta menerima BPJS Kesehatan dan 24 mitra asuransi.`,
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
        `- **Kapasitas**: ${HOSPITAL_INFO.bedSummary.totalBeds} tempat tidur (termasuk 2 bed NICU intensif)`,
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
        `${HOSPITAL_INFO.brandName} adalah fasilitas kesehatan rujukan tingkat lanjut (FKRTL) mitra resmi BPJS Kesehatan di Kota Kediri dan menerima 24 mitra asuransi swasta serta jaringan AdMedika.`,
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
        ...news.map((n) => `- [${n.title}](${base}/berita/${n.slug}) (${n.publishedDate}): ${n.excerpt}`),
        "",
      ].join("\n"),
    };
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
        "- Formulir pendaftaran, rujukan cepat, dan fitur 'Minta dihubungi' pada widget chat menyusun pesan WhatsApp secara lokal di peramban pengguna tanpa menyimpan data klinis pasien pada server situs web publik ini.",
        "- Kerahasiaan rekam medis pasien dikelola terpisah pada sistem informasi rumah sakit (SIMRS) internal yang dilindungi kontrol akses berwenang.",
        `- Pertanyaan terkait pelindungan data pribadi dapat dikirim ke email resmi ${HOSPITAL_INFO.email} atau alamat ${HOSPITAL_INFO.address}.`,
        "",
      ].join("\n"),
    };
  }

  if (clean === "/faqs" || clean === "/daftar-online" || clean === "/rujukan-cepat") {
    return {
      status: 200,
      body: [
        `# ${clean.slice(1).replace(/-/g, " ").toUpperCase()} | ${HOSPITAL_INFO.brandName}`,
        "",
        `Informasi layanan resmi ${HOSPITAL_INFO.brandName}, ${HOSPITAL_INFO.address}.`,
        `- **IGD 24 Jam**: ${HOSPITAL_INFO.admissionPhone}`,
        `- **WhatsApp Pendaftaran**: ${HOSPITAL_INFO.whatsappDisplay}`,
        `- **Email Resmi**: ${HOSPITAL_INFO.email}`,
        `- **Rujukan Cepat MelindaOS**: ${HOSPITAL_INFO.referralSheetUrl}`,
        `- **Indeks Lengkap**: [${base}/llms.txt](${base}/llms.txt)`,
        "",
      ].join("\n"),
    };
  }

  return {
    status: 404,
    body: [
      `# 404 — Halaman Tidak Ditemukan (${clean})`,
      "",
      `Alamat \`${base}${clean}\` tidak tersedia di situs resmi ${HOSPITAL_INFO.brandName}.`,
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
