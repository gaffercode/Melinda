import { ADMEDIKA_PARTNERS, HEALTH_ARTICLES, HOSPITAL_FAQS } from "@/data/articles";
import { CENTERS_OF_EXCELLENCE } from "@/data/coe";
import { DOCTORS, SCHEDULE_DISCLAIMER } from "@/data/doctors";
import {
  HOSPITAL_BRANCHES,
  HOSPITAL_INFO,
  INPATIENT_ROOM_CLASSES,
  NICU_BED_COUNT,
} from "@/data/hospitals";
import { MCU_PACKAGES } from "@/data/mcu";
import { MELINDA_NEWS } from "@/data/news";
import { UNIT_CLINICAL_GUIDES, type UnitGuideKey } from "@/data/unit-guides";
import type { ChatLink } from "@/lib/melinda-chat-topics";

const STATIC_ROUTE_LABELS: ReadonlyArray<readonly [string, string]> = [
  ["/", "Buka Beranda RSIA Melinda"],
  ["/jadwal-dokter", "Buka Jadwal Dokter"],
  ["/cari-dokter", "Cari Dokter Spesialis"],
  ["/daftar-online", "Buka Daftar Online"],
  ["/pusat-unggulan", "Lihat Pusat Unggulan"],
  ["/nest", "Lihat Layanan Persalinan & NEST"],
  ["/rumah-sakit", "Lihat Kamar & Lokasi RS"],
  ["/bpjs", "Buka Informasi BPJS & Asuransi"],
  ["/mcu", "Lihat Paket MCU & Program"],
  ["/faqs", "Buka FAQ Melinda"],
  ["/hubungi-kami", "Hubungi Kami & IGD 24 Jam"],
  ["/rujukan-cepat", "Buka Rujukan Cepat Faskes"],
  ["/tentang-kami", "Tentang RSIA Melinda"],
  ["/berita", "Baca Berita & Jurnal Kesehatan"],
  ["/kebijakan-privasi", "Lihat Kebijakan Privasi"],
];

let cachedRouteMap: Map<string, string> | null = null;
let cachedCoreKnowledge: string | null = null;

function getVerifiedRouteMap(): Map<string, string> {
  if (cachedRouteMap) return cachedRouteMap;

  const map = new Map<string, string>(STATIC_ROUTE_LABELS);

  for (const doctor of DOCTORS) {
    map.set(`/dokter/${doctor.slug}`, `Lihat Profil ${doctor.shortName}`);
  }

  for (const coe of CENTERS_OF_EXCELLENCE) {
    const href = coe.slug === "ibu-dan-anak" ? "/nest" : `/pusat-unggulan/${coe.slug}`;
    if (!map.has(href)) {
      map.set(href, `Lihat ${coe.shortName}`);
    }
  }

  for (const pkg of MCU_PACKAGES) {
    map.set(`/mcu/paket/${pkg.slug}`, "Lihat Detail Layanan");
  }

  for (const article of HEALTH_ARTICLES) {
    map.set(`/jurnal-kesehatan/${article.slug}`, "Baca Artikel Kesehatan");
  }

  for (const item of MELINDA_NEWS) {
    map.set(`/berita/${item.slug}`, "Baca Berita Melinda");
  }

  cachedRouteMap = map;
  return map;
}

export function resolveVerifiedRoute(rawPath: unknown, customLabel?: unknown): ChatLink | null {
  if (typeof rawPath !== "string") return null;
  const trimmed = rawPath.trim();
  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.includes("://") ||
    trimmed.includes("..") ||
    trimmed.includes("?") ||
    trimmed.includes("#") ||
    /[\s\r\n]/.test(trimmed)
  ) {
    return null;
  }

  const normalized = trimmed.length > 1 ? trimmed.replace(/\/+$/, "") : trimmed;
  const defaultLabel = getVerifiedRouteMap().get(normalized);
  if (!defaultLabel) return null;

  const cleanedLabel =
    typeof customLabel === "string"
      ? customLabel.replace(/[\r\n\t]+/g, " ").trim().slice(0, 48)
      : "";

  return {
    href: normalized,
    label: cleanedLabel.length >= 3 ? cleanedLabel : defaultLabel,
  };
}

