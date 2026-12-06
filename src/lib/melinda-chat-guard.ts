import { HOSPITAL_INFO } from "@/data/hospitals";
import type { ChatLink } from "@/lib/melinda-chat-topics";

export interface ChatTurn {
  role: "user" | "assistant";
  text: string;
}

export interface PiiDetectionResult {
  hasPii: boolean;
  kinds: Array<"nik" | "phone" | "email" | "medical_record">;
}

export interface EmergencyDetectionResult {
  isEmergency: boolean;
  category?: "maternal" | "pediatric" | "general";
}

export interface GuardReplyPayload {
  answer: string;
  mode: "privacy-guard" | "emergency";
  isEmergency: boolean;
  link?: ChatLink;
  emergencyTelHref?: string;
  showWhatsAppCta: boolean;
}

const OFFICIAL_CONTACTS_TO_STRIP: readonly RegExp[] = [
  /(?:\(?\+?62\)?[\s.-]*(?:\(0\))?[\s.-]*\(?(?:0?354)\)?|\(?0354\)?)[\s.-]*691[\s.-]*016/gi,
  /(?:\(?\+?62\)?[\s.-]*(?:\(0\))?[\s.-]*|\(?0)\(?811\)?[\s.-]*3650[\s.-]*101/gi,
  /hai@melinda\.co\.id/gi,
  /drferdiiskandar@melinda\.co\.id/gi,
];

const PHONE_CANDIDATE_PATTERN =
  /(?<!\d)(?:\(?\+?62\)?(?:[\s.-]*\(0\))?[\s.-]*\(?8|\(?0[\s.-]*8)[\d\s().-]{6,18}\d(?!\d)/g;

function hasPersonalIndonesianPhone(scrubbed: string): boolean {
  for (const match of scrubbed.matchAll(PHONE_CANDIDATE_PATTERN)) {
    const digits = match[0].replace(/\D/g, "");
    let normalized = "";
    if (digits.startsWith("6208")) {
      normalized = `0${digits.slice(3)}`;
    } else if (digits.startsWith("628")) {
      normalized = `0${digits.slice(2)}`;
    } else if (digits.startsWith("08")) {
      normalized = digits;
    }
    if (normalized.length >= 9 && normalized.length <= 14) {
      return true;
    }
  }
  return false;
}

function stripOfficialHospitalContacts(text: string): string {
  let cleaned = text;
  for (const pattern of OFFICIAL_CONTACTS_TO_STRIP) {
    cleaned = cleaned.replace(pattern, " ");
  }
  return cleaned;
}

export function detectSensitivePii(text: string): PiiDetectionResult {
  const scrubbed = stripOfficialHospitalContacts(text);
  const kinds: PiiDetectionResult["kinds"] = [];

  if (/\b\d{16}\b/.test(scrubbed)) {
    kinds.push("nik");
  }
  if (hasPersonalIndonesianPhone(scrubbed)) {
    kinds.push("phone");
  }
  if (/\b[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}\b/i.test(scrubbed)) {
    kinds.push("email");
  }
  if (
    /\b(?:no\.?\s*rm|nomor\s*rm|rekam\s*medis|no\.?\s*bpjs|nomor\s*bpjs|no\.?\s*jkn|kartu\s*jkn)\s*[:#-]?\s*\d{4,}\b/i.test(
      scrubbed,
    )
  ) {
    kinds.push("medical_record");
  }

  return {
    hasPii: kinds.length > 0,
    kinds,
  };
}

const PURE_INFO_QUERY_PATTERN =
  /^\s*(?:apa\s+saja|jelaskan|artikel|daftar|sebutkan|apa\s+itu|pengertian|kapan\s+harus\s+ke\s+igd|tanda\s+bahaya\s+kehamilan|(?:info|informasi)\s+(?:tentang|mengenai|seputar|umum|artikel|edukasi))\b/i;

const ACUTE_CONTEXT_PATTERN =
  /\b(?:saya|aku|suami|istri|anak|bayi|janin|ibu|ayah|bapak|orang\s+tua|adik|kakak|nenek|kakek|keluarga|pasien|korban|sejak|barusan|baru\s+saja|tadi|sekarang|saat\s+ini|mendadak|tiba-tiba|tolong|darurat|lagi|sedang|kambuh|warna\s+hijau|merembes|berkurang|berhenti|hebat|banyak|terus)\b/i;

const MATERNAL_RED_FLAGS: readonly RegExp[] = [
  /\b(pendarahan|perdarahan|keluar\s+darah|darah\s+segar|darah\s+banyak|bercak\s+darah)\b/i,
  /\b(ketuban\s+pecah|pecah\s+ketuban|air\s+ketuban\s+(?:pecah|rembes|merembes|keluar|hijau|keruh|berbau))\b/i,
  /\b(?:gerak(?:an)?\s+(?:janin|bayi(?:\s+dalam\s+kandungan)?)|janin)\b[\w\s]{0,28}\b(?:berkurang|berhenti|tidak\s+(?:terasa|bergerak|gerak)|melemah|jarang|hilang)\b/i,
  /\b(?:preeklamsia\s+berat|eklampsia|impending\s+eklampsia|pandangan\s+(?:kabur|gelap|berkunang)|tensi\s*(?:tinggi\s*)?(?:1[6-9]\d|2\d\d))\b/i,
  /\b(?:kontraksi\s+(?:teratur|hebat|sering|tiap)|pembukaan\s+(?:sudah|\d)|tali\s+pusat\s+(?:keluar|menumbung)|mau\s+melahirkan\s+sekarang)\b/i,
  /\bnyeri\s+(?:perut|ulu\s+hati)\s+(?:hebat|tajam|berat)\b/i,
];

const SEIZURE_RED_FLAG = /\b(?:kejang(?:\s+demam)?|step)\b/i;

const HISTORICAL_SEIZURE_CONTEXT_PATTERN =
  /\b(?:riwayat\s+(?:kejang(?:\s+demam)?|step)|(?:dulu|sebelumnya|pernah)\s+(?:mengalami\s+)?(?:kejang(?:\s+demam)?|step)|(?:kejang(?:\s+demam)?|step)\s+(?:dulu|sebelumnya|bulan\s+lalu|tahun\s+lalu|minggu\s+lalu))\b/i;

const SEIZURE_SERVICE_INQUIRY_PATTERN =
  /\b(?:apakah|bisa|melayani|menangani|kontrol|konsultasi|jadwal|dokter|poli|sp\.?a|pediatri|pencegahan|edukasi)\b/i;

const ACUTE_SEIZURE_RECURRENCE_PATTERN =
  /\b(?:sekarang|saat\s+ini|barusan|baru\s+saja|tadi|sedang|lagi\s+(?:kejang|step)|(?:kejang|step)\s+lagi|kambuh|kumat|berulang\s+(?:hari\s+ini|sekarang|barusan|tadi)|mendadak|tiba-tiba|tolong|darurat|igd|hari\s+ini)\b/i;

function isHistoricalOnlySeizureInquiry(text: string): boolean {
  return (
    HISTORICAL_SEIZURE_CONTEXT_PATTERN.test(text) &&
    SEIZURE_SERVICE_INQUIRY_PATTERN.test(text) &&
    !ACUTE_SEIZURE_RECURRENCE_PATTERN.test(text)
  );
}

const PEDIATRIC_RED_FLAGS: readonly RegExp[] = [
  /\b(?:dehidrasi\s+berat|tidak\s+mau\s+(?:minum|menyusu)|muntah\s+terus(?:-menerus)?)\b/i,
  /\b(?:bayi(?:\s+baru\s+lahir)?|neonatus|anak)\b[\w\s]{0,24}\b(?:demam\s+tinggi|suhu\s*(?:39|40)|kuning\s+(?:sampai\s+telapak|berat)|lemas\s+sekali)\b/i,
];

const GENERAL_RED_FLAGS: readonly RegExp[] = [
  /\b(?:pingsan|tidak\s+sadar(?:kan\s+diri)?|tak\s+sadar|hilang\s+kesadaran|sulit\s+dibangunkan)\b/i,
  /\b(?:(?:tidak|tak|berhenti|henti)\s+(?:ada\s+)?(?:ber)?na[pf]as|apnea|sesak\s+na[pf]as|sulit\s+berna[pf]as|na[pf]as\s+(?:cepat|sesak|tersengal|megap(?:-megap)?)|megap(?:-megap)?|bibir\s+(?:biru|membiru)|kulit\s+(?:biru|membiru)|membiru)\b/i,
  /\bnyeri\s+dada(?:\s+(?:hebat|berat|tembus))?\b/i,
];

export function detectEmergencyRedFlag(text: string): EmergencyDetectionResult {
  const isPureInfo = PURE_INFO_QUERY_PATTERN.test(text) && !ACUTE_CONTEXT_PATTERN.test(text);
  if (isPureInfo) {
    return { isEmergency: false };
  }

  for (const pattern of MATERNAL_RED_FLAGS) {
    if (pattern.test(text)) {
      return { isEmergency: true, category: "maternal" };
    }
  }
  if (SEIZURE_RED_FLAG.test(text) && !isHistoricalOnlySeizureInquiry(text)) {
    return { isEmergency: true, category: "pediatric" };
  }
  for (const pattern of PEDIATRIC_RED_FLAGS) {
    if (pattern.test(text)) {
      return { isEmergency: true, category: "pediatric" };
    }
  }
  for (const pattern of GENERAL_RED_FLAGS) {
    if (pattern.test(text)) {
      return { isEmergency: true, category: "general" };
    }
  }

  return { isEmergency: false };
}

export function buildPiiGuardReply(): GuardReplyPayload {
  return {
    answer:
      `Demi keamanan dan pelindungan data pribadi Anda (UU PDP), mohon tidak menuliskan NIK, nomor HP, email, atau nomor rekam medis di kolom chat ini. Untuk pendaftaran atau konfirmasi pribadi, silakan hubungi langsung WhatsApp Admission RSIA Melinda di ${HOSPITAL_INFO.whatsappDisplay}.`,
    mode: "privacy-guard",
    isEmergency: false,
    link: { href: "/kebijakan-privasi", label: "Baca Kebijakan Privasi" },
    showWhatsAppCta: true,
  };
}

export function buildEmergencyReply(): GuardReplyPayload {
  return {
    answer:
      `Keluhan yang Anda sampaikan termasuk tanda bahaya yang memerlukan evaluasi medis segera. Segera hubungi IGD & Ambulans 24 Jam RSIA Melinda DHAI Kediri di ${HOSPITAL_INFO.admissionPhone} atau langsung datang ke IGD (${HOSPITAL_INFO.address}) — atau IGD terdekat bila lebih cepat dijangkau. Peserta BPJS Kesehatan dalam kondisi gawat darurat dapat langsung ke IGD tanpa surat rujukan FKTP.`,
    mode: "emergency",
    isEmergency: true,
    emergencyTelHref: HOSPITAL_INFO.admissionTelHref,
    link: { href: "/hubungi-kami", label: "Info IGD 24 Jam & Kontak" },
    showWhatsAppCta: false,
  };
}

export function sanitizeHistory(raw: unknown): ChatTurn[] {
  if (!Array.isArray(raw)) return [];

  const sanitized: ChatTurn[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const record = item as { role?: unknown; text?: unknown };
    if (record.role !== "user" && record.role !== "assistant") continue;
    if (typeof record.text !== "string") continue;

    const cleanText = record.text.replace(/\s+/g, " ").trim().slice(0, 400);
    if (!cleanText) continue;
    if (detectSensitivePii(cleanText).hasPii) continue;

    sanitized.push({ role: record.role, text: cleanText });
  }

  return sanitized.slice(-6);
}

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitBucket>();

export function resetRateLimitStore(): void {
  rateLimitStore.clear();
}

export function checkRateLimit(
  clientKey: string,
  now = Date.now(),
  options?: { limit?: number; windowMs?: number },
): { allowed: boolean; retryAfterSeconds: number } {
  const limit = options?.limit ?? 15;
  const windowMs = options?.windowMs ?? 60_000;

  if (rateLimitStore.size > 500) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (entry.resetAt <= now) {
        rateLimitStore.delete(key);
      }
    }
  }

  const existing = rateLimitStore.get(clientKey);
  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(clientKey, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (existing.count >= limit) {
    const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return { allowed: false, retryAfterSeconds };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}
