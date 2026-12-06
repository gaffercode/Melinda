import { HOSPITAL_INFO } from "@/data/hospitals";

export type TopicKey =
  | "jadwal"
  | "daftar"
  | "layanan"
  | "lokasi"
  | "bpjs"
  | "mcu"
  | "faq"
  | "igd"
  | "kontak";

export interface TopicReply {
  answer: string;
  href: string;
  label: string;
}

export interface ChatLink {
  href: string;
  label: string;
}

export interface LocalTopicFallbackResult {
  answer: string;
  link: ChatLink;
  showWhatsAppCta: boolean;
}

export const TOPICS: Record<TopicKey, TopicReply> = {
  jadwal: {
    answer: "Cek jadwal praktik dan profil dokter di halaman Jadwal Dokter.",
    href: "/jadwal-dokter",
    label: "Buka Jadwal Dokter",
  },
  daftar: {
    answer: "Anda bisa memulai pendaftaran kunjungan dari halaman Daftar Online.",
    href: "/daftar-online",
    label: "Buka Daftar Online",
  },
  layanan: {
    answer: "Informasi layanan pilihan tersedia di halaman Pusat Unggulan RSIA Melinda.",
    href: "/pusat-unggulan",
    label: "Lihat Pusat Unggulan",
  },
  lokasi: {
    answer:
      `Lihat alamat lengkap (${HOSPITAL_INFO.address}) dan unit layanan di halaman Rumah Sakit Melinda.`,
    href: "/rumah-sakit",
    label: "Lihat Lokasi Rumah Sakit",
  },
  bpjs: {
    answer: "Informasi administrasi BPJS Kesehatan dan penjaminan tersedia di halaman BPJS Melinda.",
    href: "/bpjs",
    label: "Buka Informasi BPJS",
  },
  mcu: {
    answer: "Lihat pilihan paket pemeriksaan di katalog Medical Check-Up & PrimeCare Melinda.",
    href: "/mcu",
    label: "Lihat Paket Medical Check-Up",
  },
  faq: {
    answer: "Temukan jawaban untuk pertanyaan yang sering diajukan pengunjung RSIA Melinda.",
    href: "/faqs",
    label: "Buka FAQ Melinda",
  },
  igd: {
    answer: `Untuk kondisi gawat darurat, segera hubungi IGD & Ambulance 24 Jam RSIA Melinda di ${HOSPITAL_INFO.admissionPhone}.`,
    href: "/hubungi-kami",
    label: "Info IGD 24 Jam & Kontak",
  },
  kontak: {
    answer: "Untuk pertanyaan lainnya, silakan hubungi tim RSIA Melinda melalui halaman kontak resmi.",
    href: "/hubungi-kami",
    label: "Hubungi Melinda",
  },
};

export function resolveTopicFromText(question: string): TopicKey {
  const value = question.toLocaleLowerCase("id");
  if (/\b(igd|darurat|ambulance|ambulans|emergency)\b/.test(value)) return "igd";
  if (/\bbpjs|asuransi|admedika|jkn\b/.test(value)) return "bpjs";
  if (/\b(mcu|medical check[ -]?up|primecare|vaksin|imunisasi|hay melinda|nipt|eracs)\b/.test(value)) {
    return "mcu";
  }
  if (/\b(lokasi|alamat|rute|parkir|peta|kamar|rawat inap|vip|kris)\b/.test(value)) {
    return "lokasi";
  }
  if (/\b(faq|pertanyaan umum)\b/.test(value)) return "faq";
  if (/\b(daftar|mendaftar|pendaftaran|registrasi|antrean|booking|janji)\b/.test(value)) {
    return "daftar";
  }
  if (/\b(jadwal|dokter|praktik|spog|sp\.og|spa|sp\.a|sppd|sp\.pd|laktasi|anestesi)\b/.test(value)) {
    return "jadwal";
  }
  if (/\b(layanan|fasilitas|poli|poliklinik|nicu|usg|persalinan)\b/.test(value)) return "layanan";
  return "kontak";
}

const WHATSAPP_CTA_PATTERN =
  /\b(tarif|biaya|harga|estimasi|bayar|kamar|slot|kuota|ketersediaan|jadwal|daftar|booking|bpjs|asuransi|admedika|polis|vaksin|stok|kontak|wa|whatsapp|hubungi)\b/i;

export function shouldRecommendWhatsAppCta(question: string): boolean {
  return WHATSAPP_CTA_PATTERN.test(question);
}

export function buildLocalTopicFallback(question: string): LocalTopicFallbackResult {
  const topicKey = resolveTopicFromText(question);
  const { answer, href, label } = TOPICS[topicKey];
  const needsWa = shouldRecommendWhatsAppCta(question);
  const fullAnswer = needsWa
    ? `${answer} Untuk konfirmasi tarif, ketersediaan, atau jadwal hari ini, Anda juga dapat menghubungi WhatsApp Admission di ${HOSPITAL_INFO.whatsappDisplay}.`
    : answer;

  return {
    answer: fullAnswer,
    link: { href, label },
    showWhatsAppCta: needsWa || topicKey === "kontak",
  };
}