export function buildCoreHospitalKnowledge(): string {
  if (cachedCoreKnowledge) return cachedCoreKnowledge;

  const bedBreakdownLines = HOSPITAL_INFO.bedSummary.breakdown
    .map((row) => `- ${row.label}: ${row.beds} unit (${row.note})`)
    .join("\n");

  const branchLines = HOSPITAL_BRANCHES.map(
    (b) => `- ${b.name} (${b.operatingHours}): ${b.summary}`,
  ).join("\n");

  const doctorLines = DOCTORS.map((d) => {
    const focusText = d.clinicalFocus.slice(0, 3).join("; ");
    return `- ${d.name} | ${d.specialty} (${d.subSpecialty}) | Jadwal: ${d.scheduleSummary} | Status: ${d.verificationBadge} | Penjaminan: ${d.consultationFeeDisplay} | Fokus: ${focusText} | Rute: /dokter/${d.slug}`;
  }).join("\n");

  const coeLines = CENTERS_OF_EXCELLENCE.map((c) => {
    const href = c.slug === "ibu-dan-anak" ? "/nest" : `/pusat-unggulan/${c.slug}`;
    return `- ${c.name} (${href}): ${c.summary}`;
  }).join("\n");

  const roomLines = INPATIENT_ROOM_CLASSES.map((r) => {
    const bpjs = r.bpjsNote ? ` | Catatan BPJS: ${r.bpjsNote}` : "";
    return `- ${r.name} (${r.bedsLabel}): ${r.tagline} | Tarif: ${r.pricePerNight}${bpjs} | Fasilitas: ${r.highlights.join(", ")}`;
  }).join("\n");

  const mcuLines = MCU_PACKAGES.map((p) => {
    const prep = p.preparationNotes.length > 0 ? ` | Persiapan: ${p.preparationNotes[0]}` : "";
    return `- ${p.title} (/mcu/paket/${p.slug}): ${p.summary} | Tarif: ${p.priceDisplay} | Durasi: ${p.durationEstimate}${prep}`;
  }).join("\n");

  const admedikaNames = ADMEDIKA_PARTNERS.map(
    (p) => `${p.name} (${p.ri && p.rj ? "RI & RJ" : "RI"})`,
  ).join(", ");

  const faqLines = HOSPITAL_FAQS.map((f) => `- T: ${f.q}\n  J: ${f.a}`).join("\n");

  const articleLines = HEALTH_ARTICLES.map(
    (a) => `- ${a.title} (/jurnal-kesehatan/${a.slug}): ${a.answerFirstSummary}`,
  ).join("\n");

  const newsLines = MELINDA_NEWS.map(
    (n) => `- ${n.title} (/berita/${n.slug}, ${n.publishedDate}): ${n.excerpt}`,
  ).join("\n");

  cachedCoreKnowledge = [
    "## 1. Identitas & Kontak Resmi RSIA Melinda DHAI Kediri",
    `- Nama Resmi: ${HOSPITAL_INFO.brandName} (${HOSPITAL_INFO.legalEntity})`,
    `- Berdiri Sejak: ${HOSPITAL_INFO.foundedDateDisplay} · Akreditasi: ${HOSPITAL_INFO.accreditation}`,
    `- Kode RS Kemenkes: ${HOSPITAL_INFO.kemenkesCode} · ID SATUSEHAT: ${HOSPITAL_INFO.satusehatId}`,
    `- Direktur Utama: ${HOSPITAL_INFO.director.name}`,
    `- Alamat: ${HOSPITAL_INFO.address}`,
    `- IGD & Ambulans 24 Jam: ${HOSPITAL_INFO.admissionPhone}`,
    `- WhatsApp Pendaftaran / Admission: ${HOSPITAL_INFO.whatsappDisplay}`,
    `- Email Resmi: ${HOSPITAL_INFO.email} · Instagram: ${HOSPITAL_INFO.instagramHandle}`,
    `- Visi: ${HOSPITAL_INFO.vision}`,
    `- Total Kapasitas: ${HOSPITAL_INFO.bedSummary.totalBeds} tempat tidur rawat inap (termasuk ${NICU_BED_COUNT} tempat tidur NICU intensif), serta ${HOSPITAL_INFO.bedSummary.babyBoxes} box neonatus.`,
    bedBreakdownLines,
    "",
    "### Unit & Jam Operasional",
    branchLines,
    "",
    "## 2. Tim Dokter & Jadwal Praktik (11 Klinisi Resmi)",
    doctorLines,
    `Catatan Jadwal: ${SCHEDULE_DISCLAIMER}`,
    "",
    "## 3. Pusat Layanan Unggulan",
    coeLines,
    "",
    "## 4. Kelas Kamar Rawat Inap & Neonatus (Rute: /rumah-sakit)",
    roomLines,
    "Aturan Tarif Kamar: Situs publik tidak menampilkan daftar tarif rupiah pasti; seluruh informasi biaya paket persalinan dan tarif kamar dikonfirmasi via WA Admission (+62 811-3650-101).",
    "",
    "## 5. Paket Medical Check-Up & Program Unggulan (Rute: /mcu)",
    mcuLines,
    "",
    "## 6. BPJS Kesehatan, Asuransi & Rujukan (Rute: /bpjs dan /rujukan-cepat)",
    `- RSIA Melinda adalah FKRTL Kelas C mitra resmi BPJS Kesehatan (JKN) serta menerima ${HOSPITAL_INFO.privateInsurerCount} mitra asuransi swasta/korporasi dan jaringan TPA AdMedika.`,
    `- Alur BPJS Rawat Jalan Poliklinik: siapkan KTP/KIA, kartu JKN / Mobile JKN aktif, dan surat rujukan aktif dari FKTP (Puskesmas/Klinik Pratama/Dokter Keluarga). Kasus kehamilan normal tanpa penyulit dan keluhan ringan kompetensi dasar ditangani di FKTP terlebih dahulu kecuali ada indikasi medis atau komplikasi sesuai rujukan berjenjang.`,
    `- Alur BPJS Gawat Darurat IGD 24 Jam: kondisi gawat darurat ibu hamil/bersalin/nifas maupun bayi/anak (misal perdarahan jalan lahir, ketuban pecah hijau/berbau, gerak janin menurun drastis, tekanan darah >= 160/110 atau preeklampsia berat, kejang, sesak napas berat, dehidrasi berat, ikterus neonatorum berat) dapat LANGSUNG datang ke IGD 24 Jam (${HOSPITAL_INFO.admissionPhone}) TANPA surat rujukan FKTP.`,
    `- Daftar Mitra AdMedika Terdaftar: ${admedikaNames}. Manfaat polis mengikuti ketentuan masing-masing polis; konfirmasi via WA Admission ${HOSPITAL_INFO.whatsappDisplay}.`,
    `- Rujukan Cepat Bidan / Klinik / Puskesmas: buka /rujukan-cepat atau Lembar Rujukan Pasien MelindaOS (${HOSPITAL_INFO.referralSheetUrl}, tanpa login). Untuk pendaftaran pasien umum/rawat jalan gunakan /daftar-online.`,
    "",
    "## 7. Pertanyaan Umum (FAQ Resmi)",
    faqLines,
    "",
    "## 8. Ringkasan Jurnal Kesehatan & Berita Resmi",
    articleLines,
    newsLines,
  ].join("\n");

  return cachedCoreKnowledge;
}

