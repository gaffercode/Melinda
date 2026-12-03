"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MagneticButton, MorphingIcon } from "@/components/easyui";
import { HOSPITAL_INFO } from "@/data/hospitals";
import { usePortal } from "@/components/layout/PortalProvider";
import { PortalDialog } from "@/components/layout/PortalDialog";
import {
  computeMaternalScreening,
  type DiastolicBpRange,
  type MaternalScreeningResult,
  type MaternalStage,
  type WarningSymptom,
} from "@/components/home/sections/home-data";

const DIASTOLIC_OPTIONS: ReadonlyArray<{ value: DiastolicBpRange; label: string }> = [
  { value: "<80", label: "< 80 mmHg (Normal)" },
  { value: "80-89", label: "80 – 89 mmHg (Pantau)" },
  { value: "90-109", label: "90 – 109 mmHg (Evaluasi)" },
  { value: ">=110", label: "≥ 110 mmHg (Segera IGD)" },
];

export function MaternalCalculatorSection() {
  const { setLoginOpen } = usePortal();

  // Educational Maternal-Child Calculator State (Non-Diagnostic per R3 boundary)
  const [maternalStage, setMaternalStage] = useState<MaternalStage | "">("");
  const [warningSymptom, setWarningSymptom] = useState<WarningSymptom | "">("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [gestationWindow, setGestationWindow] = useState("");
  const [systolicBp, setSystolicBp] = useState("");
  const [diastolicBp, setDiastolicBp] = useState<DiastolicBpRange>("");
  const [calcResult, setCalcResult] = useState<MaternalScreeningResult | null>(null);
  const [calcModalOpen, setCalcModalOpen] = useState(false);
  // Inputs snapshot of the last click that produced no result; the hint hides itself once any input changes.
  const [rejectedInputsKey, setRejectedInputsKey] = useState<string | null>(null);

  const isCalcFormComplete =
    maternalStage !== "" &&
    warningSymptom !== "" &&
    weight.trim() !== "" &&
    height.trim() !== "" &&
    gestationWindow !== "" &&
    systolicBp !== "" &&
    diastolicBp !== "";

  const inputsKey = [
    maternalStage,
    warningSymptom,
    weight,
    height,
    gestationWindow,
    systolicBp,
    diastolicBp,
  ].join("|");

  const handleCalculateMaternalScreening = () => {
    if (!isCalcFormComplete) return;
    const result = computeMaternalScreening({
      maternalStage,
      warningSymptom,
      weight,
      height,
      gestationWindow,
      systolicBp,
      diastolicBp,
    });
    if (!result) {
      setRejectedInputsKey(inputsKey);
      return;
    }
    setRejectedInputsKey(null);
    setCalcResult(result);
    setCalcModalOpen(true);
  };

  return (
    <>
      <section
        id="healthCalculator"
        className="bg-gradient-to-br from-[#d74e15] via-[#f97316] to-[#f47840] py-16 text-[#fdf8f0]"
      >
        <div className="siloam-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div
            data-calc-card
            className="order-2 overflow-hidden rounded-xl bg-white text-[#525c73] shadow-[0_22px_50px_-14px_rgba(92,26,3,0.3)] lg:order-1 lg:col-span-7"
          >
            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#edf4f5] pb-4">
                <div>
                  <h3 className="melinda-h3">Cek Panduan Trimester &amp; Gizi Ibu</h3>
                  <p className="melinda-caption mt-0.5">
                    Isi data singkat di bawah untuk melihat ringkasan panduan harian.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMaternalStage("Hamil");
                      setWarningSymptom("N");
                      setGestationWindow("t2");
                      setWeight("58");
                      setHeight("160");
                      setSystolicBp("<120");
                      setDiastolicBp("<80");
                    }}
                    className="rounded-full border border-[#e2e8f0] bg-[#f8fcfc] px-2.5 py-1 text-[10.5px] font-[520] text-[#067577] transition hover:border-[#078d8f] hover:bg-[#eef7f7]"
                  >
                    Isi Contoh
                  </button>
                  <span className="rounded-full bg-[#fff7ed] px-2.5 py-1 text-[10.5px] font-[520] text-[var(--text-accent)]">
                    Edukatif · Non-Diagnostik
                  </span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p id="calc-maternal-stage-label" className="text-[12px] font-[500] text-[#0f172a]">
                    Fase Ibu Saat Ini
                  </p>
                  <fieldset
                    aria-labelledby="calc-maternal-stage-label"
                    className="m-0 mt-1.5 grid grid-cols-2 gap-1.5 rounded-lg border-0 bg-[#f3f8f8] p-1 ring-1 ring-[#e5eff0]"
                  >
                    {(
                      [
                        { v: "Hamil" as const, label: "Sedang Hamil" },
                        { v: "PromilNifas" as const, label: "Promil / Nifas" },
                      ]
                    ).map((g) => {
                      const active = maternalStage === g.v;
                      return (
                        <button
                          key={g.v}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setMaternalStage(g.v)}
                          className={`h-8.5 rounded-md text-xs font-[520] transition ${
                            active
                              ? "bg-[#067577] text-white"
                              : "text-[#525c73] hover:text-[#067577]"
                          }`}
                        >
                          {g.label}
                        </button>
                      );
                    })}
                  </fieldset>
                </div>

                <div>
                  <p id="calc-warning-label" className="text-[12px] font-[500] text-[#0f172a]">
                    Tanda Waspada (Flek / Pusing Berat)?
                  </p>
                  <fieldset
                    aria-labelledby="calc-warning-label"
                    className="m-0 mt-1.5 grid grid-cols-2 gap-1.5 rounded-lg border-0 bg-[#f3f8f8] p-1 ring-1 ring-[#e5eff0]"
                  >
                    {(
                      [
                        { v: "N" as const, label: "Tidak Ada" },
                        { v: "Y" as const, label: "Ada Keluhan" },
                      ]
                    ).map((s) => {
                      const active = warningSymptom === s.v;
                      return (
                        <button
                          key={s.v}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setWarningSymptom(s.v)}
                          className={`h-8.5 rounded-md text-xs font-[520] transition ${
                            active
                              ? s.v === "Y"
                                ? "bg-[var(--text-accent)] text-white"
                                : "bg-[#067577] text-white"
                              : "text-[#525c73] hover:text-[#067577]"
                          }`}
                        >
                          {s.label}
                        </button>
                      );
                    })}
                  </fieldset>
                </div>
              </div>

              <div className="mt-4">
                <p id="calc-gestation-label" className="text-[12px] font-[500] text-[#0f172a]">
                  Usia Kehamilan / Tahap Saat Ini
                </p>
                <fieldset
                  aria-labelledby="calc-gestation-label"
                  className="m-0 mt-1.5 grid grid-cols-2 gap-2 border-0 p-0 sm:grid-cols-3"
                >
                  {(
                    [
                      { v: "promil", label: "Pra-Hamil", sub: "Program Hamil" },
                      { v: "t1", label: "Trimester 1", sub: "1 – 13 Minggu" },
                      { v: "t2", label: "Trimester 2", sub: "14 – 27 Minggu" },
                      { v: "t3_tdap", label: "Trimester 3 Awal", sub: "28 – 36 Minggu" },
                      { v: "t3_term", label: "Trimester 3 Akhir", sub: "37 – 40+ Minggu" },
                      { v: "nifas", label: "Masa Nifas", sub: "Menyusui & ASI" },
                    ] as const
                  ).map((stage) => {
                    const active = gestationWindow === stage.v;
                    return (
                      <button
                        key={stage.v}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setGestationWindow(stage.v)}
                        className={`flex flex-col items-start rounded-lg px-3 py-2 text-left transition ${
                          active
                            ? "bg-[#eef8f8] ring-1.5 ring-[#078d8f]"
                            : "bg-[#f7fafb] ring-1 ring-[#e2e8f0] hover:bg-[#f0f6f8]"
                        }`}
                      >
                        <span
                          className={`text-xs font-[520] ${
                            active ? "text-[#067577]" : "text-[#0f172a]"
                          }`}
                        >
                          {stage.label}
                        </span>
                        <span className="text-[10.5px] text-[#64748b]">{stage.sub}</span>
                      </button>
                    );
                  })}
                </fieldset>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label htmlFor="calc-weight" className="block text-[12px] font-[500] text-[#0f172a]">
                    {maternalStage === "PromilNifas" ? "Berat Badan Saat Ini (kg)" : "Berat Badan Sebelum Hamil (kg)"}
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="calc-weight"
                      aria-describedby="calc-weight-help"
                      type="number"
                      min="30"
                      max="200"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      placeholder="58"
                      className="h-10 w-full rounded-lg border border-[#dce9ea] bg-[#f9fcfc] px-3 pr-9 text-base font-[460] text-[#0f172a] placeholder:text-[var(--text-muted)] focus:border-[#078d8f] focus:bg-white focus:outline-none sm:text-xs"
                    />
                    <span className="absolute top-1/2 right-3 -translate-y-1/2 text-[11px] text-[#64748b]">
                      kg
                    </span>
                  </div>
                  <p id="calc-weight-help" className="melinda-caption mt-1">
                    Masa promil atau nifas: isi berat badan saat ini.
                  </p>
                </div>

                <div>
                  <label htmlFor="calc-height" className="block text-[12px] font-[500] text-[#0f172a]">
                    Tinggi Badan Ibu
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="calc-height"
                      type="number"
                      min="120"
                      max="210"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      placeholder="160"
                      className="h-10 w-full rounded-lg border border-[#dce9ea] bg-[#f9fcfc] px-3 pr-9 text-base font-[460] text-[#0f172a] placeholder:text-[var(--text-muted)] focus:border-[#078d8f] focus:bg-white focus:outline-none sm:text-xs"
                    />
                    <span className="absolute top-1/2 right-3 -translate-y-1/2 text-[11px] text-[#64748b]">
                      cm
                    </span>
                  </div>
                </div>

                <div>
                  <label htmlFor="calc-bp" className="block text-[12px] font-[500] text-[#0f172a]">
                    Tekanan Darah Sistolik
                  </label>
                  <select
                    id="calc-bp"
                    value={systolicBp}
                    onChange={(e) => setSystolicBp(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#dce9ea] bg-[#f9fcfc] px-3 text-base font-[460] text-[#0f172a] focus:border-[#078d8f] focus:bg-white focus:outline-none sm:text-xs"
                  >
                    <option value="">Pilih Rentang</option>
                    <option value="<120">&lt; 120 mmHg (Normal)</option>
                    <option value="120-139">120 – 139 mmHg (Pantau)</option>
                    <option value="140-159">140 – 159 mmHg (Evaluasi)</option>
                    <option value=">=160">≥ 160 mmHg (Segera IGD)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="calc-diastolic" className="block text-[12px] font-[500] text-[#0f172a]">
                    Tekanan Darah Diastolik
                  </label>
                  <select
                    id="calc-diastolic"
                    value={diastolicBp}
                    onChange={(e) =>
                      setDiastolicBp(
                        DIASTOLIC_OPTIONS.find((o) => o.value === e.target.value)?.value ?? "",
                      )
                    }
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#dce9ea] bg-[#f9fcfc] px-3 text-base font-[460] text-[#0f172a] focus:border-[#078d8f] focus:bg-white focus:outline-none sm:text-xs"
                  >
                    <option value="">Pilih Rentang</option>
                    {DIASTOLIC_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <MagneticButton
                  disabled={!isCalcFormComplete}
                  onClick={handleCalculateMaternalScreening}
                  className={`flex h-11 w-full items-center justify-center gap-2 rounded-lg px-5 text-[13px] font-[520] transition ${
                    isCalcFormComplete
                      ? "bg-[#067577] text-white hover:bg-[#055f61]"
                      : "cursor-not-allowed bg-[#edf3f4] text-[#8b98a9]"
                  }`}
                >
                  <span>Lihat Ringkasan Panduan Kehamilan</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
                {rejectedInputsKey === inputsKey ? (
                  <p role="alert" className="melinda-caption mt-2 text-[var(--text-accent)]">
                    Periksa kembali berat badan (30–200 kg) dan tinggi badan (120–210 cm).
                  </p>
                ) : null}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e7f1f2] bg-[#f4fafa] px-6 py-3.5 text-[12.5px] sm:px-7">
              <span className="text-[#525c73]">
                Ingin cek <strong className="font-[540] text-[#067577]">USG 4D</strong> atau{" "}
                <strong className="font-[540] text-[#067577]">M-NIPT</strong> bersama dokter?
              </span>
              <Link
                href="/mcu/paket/skrining-genetik-m-nipt-hpv"
                className="inline-flex items-center gap-1.5 font-[520] text-[var(--text-accent)] transition hover:text-[#c94a14]"
              >
                <span>Layanan Skrining Kehamilan</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <p className="melinda-eyebrow text-[#fdf8f0]/90">Kalkulator Ibu &amp; Anak</p>
            <h2 className="melinda-h2 mt-2 text-[#fdf8f0]">
              <span className="melinda-mask">
                <span>Panduan Edukasi Kehamilan</span>
              </span>
            </h2>
            <p className="melinda-body mt-2.5 text-[#fdf8f0]/90">
              Gunakan ringkasan trimester untuk menyiapkan pertanyaan saat kontrol, termasuk waktu pemeriksaan dan persiapan persalinan.
            </p>

            <div className="mt-6 divide-y divide-white/20 border-y border-white/20">
              {(
                [
                  {
                    step: "01",
                    window: "Trimester 1 · Minggu 1–13",
                    detail: "Diskusikan pemeriksaan awal kehamilan dan pilihan skrining dengan dokter.",
                  },
                  {
                    step: "02",
                    window: "Trimester 2 · Minggu 14–27",
                    detail: "Tanyakan pemantauan pertumbuhan janin dan pemeriksaan yang sesuai saat kunjungan.",
                  },
                  {
                    step: "03",
                    window: "Trimester 3 · Minggu 28–40+",
                    detail: "Bicarakan rencana persalinan, persiapan menyusui, dan pemeriksaan menjelang kelahiran.",
                  },
                ] as const
              ).map((m) => (
                <div key={m.step} data-calc-step className="flex items-start gap-3.5 py-3.5">
                  <span className="mt-0.5 text-[11px] font-[540] tabular-nums tracking-[0.1em] text-[#fdf8f0]/90">
                    {m.step}
                  </span>
                  <div>
                    <p className="text-[12.5px] font-[540] text-[#fdf8f0]">{m.window}</p>
                    <p className="mt-0.5 text-[12.5px] leading-[1.58] text-[#fdf8f0]/85">{m.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div
              data-calc-step
              className="mt-5 border-l-2 border-white/60 bg-white/12 p-3.5 text-[12px] leading-[1.58] text-[#fdf8f0]/90"
            >
              <strong className="font-[560] text-[#fdf8f0]">Catatan Non-Diagnostik:</strong>{" "}
              Alat ini untuk edukasi umum dan bukan pengganti pemeriksaan dokter. Bila muncul tanda bahaya kehamilan, segera ke{" "}
              <a
                href={HOSPITAL_INFO.admissionTelHref}
                className="font-[540] text-[#fdf8f0] underline underline-offset-2"
              >
                IGD 24 Jam ({HOSPITAL_INFO.admissionPhone})
              </a>
              .
            </div>
          </div>
        </div>
      </section>

      {/* MODAL: EDUCATIONAL MATERNAL CALCULATOR RESULT (NON-DIAGNOSTIC) */}
      {calcResult ? (
        <PortalDialog open={calcModalOpen} titleId="calculator-result-title" onClose={() => setCalcModalOpen(false)}>
          <div className="max-w-md rounded-xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#e5f1f2] pb-3">
              <h3 id="calculator-result-title" className="melinda-h3">Ringkasan Panduan Kehamilan</h3>
              <button
                type="button"
                aria-label="Tutup"
                onClick={() => setCalcModalOpen(false)}
                className="rounded-lg p-1.5 text-[#64748b] hover:bg-[#eef7f7]"
              >
                <MorphingIcon active={true} from="menu" to="close" className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 rounded-lg bg-[#f7fafb] p-4 text-center">
              <p className="melinda-meta">Status Panduan Edukatif</p>
              <p
                className={`mt-1 text-lg font-[540] ${
                  calcResult.badge === "Segera Evaluasi Medis / IGD"
                    ? "text-[#e30000]"
                    : calcResult.badge === "Anjuran Konsultasi Poli"
                      ? "text-[#b86e00]"
                      : "text-[#4bb43a]"
                }`}
              >
                {calcResult.badge}
              </p>
              <p className="melinda-caption mt-1">
                {calcResult.bmi !== null
                  ? `Indeks Massa Tubuh (IMT): ${calcResult.bmi} kg/m²`
                  : "IMT tidak dihitung: berat atau tinggi badan di luar rentang 30–200 kg / 120–210 cm."}
              </p>
            </div>
            <p className="melinda-caption mt-4 font-[500] text-[#067577]">
              {calcResult.milestoneNote}
            </p>
            <p className="melinda-caption mt-2 text-[#525c73]">{calcResult.actionNote}</p>
            <p className="melinda-meta mt-3 rounded-lg bg-[#f6fbfb] p-2.5">
              Catatan Non-Diagnostik: Hasil ini bersifat edukasi umum dan tidak menggantikan pemeriksaan dokter.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setCalcModalOpen(false);
                  setLoginOpen(false);
                }}
                className="rounded-lg border border-[#e2e8f0] py-2.5 text-[12.5px] font-[500] text-[#525c73]"
              >
                Hitung Ulang
              </button>
              <Link
                href="/cari-dokter"
                onClick={() => setCalcModalOpen(false)}
                className="siloam-btn-gold flex items-center justify-center py-2.5 text-[12.5px]"
              >
                Jadwal Dokter
              </Link>
            </div>
          </div>
        </PortalDialog>
      ) : null}
    </>
  );
}
