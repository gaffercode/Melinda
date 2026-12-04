"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type React from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { MorphingIcon } from "@/components/easyui";
import { DOCTORS } from "@/data/doctors";
import { buildWhatsAppUrl, HOSPITAL_BRANCHES, HOSPITAL_INFO } from "@/data/hospitals";
import { MCU_PACKAGES } from "@/data/mcu";
import { jakartaDateISO } from "@/lib/jakarta-date";
import { usePortal } from "./PortalProvider";
import { PortalDialog } from "./PortalDialog";
import { MelindaChatWidget } from "./MelindaChatWidget";

const bookablePackages = MCU_PACKAGES.filter((pkg) => !pkg.isInformational);

export function FloatingAndModals() {
  const {
    booking,
    closeBooking,
    isLoginOpen,
    setLoginOpen,
    isCareModalOpen,
    setCareModalOpen,
    openDoctorBooking,
  } = usePortal();

  const [selectedDoctorSlug, setSelectedDoctorSlug] = useState<string>(DOCTORS[0].slug);
  const [selectedMcuSlug, setSelectedMcuSlug] = useState<string>(bookablePackages[0].slug);
  const [selectedHospitalSlug, setSelectedHospitalSlug] = useState<string>(
    HOSPITAL_BRANCHES[0].slug,
  );
  const [patientName, setPatientName] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [minDate, setMinDate] = useState("");
  const [payerType, setPayerType] = useState<"Pribadi" | "Asuransi AdMedika" | "BPJS Kesehatan">(
    "Pribadi",
  );
  const [bookingReady, setBookingReady] = useState(false);
  const readyHeadingRef = useRef<HTMLHeadingElement>(null);
  const [loginPhone, setLoginPhone] = useState("");
  const [loginSent, setLoginSent] = useState(false);
  const [isMelindaChatOpen, setMelindaChatOpen] = useState(false);
  const careFabRef = useRef<HTMLButtonElement>(null);

  const activeDoctor =
    DOCTORS.find((d) => d.slug === (booking.doctorSlug || selectedDoctorSlug)) ?? DOCTORS[0];
  const activeMcu =
    bookablePackages.find((m) => m.slug === (booking.mcuSlug || selectedMcuSlug)) ?? bookablePackages[0];

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingReady(true);
  };

  useLayoutEffect(() => {
    if (!booking.isOpen) return;
    const today = jakartaDateISO();
    setBookingReady(false);
    setMinDate(today);
    setVisitDate(today);
  }, [booking.isOpen]);

  useEffect(() => {
    if (bookingReady) readyHeadingRef.current?.focus();
  }, [bookingReady]);

  useLayoutEffect(() => {
    if (isLoginOpen) setLoginSent(false);
  }, [isLoginOpen]);

  const closeLogin = () => setLoginOpen(false);

  const waReceiptUrl = buildWhatsAppUrl(
    `Halo Admission RSIA Melinda DHAI Kediri, saya ingin mendaftar: Layanan ${booking.mode === "doctor" ? activeDoctor.name : activeMcu.title}, Nama Pasien: ${patientName || "-"}, Rencana Tanggal: ${visitDate}, Penjamin: ${payerType}. Mohon konfirmasi jadwal.`,
  );

  return (
    <>
      {/* "Chat dengan Melinda" assistant: opened from the Chat Admission dialog, no floating launcher */}
      <MelindaChatWidget
        open={isMelindaChatOpen}
        onClose={() => {
          setMelindaChatOpen(false);
          careFabRef.current?.focus({ preventScroll: true });
        }}
      />

      {/* The only floating button: WhatsApp Admission is the primary channel */}
      <div className="fixed right-5 bottom-5 z-40">
        <button
          ref={careFabRef}
          type="button"
          data-early-tap
          onClick={() => setCareModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-[#067577] px-4 py-2.5 text-[13px] font-[520] text-white shadow-[0_6px_20px_rgba(7,141,143,0.28)] transition hover:bg-[#055f61]"
        >
          <span className="h-2 w-2 rounded-full bg-[#4bb43a]" aria-hidden="true" />
          <span>Chat Admission</span>
        </button>
      </div>

      {/* MODAL 1: APPOINTMENT / PROGRAM BOOKING */}
      <PortalDialog open={booking.isOpen} titleId="booking-modal-title" onClose={closeBooking} wide>
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-6">
          <div className="flex items-start justify-between gap-4 border-b border-[#e5f1f2] pb-4">
            <div>
              <p className="melinda-eyebrow">
                {booking.mode === "doctor"
                  ? "Pendaftaran Poliklinik"
                  : "Reservasi Layanan & Paket"}
              </p>
              <h3
                id="booking-modal-title"
                ref={readyHeadingRef}
                tabIndex={-1}
                className="melinda-h3 mt-1 focus:outline-none"
              >
                {bookingReady
                  ? "Langkah Terakhir: Kirim ke WhatsApp Admission"
                  : booking.mode === "doctor"
                    ? "Buat Janji Konsultasi Dokter"
                    : "Reservasi Paket & Layanan"}
              </h3>
            </div>
            <button
              type="button"
              aria-label="Tutup"
              onClick={closeBooking}
              className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[#eef7f7] hover:text-[#067577]"
            >
              <MorphingIcon active={true} from="menu" to="close" className="h-4 w-4" />
            </button>
          </div>

          {bookingReady ? (
            <div className="py-5 text-center">
              <p role="status" className="patient-alert text-left text-[13px] font-[500] text-[#0f172a]">
                Pendaftaran belum tercatat sampai Admission membalas pesan WhatsApp Anda.
              </p>
              <div className="mt-4 space-y-1.5 border border-[#e2e8f0] bg-[#f6fbfb] p-4 text-left text-[12.5px]">
                <p>
                  <span className="text-[var(--text-muted)]">Layanan:</span>{" "}
                  <span className="font-[500] text-[#0f172a]">
                    {booking.mode === "doctor" ? activeDoctor.name : activeMcu.title}
                  </span>
                </p>
                <p>
                  <span className="text-[var(--text-muted)]">Pasien:</span>{" "}
                  <span className="font-[500] text-[#0f172a]">
                    {patientName || "-"}
                  </span>
                </p>
                <p>
                  <span className="text-[var(--text-muted)]">Tanggal Rencana:</span>{" "}
                  <span className="font-[500] text-[#0f172a]">{visitDate}</span>
                </p>
                <p>
                  <span className="text-[var(--text-muted)]">Penjamin:</span>{" "}
                  <span className="font-[500] text-[#0f172a]">{payerType}</span>
                </p>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-2.5">
                <a
                  href={waReceiptUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="siloam-btn-gold inline-flex h-11 w-full items-center justify-center px-3 text-[12.5px]"
                >
                  Kirim ke WA Admission
                </a>
                <button
                  type="button"
                  onClick={closeBooking}
                  className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-[var(--primary)] bg-white px-3 text-[12.5px] font-medium text-[var(--primary-ink)] transition-colors hover:bg-[var(--light-blue-1)]"
                >
                  Batal
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleConfirmBooking} className="mt-4 space-y-4">
              {booking.mode === "doctor" ? (
                <div>
                  <label
                    htmlFor="booking-doctor"
                    className="block text-[12px] font-[500] text-[#0f172a]"
                  >
                    Dokter Pilihan
                  </label>
                  <select
                    id="booking-doctor"
                    value={booking.doctorSlug || selectedDoctorSlug}
                    onChange={(e) => setSelectedDoctorSlug(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 text-base text-[#0f172a] focus:border-[#078d8f] focus:outline-none sm:text-[13.5px]"
                  >
                    {DOCTORS.map((doc) => (
                      <option key={doc.slug} value={doc.slug}>
                        {doc.name} — {doc.specialty}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="booking-mcu"
                    className="block text-[12px] font-[500] text-[#0f172a]"
                  >
                    Layanan / Program Pilihan
                  </label>
                  <select
                    id="booking-mcu"
                    value={booking.mcuSlug || selectedMcuSlug}
                    onChange={(e) => setSelectedMcuSlug(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 text-base text-[#0f172a] focus:border-[#078d8f] focus:outline-none sm:text-[13.5px]"
                  >
                    {bookablePackages.map((pkg) => (
                      <option key={pkg.slug} value={pkg.slug}>
                        {pkg.title}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label
                  htmlFor="booking-hospital"
                  className="block text-[12px] font-[500] text-[#0f172a]"
                >
                  Unit Layanan
                </label>
                <select
                  id="booking-hospital"
                  value={booking.hospitalSlug || selectedHospitalSlug}
                  onChange={(e) => setSelectedHospitalSlug(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 text-base text-[#0f172a] focus:border-[#078d8f] focus:outline-none sm:text-[13.5px]"
                >
                  {HOSPITAL_BRANCHES.map((hosp) => (
                    <option key={hosp.slug} value={hosp.slug}>
                      {hosp.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label
                    htmlFor="patient-name"
                    className="block text-[12px] font-[500] text-[#0f172a]"
                  >
                    Nama Lengkap sesuai KTP / KIA
                  </label>
                  <input
                    id="patient-name"
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Contoh: Ibu Siti Aminah"
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#e2e8f0] px-3 text-base focus:border-[#078d8f] focus:outline-none sm:text-[13.5px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="visit-date"
                    className="block text-[12px] font-[500] text-[#0f172a]"
                  >
                    Tanggal Rencana Kunjungan
                  </label>
                  <input
                    id="visit-date"
                    type="date"
                    required
                    min={minDate}
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#e2e8f0] px-3 text-base focus:border-[#078d8f] focus:outline-none sm:text-[13.5px]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="payer-type"
                    className="block text-[12px] font-[500] text-[#0f172a]"
                  >
                    Metode Penjaminan
                  </label>
                  <select
                    id="payer-type"
                    value={payerType}
                    onChange={(e) =>
                      setPayerType(
                        e.target.value as "Pribadi" | "Asuransi AdMedika" | "BPJS Kesehatan",
                      )
                    }
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 text-base focus:border-[#078d8f] focus:outline-none sm:text-[13.5px]"
                  >
                    <option value="Pribadi">Umum / Pribadi</option>
                    <option value="Asuransi AdMedika">Asuransi AdMedika</option>
                    <option value="BPJS Kesehatan">BPJS Kesehatan (JKN)</option>
                  </select>
                </div>
              </div>

              <p className="text-[12px] leading-relaxed text-[#475569]">
                Zero Server PII: data hanya disusun lokal di peramban untuk diteruskan ke WhatsApp
                Admission dan tidak disimpan di server situs web ini. Lihat{" "}
                <Link
                  href="/kebijakan-privasi"
                  onClick={closeBooking}
                  className="font-[520] text-[#067577] underline underline-offset-4 hover:text-[var(--text-accent)]"
                >
                  Kebijakan Privasi
                </Link>
                .
              </p>

              <button
                type="submit"
                className="siloam-btn-gold flex h-11 w-full items-center justify-center gap-2 text-[13px]"
              >
                <span>Lanjutkan ke WhatsApp</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </PortalDialog>

      {/* MODAL 2: PENDAFTARAN ONLINE */}
      <PortalDialog open={isLoginOpen} titleId="login-modal-title" onClose={closeLogin}>
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-6">
          <div className="flex items-start justify-between border-b border-[#e5f1f2] pb-4">
            <div>
              <p className="melinda-eyebrow">Layanan Pasien</p>
              <h3 id="login-modal-title" className="melinda-h3 mt-1">
                Pendaftaran &amp; Konfirmasi Antrean
              </h3>
            </div>
            <button
              type="button"
              aria-label="Tutup"
              onClick={closeLogin}
              className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[#eef7f7]"
            >
              <MorphingIcon active={true} from="menu" to="close" className="h-4 w-4" />
            </button>
          </div>

          {loginSent ? (
            <div className="py-5 text-center">
              <p className="melinda-h3 text-[#067577]">Permintaan Siap Dikirim</p>
              <p className="melinda-caption mt-2">
                Lanjutkan ke WhatsApp Admission ({HOSPITAL_INFO.whatsappDisplay}) dengan nomor <strong>{loginPhone}</strong> untuk konfirmasi jam praktik dokter atau layanan Hay Melinda.
              </p>
              <a
                href={buildWhatsAppUrl(
                  `Halo Admission RSIA Melinda DHAI Kediri, mohon informasi pendaftaran atas nomor kontak ${loginPhone}.`,
                )}
                target="_blank"
                rel="noreferrer noopener"
                onClick={closeLogin}
                className="siloam-btn-gold mt-5 flex h-10 w-full items-center justify-center text-[13px]"
              >
                Hubungkan ke WhatsApp Admission
              </a>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setLoginSent(true);
              }}
              className="mt-4 space-y-4"
            >
              <p className="melinda-caption">
                Masukkan nomor WhatsApp aktif Anda untuk terhubung ke Admission poliklinik, cek manfaat asuransi AdMedika, atau antar obat Hay Melinda.
              </p>
              <div>
                <label
                  htmlFor="login-phone"
                  className="block text-[12px] font-[500] text-[#0f172a]"
                >
                  Nomor WhatsApp Pasien / Keluarga
                </label>
                <input
                  id="login-phone"
                  type="tel"
                  required
                  value={loginPhone}
                  onChange={(e) => setLoginPhone(e.target.value)}
                  placeholder="Contoh: 081288990011"
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#e2e8f0] px-3.5 text-base focus:border-[#078d8f] focus:outline-none sm:text-[13.5px]"
                />
              </div>
              <p className="text-[12px] leading-relaxed text-[#475569]">
                Zero Server PII: nomor kontak hanya disusun lokal di peramban untuk membuka
                WhatsApp Admission dan tidak disimpan di server situs web ini. Lihat{" "}
                <Link
                  href="/kebijakan-privasi"
                  onClick={closeLogin}
                  className="font-[520] text-[#067577] underline underline-offset-4 hover:text-[var(--text-accent)]"
                >
                  Kebijakan Privasi
                </Link>
                .
              </p>
              <button type="submit" className="siloam-btn-primary h-11 w-full text-[13px]">
                Lanjut ke Admission
              </button>
            </form>
          )}
        </div>
      </PortalDialog>

      {/* MODAL 3: CHAT ADMISSION & IGD 24 JAM */}
      <PortalDialog open={isCareModalOpen} titleId="care-modal-title" onClose={() => setCareModalOpen(false)}>
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-6">
          <div className="flex items-start justify-between border-b border-[#e5f1f2] pb-4">
            <div>
              <p className="melinda-eyebrow">Admission &amp; IGD 24 Jam</p>
              <h3 id="care-modal-title" className="melinda-h3 mt-1">
                Ada yang Bisa Kami Bantu?
              </h3>
            </div>
            <button
              type="button"
              aria-label="Tutup"
              onClick={() => setCareModalOpen(false)}
              className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[#eef7f7]"
            >
              <MorphingIcon active={true} from="menu" to="close" className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 divide-y divide-[#e5f1f2] border border-[#e5f1f2]">
            <a
              href={HOSPITAL_INFO.admissionTelHref}
              className="flex items-center justify-between bg-[#fff6f4] p-4 transition hover:bg-[#ffebe6]"
            >
              <div>
                <p className="text-[11px] font-[540] tracking-[0.08em] text-[#c81e3a] uppercase">
                  IGD &amp; Ambulance 24 Jam
                </p>
                <p className="mt-0.5 text-[15px] font-[520] text-[#0f172a]">
                  Telepon {HOSPITAL_INFO.admissionPhone}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-[#c81e3a]" />
            </a>

            <a
              href={buildWhatsAppUrl(
                "Halo Admission RSIA Melinda DHAI Kediri, saya ingin menanyakan jadwal dokter dan layanan rumah sakit.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between bg-white p-4 transition hover:bg-[#f6fbfb]"
            >
              <div>
                <p className="text-[11px] font-[540] tracking-[0.08em] text-[#067577] uppercase">
                  WhatsApp Admission
                </p>
                <p className="mt-0.5 text-[14px] font-[500] text-[#0f172a]">
                  {HOSPITAL_INFO.whatsappDisplay}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-[#067577]" />
            </a>

            <button
              type="button"
              onClick={() => {
                setCareModalOpen(false);
                openDoctorBooking();
              }}
              className="flex w-full items-center justify-between bg-white p-4 text-left transition hover:bg-[#f6fbfb]"
            >
              <div>
                <p className="text-[11px] font-[540] tracking-[0.08em] text-[var(--text-accent)] uppercase">
                  Pendaftaran Poliklinik
                </p>
                <p className="mt-0.5 text-[14px] font-[500] text-[#0f172a]">
                  Pilih Dokter &amp; Jadwal Kunjungan
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-[var(--text-accent)]" />
            </button>

            <button
              type="button"
              data-melinda-chat-launcher
              aria-haspopup="dialog"
              aria-controls="melinda-chat"
              onClick={() => {
                setCareModalOpen(false);
                setMelindaChatOpen(true);
              }}
              className="flex w-full items-center justify-between bg-white p-4 text-left transition hover:bg-[#f6fbfb]"
            >
              <div>
                <p className="text-[11px] font-[540] tracking-[0.08em] text-[#067577] uppercase">
                  Asisten Virtual
                </p>
                <p className="mt-0.5 text-[14px] font-[500] text-[#0f172a]">
                  Chat dengan Melinda
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-[#067577]" />
            </button>
          </div>
        </div>
      </PortalDialog>
    </>
  );
}