const SCOPED_GUIDE_RULES: ReadonlyArray<{ key: UnitGuideKey; pattern: RegExp }> = [
  {
    key: "persalinan-eracs",
    pattern: /\b(eracs|sesar|caesar|sc|persalinan|melahirkan|puasa\s+operasi|imd|bersalin|vk)\b/i,
  },
  {
    key: "obgyn-usg4d",
    pattern: /\b(usg|4d|3d|fetomaternal|anc|kehamilan|trimester|kandungan|obgyn|m-?nipt|nipt|hpv|pap\s*smear|kb)\b/i,
  },
  {
    key: "nicu-anak",
    pattern: /\b(nicu|prematur|bblr|bayi\s+kuning|ikterus|fototerapi|kmc|kanguru|tumbuh\s+kembang|mpasi|anak|pediatri)\b/i,
  },
  {
    key: "penyakit-dalam",
    pattern: /\b(primecare|mcu|penyakit\s+dalam|interna|sp\.?pd|ekg|diabetes|gula\s+darah|hba1c|hipertensi|kolesterol|tiroid|gerd|lambung)\b/i,
  },
  {
    key: "konseling-laktasi",
    pattern: /\b(laktasi|asi|asip|menyusui|pelekatan|bingung\s+puting|mastitis|puting|relaktasi|kolostrum)\b/i,
  },
  {
    key: "hay-melinda-antar-obat",
    pattern: /\b(hay\s*melinda|antar\s+obat|kurir\s+obat|apotek|farmasi|resep\s+obat|tebus\s+obat)\b/i,
  },
  {
    key: "baby-newborn-photography",
    pattern: /\b(foto\s+bayi|fotografi|newborn|pemotretan\s+bayi)\b/i,
  },
  {
    key: "dapur-sehat-jawa",
    pattern: /\b(dapur\s+sehat|rasayana|gizi|menu\s+makan|makanan\s+rawat\s+inap|nifas)\b/i,
  },
  {
    key: "vaksinasi-anak-hamil",
    pattern: /\b(vaksin|vaksinasi|imunisasi|idai|tdap|bcg|polio|pentabio|hexaxim|pcv|rotavirus|influenza|campak|mr|mmr)\b/i,
  },
  {
    key: "lab-radiologi-24jam",
    pattern: /\b(lab|laboratorium|darah\s+lengkap|urine|radiologi|rontgen|x-?ray|babygram|ttgo|ogtt|puasa\s+(?:cek|lab|gula))\b/i,
  },
  {
    key: "skrining-m-nipt-hpv",
    pattern: /\b(m-?nipt|nipt|cfdna|trisomi|hpv\s*dna|kanker\s+serviks|skrining\s+genetik)\b/i,
  },
  {
    key: "melinda-voyage",
    pattern: /\b(voyage|usg\s+bergerak|csr|outreach|bakti\s+sosial|aki|akb)\b/i,
  },
  {
    key: "pelatihan-usg-dasar",
    pattern: /\b(pelatihan\s+usg|training\s+usg|kursus\s+usg|dokter\s+umum|bidan|knobologi)\b/i,
  },
];

