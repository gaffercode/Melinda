"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type React from "react";
import { useState } from "react";
import { MagneticButton, Stepper } from "@/components/easyui";
import { buildWhatsAppUrl, HOSPITAL_INFO } from "@/data/hospitals";

const TARGET_UNITS = [
  "IGD Maternal & Anak 24 Jam (Darurat)",
  "Kamar Bersalin (VK) & Persalinan SC ERACS",
  "Ruang Bayi / NICU 24 Jam",
  "Poliklinik Spesialis (OBGYN / Anak / Penyakit Dalam)",
] as const;

const REFERRAL_STEPS = [
  {
    step: "01",
    title: "Tanpa Login",
    description: "Bidan dan dokter dapat mengisi pemberitahuan rujukan tanpa membuat akun.",
  },
  {
    step: "02",
    title: "Koordinasi Sebelum Tiba",
    description: "Cantumkan unit tujuan dan hubungi petugas untuk mengonfirmasi penerimaan rujukan.",
  },
  {
    step: "03",
    title: "Koordinasi Ambulans",
    description: "Hubungi tim IGD untuk memastikan ketersediaan ambulans dan area penjemputan.",
  },
] as const;

export function FastReferralClient() {
  const [referrerName, setReferrerName] = useState("");
  const [facilityName, setFacilityName] = useState("");
  const [referrerPhone, setReferrerPhone] = useState("");
  const [patientName, setPatientName] = useState("");
  const [patientAgeOrGestation, setPatientAgeOrGestation] = useState("");
  const [targetUnit, setTargetUnit] = useState<string>(TARGET_UNITS[0]);
  const [needAmbulance, setNeedAmbulance] = useState<"Tidak" | "Ya, Mohon Jemput Ambulance 24/7">(
    "Tidak",
  );
  const [clinicalSummary, setClinicalSummary] = useState("");
  const [authorizationConfirmed, setAuthorizationConfirmed] = useState(false);

  const isReady =
    referrerName.trim().length > 1 &&
    patientName.trim().length >= 1 &&
    clinicalSummary.trim().length > 3 &&
    authorizationConfirmed;

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isReady || !authorizationConfirmed) return;

    const message = [
      "*RUJUKAN CEPAT RSIA MELINDA DHAI KEDIRI*",
      "----------------------------------------",
      `• *Pengirim*: ${referrerName.trim()}${facilityName.trim() ? ` (${facilityName.trim()})` : ""}`,
      referrerPhone.trim() ? `• *Kontak Pengirim*: ${referrerPhone.trim()}` : null,
      `• *Inisial / Kode Pasien*: ${patientName.trim()}${patientAgeOrGestation.trim() ? ` — ${patientAgeOrGestation.trim()}` : ""}`,
      `• *Unit Tujuan*: ${targetUnit}`,
      `• *Ambulance RS*: ${needAmbulance}`,
      `• *Ringkasan Kondisi & TTV*: ${clinicalSummary.trim()}`,
      "----------------------------------------",
      "Mohon konfirmasi kesiapan ruang/tim penerima di RSIA Melinda DHAI.",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    setAuthorizationConfirmed(false);
  };

  const inputClass =
    "mt-1.5 h-10.5 w-full rounded-lg border border-[#e2e8f0] bg-[#f9fdfd] px-3.5 text-base font-[400] text-[#0f172a] placeholder:text-[#8fa3b8] transition-colors focus:border-[#078d8f] focus:bg-white focus:outline-none sm:text-[13.5px]";

  return (
    <div className="space-y-8">
      <Stepper steps={REFERRAL_STEPS} activeStep={0} />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <form
          onSubmit={handleSendWhatsApp}
          className="border-t border-[#ddeceb] pt-6 lg:col-span-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#edf4f5] pb-5">
            <div>
              <p className="melinda-eyebrow text-[var(--text-accent)]">Formulir Pra-Notifikasi · 1 Halaman</p>
              <h2 className="melinda-h2 mt-1">Data Pengirim &amp; Ringkasan Rujukan</h2>
            </div>

            <a
              href={HOSPITAL_INFO.admissionTelHref}
              className="inline-flex h-9.5 items-center rounded-lg bg-[var(--text-accent)] px-4 text-[12.5px] font-[520] text-white transition-colors hover:bg-[var(--accent-hover)]"
            >
              IGD 24 Jam: {HOSPITAL_INFO.admissionPhone}
            </a>
          </div>

          <section
            id="ref-privacy-disclosure"
            aria-label="Informasi Privasi dan Batasan Kanal Rujukan WhatsApp"
            className="mt-6 rounded-xl border border-[#cde2e4] bg-[#f6fbfb] p-4 text-[13px] leading-relaxed text-[#0f172a] sm:p-5"
          >
            <p className="font-[560] text-[#0f172a]">
              Pemberitahuan Privasi, Data Minimum &amp; Batasan Kanal (Sebelum Mengisi)
            </p>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-[#1e293b]">
              <li>
                <span className="font-[540] text-[#0f172a]">Zero Server PII:</span> data yang Anda
                ketik hanya disusun secara lokal di peramban dan tidak disimpan di server situs web
                publik ini.
              </li>
              <li>
                <span className="font-[540] text-[#0f172a]">Layanan Pihak Ketiga WhatsApp:</span>{" "}
                menekan tombol kirim akan membuka layanan pihak ketiga WhatsApp (
                <code className="text-[12px] text-[#067577]">api.whatsapp.com</code>) menuju nomor
                resmi <span className="font-[540]">{HOSPITAL_INFO.whatsappDisplay}</span> sebelum
                Anda menekan Kirim di WhatsApp, dan tunduk pada kebijakan privasi WhatsApp.
              </li>
              <li>
                <span className="font-[540] text-[#0f172a]">Status Penerimaan &amp; Darurat:</span>{" "}
                membuka WhatsApp <span className="font-[560]">BUKAN</span> konfirmasi penerimaan
                rujukan. Untuk kondisi gawat darurat, segera telepon{" "}
                <a
                  href={HOSPITAL_INFO.admissionTelHref}
                  className="font-[560] text-[#067577] underline underline-offset-4 hover:text-[var(--text-accent)]"
                >
                  IGD 24 Jam ({HOSPITAL_INFO.admissionPhone})
                </a>
                .
              </li>
            </ul>
            <p className="mt-3 text-[12.5px] leading-relaxed text-[#334155]">
              Untuk pencatatan rujukan terstruktur, utamakan jalur utama{" "}
              <a
                href={HOSPITAL_INFO.referralSheetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-[540] text-[#067577] underline underline-offset-4 hover:text-[var(--text-accent)]"
              >
                Lembar Rujukan Resmi
              </a>
              . Pelajari tata kelola data kami di{" "}
              <Link
                href="/kebijakan-privasi"
                className="font-[540] text-[#067577] underline underline-offset-4 hover:text-[var(--text-accent)]"
              >
                Kebijakan Privasi
              </Link>
              .
            </p>
          </section>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="ref-sender" className="block text-[12px] font-[500] text-[#0f172a]">
                Nama Bidan / Dokter / Pengirim *
              </label>
              <input
                id="ref-sender"
                type="text"
                required
                autoComplete="off"
                value={referrerName}
                onChange={(e) => setReferrerName(e.target.value)}
                placeholder="Contoh: Bdn. Siti Rahayu, S.Tr.Keb"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="ref-facility" className="block text-[12px] font-[500] text-[#0f172a]">
                Asal Praktik Mandiri / Puskesmas / Klinik
              </label>
              <input
                id="ref-facility"
                type="text"
                autoComplete="off"
                value={facilityName}
                onChange={(e) => setFacilityName(e.target.value)}
                placeholder="Contoh: PMB Rahayu / Puskesmas Mitra"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="ref-patient" className="block text-[12px] font-[500] text-[#0f172a]">
                Inisial / Kode Pasien (Tanpa Nama Lengkap / NIK) *
              </label>
              <input
                id="ref-patient"
                type="text"
                required
                autoComplete="off"
                maxLength={40}
                aria-describedby="ref-patient-hint"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Contoh: Ny. R / By. Ny. S"
                className={inputClass}
              />
              <p id="ref-patient-hint" className="mt-1.5 text-[12px] leading-relaxed text-[#475569]">
                Gunakan inisial saja. Dilarang menuliskan nama lengkap, NIK, No. Rekam Medis, atau
                alamat lengkap pasien.
              </p>
            </div>

            <div>
              <label htmlFor="ref-gestation" className="block text-[12px] font-[500] text-[#0f172a]">
                Usia Kehamilan / Usia Bayi
              </label>
              <input
                id="ref-gestation"
                type="text"
                autoComplete="off"
                maxLength={80}
                value={patientAgeOrGestation}
                onChange={(e) => setPatientAgeOrGestation(e.target.value)}
                placeholder="Contoh: G2P1A0 usia hamil 36 minggu"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="ref-unit" className="block text-[12px] font-[500] text-[#0f172a]">
                Unit Tujuan Rujukan
              </label>
              <select
                id="ref-unit"
                value={targetUnit}
                onChange={(e) => setTargetUnit(e.target.value)}
                className={inputClass}
              >
                {TARGET_UNITS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="ref-amb" className="block text-[12px] font-[500] text-[#0f172a]">
                Perlu Penjemputan Ambulance?
              </label>
              <select
                id="ref-amb"
                value={needAmbulance}
                onChange={(e) =>
                  setNeedAmbulance(e.target.value as "Tidak" | "Ya, Mohon Jemput Ambulance 24/7")
                }
                className={inputClass}
              >
                <option value="Tidak">Membawa kendaraan atau ambulance pengirim</option>
                <option value="Ya, Mohon Jemput Ambulance 24/7">
                  Ya, mohon penjemputan ambulance RSIA Melinda
                </option>
              </select>
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="ref-phone" className="block text-[12px] font-[500] text-[#0f172a]">
              Nomor WhatsApp Pengirim (Opsional)
            </label>
            <input
              id="ref-phone"
              type="tel"
              autoComplete="off"
              value={referrerPhone}
              onChange={(e) => setReferrerPhone(e.target.value)}
              placeholder="Contoh: 0813-xxxx-xxxx"
              className={inputClass}
            />
          </div>

          <div className="mt-5">
            <label htmlFor="ref-summary" className="block text-[12px] font-[500] text-[#0f172a]">
              Ringkasan Kondisi &amp; Tanda Vital Singkat *
            </label>
            <textarea
              id="ref-summary"
              rows={3}
              required
              autoComplete="off"
              maxLength={500}
              aria-describedby="ref-summary-hint"
              value={clinicalSummary}
              onChange={(e) => setClinicalSummary(e.target.value)}
              placeholder="Contoh: TD 150/100 mmHg, keluhan pusing, DJJ 144x/menit, sudah terpasang infus..."
              className="mt-1.5 w-full rounded-lg border border-[#e2e8f0] bg-[#f9fdfd] p-3.5 text-base font-[400] text-[#0f172a] placeholder:text-[#8fa3b8] transition-colors focus:border-[#078d8f] focus:bg-white focus:outline-none sm:text-[13.5px]"
            />
            <p id="ref-summary-hint" className="mt-1.5 text-[12px] leading-relaxed text-[#475569]">
              Tulis ringkasan klinis dan tanda vital seperlunya saja. Jangan mencantumkan nama
              lengkap, NIK, No. Rekam Medis, maupun alamat lengkap pasien.
            </p>
          </div>

          <div className="mt-6 rounded-xl border border-[#cde2e4] bg-[#f6fbfb] p-4">
            <label
              htmlFor="ref-auth-consent"
              className="flex min-h-[44px] cursor-pointer items-start gap-3 text-[13px] leading-relaxed text-[#0f172a]"
            >
              <input
                id="ref-auth-consent"
                type="checkbox"
                required
                checked={authorizationConfirmed}
                onChange={(e) => setAuthorizationConfirmed(e.target.checked)}
                aria-describedby="ref-privacy-disclosure"
                className="mt-1 h-4 w-4 shrink-0 rounded border-[#64748b] accent-[#067577]"
              />
              <span>
                Saya menyatakan bahwa (1) saya adalah tenaga kesehatan atau perujuk berwenang, (2)
                pasien/keluarga telah diberi penjelasan sesuai prosedur rujukan RS (atau saya
                bertindak demi penyelamatan jiwa pada kondisi gawat darurat), dan (3) saya
                menyetujui pembukaan WhatsApp untuk meneruskan ringkasan data minimum ini ke nomor
                resmi <span className="font-[540]">{HOSPITAL_INFO.whatsappDisplay}</span>.
              </span>
            </label>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <MagneticButton
              type="submit"
              disabled={!isReady}
              className={`inline-flex h-11 items-center justify-center gap-2 rounded-lg px-6 text-[13px] font-[520] transition-colors ${
                isReady
                  ? "cursor-pointer bg-[#067577] text-white hover:bg-[#055f61]"
                  : "cursor-not-allowed bg-[#e6f0f1] text-[#64748b]"
              }`}
            >
              <span>Kirim Info Rujukan via WhatsApp</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>

            <a
              href={buildWhatsAppUrl(
                "Halo Tim Rujukan IGD/Admission RSIA Melinda DHAI Kediri, saya ingin mengonfirmasi rujukan pasien segera.",
              )}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-[#cde2e4] px-4 text-[12.5px] font-[500] text-[#067577] transition-colors hover:border-[#078d8f]"
            >
              Chat Langsung WA ({HOSPITAL_INFO.whatsappDisplay})
            </a>
          </div>

          <p className="mt-3 text-[12px] leading-relaxed text-[#475569]">
            Pengingat kanal WhatsApp: hindari mengirimkan identitas sensitif pasien (nama lengkap,
            NIK, No. Rekam Medis, atau foto dokumen) melalui chat langsung tanpa persetujuan dan
            otorisasi rujukan yang sah.
          </p>
        </form>

        <aside className="space-y-6 lg:col-span-4">
          <div className="border-t border-[#f97316] bg-[#fffaf7] p-5">
            <p className="text-[12.5px] font-[540] text-[#b53d10]">
              Catatan Keselamatan Gawat Darurat
            </p>
            <p className="melinda-caption mt-2 text-[#7a3415]">
              Halaman ini adalah formulir kabar awal non-diagnostik. Untuk kondisi darurat mendesak,
              segera telepon{" "}
              <a
                href={HOSPITAL_INFO.admissionTelHref}
                className="font-[560] text-[#9a3412] underline underline-offset-4 hover:text-[#7c2d12]"
              >
                IGD 24 Jam ({HOSPITAL_INFO.admissionPhone})
              </a>{" "}
              sambil pasien diberangkatkan.
            </p>
            <a
              href={HOSPITAL_INFO.admissionTelHref}
              className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-lg bg-[#b53d10] px-4 text-[12.5px] font-[540] text-white transition-colors hover:bg-[#9a3412]"
            >
              Telepon IGD 24 Jam: {HOSPITAL_INFO.admissionPhone}
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
