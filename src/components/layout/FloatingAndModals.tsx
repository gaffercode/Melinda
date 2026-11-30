"use client";

import type React from "react";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { MorphingIcon } from "@/components/easyui";
import { DOCTORS } from "@/data/doctors";
import { HOSPITAL_BRANCHES, HOSPITAL_INFO, buildWhatsAppUrl } from "@/data/hospitals";
import { MCU_PACKAGES } from "@/data/mcu";
import { usePortal } from "./PortalProvider";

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
  const [selectedMcuSlug, setSelectedMcuSlug] = useState<string>(MCU_PACKAGES[0].slug);
  const [selectedHospitalSlug, setSelectedHospitalSlug] = useState<string>(
    HOSPITAL_BRANCHES[0].slug,
  );
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [visitDate, setVisitDate] = useState("2026-12-02");
  const [payerType, setPayerType] = useState<"Pribadi" | "Asuransi AdMedika" | "BPJS Kesehatan">(
    "Pribadi",
  );
  const [bookingReceipt, setBookingReceipt] = useState<string | null>(null);
  const [loginPhone, setLoginPhone] = useState("");
  const [loginSent, setLoginSent] = useState(false);

  const activeDoctor =
    DOCTORS.find((d) => d.slug === (booking.doctorSlug || selectedDoctorSlug)) ?? DOCTORS[0];
  const activeMcu =
    MCU_PACKAGES.find((m) => m.slug === (booking.mcuSlug || selectedMcuSlug)) ?? MCU_PACKAGES[0];

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setBookingReceipt(`MLD-2026-${randomNum}`);
  };

  const resetAndCloseBooking = () => {
    setBookingReceipt(null);
    closeBooking();
  };

  const waReceiptUrl = buildWhatsAppUrl(
    `Halo Admission RSIA Melinda DHAI Kediri, saya telah mengisi pendaftaran online (${bookingReceipt ?? "Reservasi Baru"}): Layanan ${booking.mode === "doctor" ? activeDoctor.name : activeMcu.title}, Nama Pasien: ${patientName || "-"}, Rencana Tanggal: ${visitDate}, Penjamin: ${payerType}. Mohon konfirmasi jadwal.`,
  );

  return (
    <>
      {/* FLOATING "Chat Admission" BUTTON */}
      <div className="fixed right-5 bottom-5 z-40">
        <button
          type="button"
          onClick={() => setCareModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-[#0b646b] px-4 py-2.5 text-[13px] font-[520] text-white shadow-[0_6px_20px_rgba(11,100,107,0.28)] transition hover:bg-[#0e7c86]"
        >
          <span className="h-2 w-2 rounded-full bg-[#4bb43a]" aria-hidden="true" />
          <span>Chat Admission</span>
        </button>
      </div>

      {/* MODAL 1: APPOINTMENT / PROGRAM BOOKING */}
      {booking.isOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#072a2e]/60 p-4 backdrop-blur-[2px]"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-[#d6e8e9] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#e5f1f2] pb-4">
              <div>
                <p className="melinda-eyebrow">
                  {booking.mode === "doctor"
                    ? "Pendaftaran Poliklinik"
                    : "Reservasi Layanan & Paket"}
                </p>
                <h3 id="booking-modal-title" className="melinda-h3 mt-1">
                  {bookingReceipt
                    ? "Pra-Registrasi Berhasil Tercatat"
                    : booking.mode === "doctor"
                      ? "Buat Janji Konsultasi Dokter"
                      : "Reservasi Paket & Layanan"}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Tutup"
                onClick={resetAndCloseBooking}
                className="rounded-lg p-1.5 text-[#6f88a7] hover:bg-[#eef7f7] hover:text-[#0b646b]"
              >
                <MorphingIcon active={true} from="menu" to="close" className="h-4 w-4" />
              </button>
            </div>

            {bookingReceipt ? (
              <div className="py-5 text-center">
                <p className="melinda-eyebrow text-[#039187]">Nomor Referensi</p>
                <p className="mt-1 text-2xl font-[520] text-[#0b646b]">{bookingReceipt}</p>
                <div className="mt-4 space-y-1.5 border border-[#d6e8e9] bg-[#f6fbfb] p-4 text-left text-[12.5px]">
                  <p>
                    <span className="text-[#6f88a7]">Layanan:</span>{" "}
                    <span className="font-[500] text-[#11393e]">
                      {booking.mode === "doctor" ? activeDoctor.name : activeMcu.title}
                    </span>
                  </p>
                  <p>
                    <span className="text-[#6f88a7]">Pasien:</span>{" "}
                    <span className="font-[500] text-[#11393e]">
                      {patientName || "Pasien Terdaftar"}
                    </span>
                  </p>
                  <p>
                    <span className="text-[#6f88a7]">Tanggal Rencana:</span>{" "}
                    <span className="font-[500] text-[#11393e]">{visitDate}</span>
                  </p>
                  <p>
                    <span className="text-[#6f88a7]">Penjamin:</span>{" "}
                    <span className="font-[500] text-[#11393e]">{payerType}</span>
                  </p>
                </div>
                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href={waReceiptUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="siloam-btn-gold inline-flex h-11 items-center justify-center px-3 text-[12.5px]"
                  >
                    Kirim ke WA Admission
                  </a>
                  <button
                    type="button"
                    onClick={resetAndCloseBooking}
                    className="siloam-btn-primary h-11 w-full text-[12.5px]"
                  >
                    Selesai
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConfirmBooking} className="mt-4 space-y-4">
                {booking.mode === "doctor" ? (
                  <div>
                    <label
                      htmlFor="booking-doctor"
                      className="block text-[12px] font-[500] text-[#11393e]"
                    >
                      Dokter Pilihan
                    </label>
                    <select
                      id="booking-doctor"
                      value={booking.doctorSlug || selectedDoctorSlug}
                      onChange={(e) => setSelectedDoctorSlug(e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#d6e8e9] bg-white px-3 text-[13.5px] text-[#11393e] focus:border-[#0e7c86] focus:outline-none"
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
                      className="block text-[12px] font-[500] text-[#11393e]"
                    >
                      Layanan / Program Pilihan
                    </label>
                    <select
                      id="booking-mcu"
                      value={booking.mcuSlug || selectedMcuSlug}
                      onChange={(e) => setSelectedMcuSlug(e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#d6e8e9] bg-white px-3 text-[13.5px] text-[#11393e] focus:border-[#0e7c86] focus:outline-none"
                    >
                      {MCU_PACKAGES.map((pkg) => (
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
                    className="block text-[12px] font-[500] text-[#11393e]"
                  >
                    Unit Layanan
                  </label>
                  <select
                    id="booking-hospital"
                    value={booking.hospitalSlug || selectedHospitalSlug}
                    onChange={(e) => setSelectedHospitalSlug(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-lg border border-[#d6e8e9] bg-white px-3 text-[13.5px] text-[#11393e] focus:border-[#0e7c86] focus:outline-none"
                  >
                    {HOSPITAL_BRANCHES.map((hosp) => (
                      <option key={hosp.slug} value={hosp.slug}>
                        {hosp.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-[12px] font-[500] text-[#11393e]"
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
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#d6e8e9] px-3 text-[13.5px] focus:border-[#0e7c86] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-[12px] font-[500] text-[#11393e]"
                    >
                      Nomor WhatsApp Aktif
                    </label>
                    <input
                      id="patient-phone"
                      type="tel"
                      required
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      placeholder="0812xxxxxxxx"
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#d6e8e9] px-3 text-[13.5px] focus:border-[#0e7c86] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="visit-date"
                      className="block text-[12px] font-[500] text-[#11393e]"
                    >
                      Tanggal Rencana Kunjungan
                    </label>
                    <input
                      id="visit-date"
                      type="date"
                      required
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#d6e8e9] px-3 text-[13.5px] focus:border-[#0e7c86] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="payer-type"
                      className="block text-[12px] font-[500] text-[#11393e]"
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
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#d6e8e9] bg-white px-3 text-[13.5px] focus:border-[#0e7c86] focus:outline-none"
                    >
                      <option value="Pribadi">Umum / Pribadi</option>
                      <option value="Asuransi AdMedika">Asuransi AdMedika</option>
                      <option value="BPJS Kesehatan">BPJS Kesehatan (JKN)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="siloam-btn-gold flex h-11 w-full items-center justify-center gap-2 text-[13px]"
                >
                  <span>Konfirmasi Pendaftaran</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      ) : null}

      {/* MODAL 2: PENDAFTARAN ONLINE */}
      {isLoginOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#072a2e]/60 p-4 backdrop-blur-[2px]"
        >
          <div className="w-full max-w-md rounded-xl border border-[#d6e8e9] bg-white p-6 shadow-2xl">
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
                onClick={() => {
                  setLoginSent(false);
                  setLoginOpen(false);
                }}
                className="rounded-lg p-1.5 text-[#6f88a7] hover:bg-[#eef7f7]"
              >
                <MorphingIcon active={true} from="menu" to="close" className="h-4 w-4" />
              </button>
            </div>

            {loginSent ? (
              <div className="py-5 text-center">
                <p className="melinda-h3 text-[#0b646b]">Permintaan Siap Dikirim</p>
                <p className="melinda-caption mt-2">
                  Lanjutkan ke WhatsApp Admission ({HOSPITAL_INFO.whatsappDisplay}) dengan nomor <strong>{loginPhone}</strong> untuk konfirmasi jam praktik dokter atau layanan Hay Melinda.
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `Halo Admission RSIA Melinda DHAI Kediri, mohon informasi pendaftaran atas nomor kontak ${loginPhone}.`,
                  )}
                  target="_blank"
                  rel="noreferrer noopener"
                  onClick={() => {
                    setLoginSent(false);
                    setLoginOpen(false);
                  }}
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
                    className="block text-[12px] font-[500] text-[#11393e]"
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
                    className="mt-1.5 h-11 w-full rounded-lg border border-[#d6e8e9] px-3.5 text-[13.5px] focus:border-[#0e7c86] focus:outline-none"
                  />
                </div>
                <button type="submit" className="siloam-btn-primary h-11 w-full text-[13px]">
                  Lanjut ke Admission
                </button>
              </form>
            )}
          </div>
        </div>
      ) : null}

      {/* MODAL 3: CHAT ADMISSION & IGD 24 JAM */}
      {isCareModalOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="care-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#072a2e]/60 p-4 backdrop-blur-[2px]"
        >
          <div className="w-full max-w-md rounded-xl border border-[#d6e8e9] bg-white p-6 shadow-2xl">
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
                className="rounded-lg p-1.5 text-[#6f88a7] hover:bg-[#eef7f7]"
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
                  <p className="mt-0.5 text-[15px] font-[520] text-[#11393e]">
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
                  <p className="text-[11px] font-[540] tracking-[0.08em] text-[#0e7c86] uppercase">
                    WhatsApp Admission
                  </p>
                  <p className="mt-0.5 text-[14px] font-[500] text-[#11393e]">
                    {HOSPITAL_INFO.whatsappDisplay}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#0e7c86]" />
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
                  <p className="text-[11px] font-[540] tracking-[0.08em] text-[#ee6225] uppercase">
                    Pendaftaran Poliklinik
                  </p>
                  <p className="mt-0.5 text-[14px] font-[500] text-[#11393e]">
                    Pilih Dokter &amp; Jadwal Kunjungan
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#ee6225]" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
