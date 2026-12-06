"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatedTabs, ExpandableSearch } from "@/components/easyui";
import {
  DOCTORS,
  PRACTICE_DAYS,
  SCHEDULE_DISCLAIMER,
  SPECIALTY_FILTERS,
  type DoctorRecord,
  type PracticeDay,
} from "@/data/doctors";
import { HOSPITAL_BRANCHES, HOSPITAL_INFO, buildWhatsAppUrl } from "@/data/hospitals";
import { CENTERS_OF_EXCELLENCE } from "@/data/coe";
import { DoctorCard } from "./DoctorCard";
import { POLI_EDITORIAL_META } from "./PoliSilhouette";

function matchesCoe(doc: DoctorRecord, selectedCoe: string): boolean {
  if (selectedCoe === "all") return true;
  if (selectedCoe === "ibu-dan-anak") {
    return (
      doc.coeSlug === "ibu-dan-anak" ||
      doc.poli === "OBGYN" ||
      doc.poli === "Anestesi" ||
      doc.poli === "Anak" ||
      doc.poli === "Laktasi"
    );
  }
  if (selectedCoe === "diagnostik-nipt") {
    return (
      doc.coeSlug === "diagnostik-nipt" ||
      doc.poli === "OBGYN" ||
      doc.poli === "Penyakit Dalam"
    );
  }
  return doc.coeSlug === selectedCoe;
}

function matchesCriteria(
  doc: DoctorRecord,
  opts: {
    queryLower: string;
    specialty: string;
    hospital: string;
    coe: string;
    day: PracticeDay | "Semua Hari";
  },
): boolean {
  if (opts.queryLower) {
    const hay =
      `${doc.name} ${doc.poli} ${doc.specialty} ${doc.subSpecialty} ${doc.scheduleSummary} ${doc.clinicalFocus.join(" ")}`.toLowerCase();
    if (!hay.includes(opts.queryLower)) return false;
  }
  if (opts.specialty !== SPECIALTY_FILTERS[0] && doc.specialty !== opts.specialty) {
    return false;
  }
  if (!matchesCoe(doc, opts.coe)) return false;
  if (opts.hospital !== "all") {
    const practicesAtUnit =
      doc.primaryHospitalSlug === opts.hospital ||
      doc.schedules.some((s) => s.hospitalSlug === opts.hospital);
    if (!practicesAtUnit) return false;
  }
  if (opts.day !== "Semua Hari") {
    if (!doc.schedules.some((s) => s.day === opts.day)) return false;
  }
  return true;
}

function EditorialChapterDivider({
  num,
  title,
  countLabel,
}: {
  num: string;
  title: string;
  countLabel: string;
}) {
  return (
    <div className="mb-6">
      <div aria-hidden="true" className="melinda-editorial-rule" />
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <span className="text-[12px] font-[540] tabular-nums tracking-[0.1em] text-[var(--text-accent)]">
            {num}
          </span>
          <h2 className="melinda-h2">{title}</h2>
        </div>
        <span className="melinda-caption shrink-0">{countLabel}</span>
      </div>
    </div>
  );
}