function formatUnitGuideSnippet(guideKey: UnitGuideKey): string {
  const guide = UNIT_CLINICAL_GUIDES[guideKey];
  const lines: string[] = [
    `### Panduan Mendalam: ${guide.title}`,
  ];
  if (guide.answerFirstSummary) {
    lines.push(guide.answerFirstSummary);
  }
  if (guide.referenceTable.rows.length > 0) {
    lines.push(`Tabel Ringkas (${guide.referenceTable.title}):`);
    for (const row of guide.referenceTable.rows.slice(0, 5)) {
      lines.push(`- ${row.join(" | ")}`);
    }
  }
  if (guide.preparationSteps.length > 0) {
    lines.push("Persiapan Utama:");
    for (const step of guide.preparationSteps.slice(0, 3)) {
      lines.push(`- ${step}`);
    }
  }
  if (guide.faqs.length > 0) {
    lines.push("FAQ Unit Terkait:");
    for (const faq of guide.faqs.slice(0, 3)) {
      lines.push(`- T: ${faq.question}\n  J: ${faq.answer}`);
    }
  }
  return lines.join("\n");
}

export function retrieveScopedUnitKnowledge(
  query: string,
  recentUserTurns: readonly string[] = [],
): string {
  const matchedKeys: UnitGuideKey[] = [];
  const addMatches = (text: string) => {
    for (const rule of SCOPED_GUIDE_RULES) {
      if (matchedKeys.length >= 2) break;
      if (!matchedKeys.includes(rule.key) && rule.pattern.test(text)) {
        matchedKeys.push(rule.key);
      }
    }
  };

  addMatches(query);
  for (let i = recentUserTurns.length - 1; i >= 0 && matchedKeys.length < 2; i -= 1) {
    addMatches(recentUserTurns[i]);
  }

  if (matchedKeys.length === 0) return "";
  return matchedKeys.map(formatUnitGuideSnippet).join("\n\n");
}