export function DoctorDirectoryClient({
  initialQuery = "",
  initialSpecialty = SPECIALTY_FILTERS[0],
  initialHospital = "all",
  initialCoe = "all",
}: {
  initialQuery?: string;
  initialSpecialty?: string;
  initialHospital?: string;
  initialCoe?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [specialty, setSpecialty] = useState(initialSpecialty);
  const [hospital, setHospital] = useState(initialHospital);
  const [coe, setCoe] = useState(initialCoe);
  const [day, setDay] = useState<PracticeDay | "Semua Hari">("Semua Hari");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const spesialis = params.get("spesialis");
    const rs = params.get("rs");
    const coeParam = params.get("coe");
    if (q) setQuery(q);
    if (spesialis) setSpecialty(spesialis);
    if (rs) setHospital(rs);
    if (coeParam) setCoe(coeParam);
  }, []);

  const queryLower = query.trim().toLowerCase();

  const filteredDoctors = useMemo(
    () =>
      DOCTORS.filter((doc) =>
        matchesCriteria(doc, { queryLower, specialty, hospital, coe, day }),
      ),
    [queryLower, specialty, hospital, coe, day],
  );

  const dayCounts = useMemo(() => {
    const pool = DOCTORS.filter((doc) =>
      matchesCriteria(doc, { queryLower, specialty, hospital, coe, day: "Semua Hari" }),
    );
    return {
      "Semua Hari": pool.length,
      Senin: pool.filter((d) => d.schedules.some((s) => s.day === "Senin")).length,
      Selasa: pool.filter((d) => d.schedules.some((s) => s.day === "Selasa")).length,
      Rabu: pool.filter((d) => d.schedules.some((s) => s.day === "Rabu")).length,
      Kamis: pool.filter((d) => d.schedules.some((s) => s.day === "Kamis")).length,
      Jumat: pool.filter((d) => d.schedules.some((s) => s.day === "Jumat")).length,
      Sabtu: pool.filter((d) => d.schedules.some((s) => s.day === "Sabtu")).length,
      Minggu: pool.filter((d) => d.schedules.some((s) => s.day === "Minggu")).length,
    } satisfies Record<PracticeDay | "Semua Hari", number>;
  }, [queryLower, specialty, hospital, coe]);

  const hasActiveFilters =
    query.trim() !== "" ||
    specialty !== SPECIALTY_FILTERS[0] ||
    hospital !== "all" ||
    coe !== "all" ||
    day !== "Semua Hari";

  const resetFilters = () => {
    setQuery("");
    setSpecialty(SPECIALTY_FILTERS[0]);
    setHospital("all");
    setCoe("all");
    setDay("Semua Hari");
  };

  const activeHospitalLabel = useMemo(
    () => HOSPITAL_BRANCHES.find((h) => h.slug === hospital)?.shortName,
    [hospital],
  );

  const activeCoeObj = useMemo(
    () => CENTERS_OF_EXCELLENCE.find((c) => c.slug === coe),
    [coe],
  );

  const obgynDoctors = useMemo(() => DOCTORS.filter((d) => d.poli === "OBGYN"), []);
  const multiSpecialistDoctors = useMemo(
    () =>
      DOCTORS.filter(
        (d) =>
          d.poli === "Anak" ||
          d.poli === "Penyakit Dalam" ||
          d.poli === "Laktasi" ||
          d.poli === "Anestesi",
      ),
    [],
  );
  const generalDoctors = useMemo(() => DOCTORS.filter((d) => d.poli === "Umum"), []);
  const igdDoctors = useMemo(() => DOCTORS.filter((d) => d.poli === "IGD"), []);

  const waAssistUrl = buildWhatsAppUrl(
    "Halo Admission RSIA Melinda DHAI Kediri, mohon bantuan informasi jadwal praktik dokter spesialis.",
  );

  const poliTabs = useMemo(
    () => [
      { id: SPECIALTY_FILTERS[0], label: "Semua Poli", badge: DOCTORS.length },
      ...POLI_EDITORIAL_META.map((item) => ({
        id: item.specialtyFilter,
        label: item.shortLabel,
      })),
    ],
    [],
  );

  return (
    <div>
      {/* EasyUI AnimatedTabs Poli Selector + ExpandableSearch & Day Filter */}
      <section aria-label="Filter poliklinik dan hari praktik">
        <AnimatedTabs
          variant="underline"
          renderContent={false}
          ariaLabel="Filter poliklinik RSIA Melinda"
          activeTab={specialty}
          onChange={setSpecialty}
          tabs={poliTabs}
        />

        <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <ExpandableSearch
            value={query}
            onChange={setQuery}
            placeholder="Cari nama dokter, OBGYN, ERACS, Anak..."
            ariaLabel="Cari nama dokter atau poliklinik"
            className="w-full lg:max-w-sm"
          />

          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
            {(["Semua Hari", ...PRACTICE_DAYS] as const).map((item) => {
              const isSelected = day === item;
              const isWeekend = item === "Sabtu" || item === "Minggu";
              const count = dayCounts[item];
              const isEmpty = count === 0 && !isSelected;

              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setDay(item)}
                  aria-pressed={isSelected}
                  className={`cursor-pointer rounded-full px-2.5 py-1 text-[12px] transition-colors focus-visible:outline-none ${
                    isSelected
                      ? "bg-[#067577] font-[500] text-white"
                      : isEmpty
                        ? "font-[400] text-[var(--text-muted)] hover:text-[var(--primary-ink)]"
                        : isWeekend
                          ? "font-[460] text-[#b8501c] hover:bg-[#fff7ed]"
                          : "font-[420] text-[#526075] hover:bg-[#eef7f7] hover:text-[#067577]"
                  }`}
                >
                  {item === "Semua Hari" ? "Semua" : item.slice(0, 3)}
                </button>
              );
            })}

            {hasActiveFilters ? (
              <button
                type="button"
                onClick={resetFilters}
                className="ml-2 cursor-pointer text-[12px] font-[500] text-[var(--text-accent)] hover:underline"
              >
                Reset
              </button>
            ) : null}
          </div>
        </div>

        {activeCoeObj || activeHospitalLabel ? (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px]">
            {activeCoeObj ? (
              <button
                type="button"
                onClick={() => setCoe("all")}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#cfe5e7] bg-[#f2fafa] px-3 py-0.5 font-[460] text-[#067577] hover:bg-[#e4f4f5]"
              >
                <span>Unit: {activeCoeObj.shortName}</span>
                <span aria-hidden="true">×</span>
              </button>
            ) : null}
            {activeHospitalLabel ? (
              <button
                type="button"
                onClick={() => setHospital("all")}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#cfe5e7] bg-[#f2fafa] px-3 py-0.5 font-[460] text-[#067577] hover:bg-[#e4f4f5]"
              >
                <span>Lokasi: {activeHospitalLabel}</span>
                <span aria-hidden="true">×</span>
              </button>
            ) : null}
          </div>
        ) : null}
      </section>

      {/* Clinician Roster */}
      {filteredDoctors.length === 0 ? (
        <div className="motion-filter-results motion-item-enter mt-8 border-t border-[#e2efef] py-14 text-center">
          <p className="melinda-h3">Jadwal dokter tidak ditemukan untuk filter ini</p>
          <p className="melinda-body mt-1.5">
            Pilih hari praktik lain atau tampilkan kembali seluruh {DOCTORS.length} dokter kami.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex h-9 cursor-pointer items-center rounded-lg bg-[#067577] px-4 text-[12.5px] font-[500] text-white hover:bg-[#055f61]"
            >
              Tampilkan Semua Dokter
            </button>
            <a
              href={waAssistUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="text-[12.5px] font-[500] text-[#067577] hover:underline"
            >
              Tanya WA Admission ({HOSPITAL_INFO.whatsappDisplay}) →
            </a>
          </div>
        </div>
      ) : hasActiveFilters ? (
        <div className="motion-filter-results mt-8">
          <div className="mb-5 flex items-baseline justify-between gap-2">
            <p className="melinda-caption" aria-live="polite">
              Menampilkan <span className="font-[520] text-[#067577]">{filteredDoctors.length}</span>{" "}
              dari {DOCTORS.length} dokter &amp; klinisi
            </p>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredDoctors.map((doc, idx) => (
              <DoctorCard key={doc.slug} doctor={doc} motionOnEntry priority={idx === 0} />
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-10 space-y-14 sm:mt-12 sm:space-y-16">
          <section aria-label="Kebidanan dan Kandungan">
            <EditorialChapterDivider
              num="01"
              title="Kebidanan & Kandungan"
              countLabel={`${obgynDoctors.length} Dokter`}
            />
            <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
              {obgynDoctors.map((doc, idx) => (
                <DoctorCard key={doc.slug} doctor={doc} priority={idx === 0} />
              ))}
            </div>
          </section>

          <section aria-label="Anak, Penyakit Dalam, Laktasi, dan Anestesi">
            <EditorialChapterDivider
              num="02"
              title="Anak, Penyakit Dalam, Laktasi & Anestesi"
              countLabel={`${multiSpecialistDoctors.length} Klinisi`}
            />
            <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
              {multiSpecialistDoctors.map((doc) => (
                <DoctorCard key={doc.slug} doctor={doc} variant="editorial-wide" />
              ))}
            </div>
          </section>

          <section aria-label="Poliklinik Umum dan IGD 24 Jam">
            <EditorialChapterDivider
              num="03"
              title="Poliklinik Umum & IGD 24 Jam"
              countLabel={`${generalDoctors.length + igdDoctors.length} Dokter`}
            />
            <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
              {generalDoctors.map((doc) => (
                <DoctorCard key={doc.slug} doctor={doc} />
              ))}
            </div>
            {igdDoctors.length > 0 ? (
              <div className="mt-8 space-y-5">
                {igdDoctors.map((doc) => (
                  <DoctorCard key={doc.slug} doctor={doc} variant="igd-spread" />
                ))}
              </div>
            ) : null}
          </section>
        </div>
      )}

      <p className="melinda-meta mt-12 border-t border-[#eaf2f3] pt-4 leading-[1.6]">
        {SCHEDULE_DISCLAIMER}
      </p>
    </div>
  );
}