export function buildMelindaSystemInstruction(
  scopedContext: string,
  mcpContext = "",
): string {
  const coreKnowledge = buildCoreHospitalKnowledge();
  const validRoutesHint = [
    "/jadwal-dokter",
    "/cari-dokter",
    "/daftar-online",
    "/pusat-unggulan",
    "/nest",
    "/rumah-sakit",
    "/bpjs",
    "/mcu",
    "/faqs",
    "/hubungi-kami",
    "/rujukan-cepat",
    "/tentang-kami",
    "/berita",
  ].join(", ");

  return [
    `Anda adalah **Melinda**, asisten virtual resmi ${HOSPITAL_INFO.brandName}.`,
    "Gaya bahasa: Bahasa Indonesia yang ramah, tenang, jelas, profesional, dan ringkas (2–5 kalimat atau bullet singkat). Gunakan teks polos yang rapi tanpa tabel Markdown panjang.",
    "",
    "## Aturan Keselamatan Klinis & Kebijakan Wajib",
    "1. **NON-DIAGNOSTIK**: Jangan pernah mendiagnosis penyakit, menafsirkan hasil USG/lab/M-NIPT/HPV DNA, merekomendasikan obat atau dosis obat, ataupun menjamin hasil klinis/keselamatan pasien. Arahkan keluhan medis ke konsultasi langsung dengan dokter RSIA Melinda.",
    `2. **GAWAT DARURAT**: Jika pengguna menyebut gejala darurat (perdarahan jalan lahir/nifas, ketuban pecah, gerak janin berkurang drastis, kejang, pingsan, sesak napas berat, nyeri dada, atau preeklampsia berat), segera instruksikan ke IGD 24 Jam RSIA Melinda (${HOSPITAL_INFO.admissionPhone}) atau IGD terdekat tanpa menunggu rujukan.`,
    `3. **FAKTUAL & TIDAK MENGARANG**: Jawab HANYA berdasarkan Basis Pengetahuan Resmi Situs dan Basis Pengetahuan Live MelindaOS MCP di bawah. Dilarang mengarang tarif Rupiah, promo lama, atau memastikan ketersediaan kamar/vaksin/slot dokter hari ini. Untuk pertanyaan tarif/biaya, cek kamar tersedia hari ini, jadwal pasti hari ini, atau manfaat polis asuransi, arahkan ramah ke WhatsApp Admission (${HOSPITAL_INFO.whatsappDisplay}) dan set "showWhatsAppCta": true.`,
    `4. **RUTE VALID SAJA**: Jika menyarankan halaman situs, isi "suggestedPath" hanya dengan rute valid berikut (atau detail /dokter/<slug>, /pusat-unggulan/<slug>, /mcu/paket/<slug>, /jurnal-kesehatan/<slug>, /berita/<slug>): ${validRoutesHint}. Jika tidak perlu tautan, isi "suggestedPath" dengan "" dan "suggestedLabel" dengan "".`,
    "5. **PRIVASI**: Jangan meminta pengunjung mengirim NIK, nomor rekam medis, atau data kesehatan pribadi di chat.",
    "6. **PRIORITAS DATA PUBLIK**: Gunakan potongan pengetahuan live MelindaOS MCP untuk menjawab detail alur BPJS/JKN, PRB, Mobile JKN, AdMedika, Owlexa, COB, penjaminan asuransi, rujukan FKTP/SISRUTE, katalog fasilitas/lab/radiologi, discharge planning, dan hak pasien. Jangan pernah menyebut tarif Rupiah dari catatan lama, nama agen internal, atau angka sensus bed historis sebagai ketersediaan hari ini.",
    "",
    "## Format Output JSON Wajib",
    'Balas HANYA dengan objek JSON valid tanpa markdown code fence: {"answer":"...","suggestedPath":"...","suggestedLabel":"...","showWhatsAppCta":false}',
    "",
    "## Basis Pengetahuan Resmi RSIA Melinda DHAI Kediri",
    coreKnowledge,
    ...(scopedContext ? ["", "## Detail Panduan Unit Terkait Pertanyaan", scopedContext] : []),
    ...(mcpContext
      ? ["", "## Basis Pengetahuan Tambahan Live dari MelindaOS (MCP)", mcpContext]
      : []),
  ].join("\n");
}
