"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/easyui";
import { PRACTICE_DAYS, type DoctorRecord } from "@/data/doctors";
import { HOSPITAL_INFO } from "@/data/hospitals";
import { usePortal } from "@/components/layout/PortalProvider";
import { PoliSilhouette, getPoliMeta } from "./PoliSilhouette";

interface GroupedScheduleRow {
  key: string;
  dayLabel: string;
  specialTag?: string;
  hoursLabel: string;
}

function groupDoctorSchedules(doctor: DoctorRecord): GroupedScheduleRow[] {
  const slots = doctor.schedules;
  if (slots.length === 0) return [];

  const firstHours = slots[0].hours;
  const coversAllSevenDays =
    PRACTICE_DAYS.every((d) => slots.some((s) => s.day === d)) &&
    slots.every((s) => s.hours === firstHours);

  if (coversAllSevenDays) {
    const isIgdShift = doctor.poli === "IGD" || firstHours.toLowerCase().includes("igd");
    return [
      {
        key: "all-week",
        dayLabel: "Senin – Minggu",
        hoursLabel: isIgdShift ? "Siaga 24 Jam (Shift IGD)" : firstHours,
      },
    ];
  }

  const groups = new Map<
    string,
    { days: string[]; specialTag?: string; hoursLabel: string }
  >();

  for (const slot of slots) {
    const specialTag = slot.mode === "Private Clinic" ? "Private" : undefined;

    const groupKey = `${slot.hours}__${slot.mode}__${specialTag ?? ""}`;
    const existing = groups.get(groupKey);
    if (existing) {
      if (!existing.days.includes(slot.day)) {
        existing.days.push(slot.day);
      }
    } else {
      groups.set(groupKey, {
        days: [slot.day],
        specialTag,
        hoursLabel: slot.hours,
      });
    }
  }

  return Array.from(groups.entries()).map(([key, group]) => {
    const dayLabel =
      group.days.length === 1
        ? group.days[0]
        : group.days.length === 2
          ? `${group.days[0]} & ${group.days[1]}`
          : group.days.join(", ");

    return {
      key,
      dayLabel,
      specialTag: group.specialTag,
      hoursLabel: group.hoursLabel,
    };
  });
}

function getStatusDotColor(doctor: DoctorRecord): string {
  if (doctor.poli === "IGD") return "bg-[#f97316]";
  if (doctor.verificationStatus === "kb_verified") return "bg-[#059669]";
  if (doctor.verificationStatus === "sk_verified") return "bg-[#078d8f]";
  return "bg-[#d97706]";
}

export function DoctorCard({
  doctor,
  variant = "card",
  motionOnEntry = false,
  priority = false,
}: {
  doctor: DoctorRecord;
  variant?: "card" | "editorial-wide" | "igd-spread";
  motionOnEntry?: boolean;
  priority?: boolean;
}) {
  const { openDoctorBooking } = usePortal();
  const scheduleRows = groupDoctorSchedules(doctor);
  const poliMeta = getPoliMeta(doctor.poli);
  const statusDot = getStatusDotColor(doctor);

  if (variant === "igd-spread") {
    return (
      <article className="group relative overflow-hidden border-t border-[#e8dcd5] bg-gradient-to-r from-[#fffaf7] via-white to-white px-5 py-6 transition-colors duration-300 hover:bg-[#fffcfa] sm:px-7 sm:py-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-[#ea580c] via-[#f97316] to-[#f59e0b] opacity-0 transition-opacity group-hover:opacity-100"
        />

        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4 sm:gap-5">
            {doctor.photo ? (
              <div className="h-[84px] w-[70px] shrink-0 overflow-hidden rounded-xl bg-[#fff7ed]">
                <img
                  src={doctor.photo}
                  alt={doctor.name}
                  width={400}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full scale-[1.08] object-cover object-[50%_14%]"
                />
              </div>
            ) : null}

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-[520] tracking-[0.08em] text-[#c2410c] uppercase">
                <span>IGD 24 Jam</span>
                <span aria-hidden="true" className="text-[#e6c4b3]">·</span>
                <span className="inline-flex items-center gap-1.5 normal-case tracking-normal text-[#8f4a24]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#f97316]" />
                  <span>{doctor.verificationBadge}</span>
                </span>
              </div>

              <h3 className="melinda-h3 mt-1.5">
                <Link
                  href={`/dokter/${doctor.slug}`}
                  className="transition-colors group-hover:text-[var(--text-accent)]"
                >
                  {doctor.name}
                </Link>
              </h3>

              <p className="melinda-caption mt-0.5">{doctor.subSpecialty}</p>

              <p className="melinda-caption mt-2.5 font-[480] text-[#0f172a]">
                Senin – Minggu <span className="font-[400] text-[#64748b]">· Siaga 24 Jam</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={HOSPITAL_INFO.admissionTelHref}
              className="text-[13px] font-[520] text-[#c2410c] transition-colors hover:text-[var(--text-accent)]"
            >
              IGD {HOSPITAL_INFO.admissionPhone}
            </a>

            <Link
              href={`/dokter/${doctor.slug}`}
              className="inline-flex items-center gap-1 text-[12.5px] font-[480] text-[#526075] transition-colors hover:text-[#067577]"
            >
              <span>Profil</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </Link>

            <MagneticButton
              onClick={() => openDoctorBooking(doctor.slug, doctor.primaryHospitalSlug)}
              className="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg bg-[var(--text-accent)] px-4 text-[12.5px] font-[500] text-white transition-colors hover:bg-[var(--accent-hover)]"
            >
              Buat Janji
            </MagneticButton>
          </div>
        </div>
      </article>
    );
  }

  const isWide = variant === "editorial-wide";

  return (
    <article
      className={`${motionOnEntry ? "motion-item-enter" : ""} group relative flex h-full flex-col justify-between overflow-hidden border-t border-[#ddeceb] bg-white pt-5 pb-4 transition-colors duration-(--motion-fast) hover:bg-[#fbfefe] ${
        isWide ? "px-1 sm:px-2" : "px-0.5"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] opacity-0 transition-opacity group-hover:opacity-100"
        style={{
          background: `linear-gradient(90deg, ${poliMeta.strokeHex} 0%, #f97316 100%)`,
        }}
      />

      {/* Quiet Static Per-Poli Silhouette Watermark (Zero ECG waves) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1 right-0 select-none opacity-[0.1] transition-opacity duration-500 group-hover:opacity-[0.22] ${
          isWide ? "h-32 w-32 sm:right-2 sm:h-36 sm:w-36" : "h-24 w-24 sm:h-28 sm:w-28"
        }`}
        style={{ color: poliMeta.strokeHex }}
      >
        <PoliSilhouette poli={doctor.poli} variant="watermark" className="h-full w-full" />
      </div>

      <div className="relative z-10">
        <div className="flex items-start gap-4">
          {doctor.photo ? (
            <div className="relative h-[86px] w-[70px] shrink-0 overflow-hidden rounded-xl bg-[#eef7f7]">
              <img
                src={doctor.photo}
                alt={doctor.name}
                width={70}
                height={86}
                loading={priority ? "eager" : "lazy"}
                decoding="async"
                className="h-full w-full scale-[1.04] object-cover object-[50%_14%]"
              />
            </div>
          ) : null}

          <div className="min-w-0 flex-1 pr-10 sm:pr-14">
            <p className="melinda-eyebrow">Poli {doctor.poli}</p>

            <h3 className="melinda-h3 mt-1 line-clamp-2 min-h-[44px]">
              <Link
                href={`/dokter/${doctor.slug}`}
                className="transition-colors group-hover:text-[#067577] focus-visible:underline focus-visible:outline-none"
              >
                {doctor.name}
              </Link>
            </h3>

            <p className="melinda-caption mt-0.5 line-clamp-1">{doctor.subSpecialty}</p>

            <p className="melinda-meta mt-1.5 inline-flex items-center gap-1.5">
              <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 rounded-full ${statusDot}`} />
              <span className="truncate">{doctor.verificationBadge}</span>
            </p>
          </div>
        </div>

        <dl className="mt-4 divide-y divide-[#eef5f6] border-t border-[#e8f2f3] pt-3">
          {scheduleRows.map((row) => (
            <div
              key={row.key}
              className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 py-1.5 text-[12.5px] first:pt-0 last:pb-0"
            >
              <dt className="whitespace-nowrap font-[430] text-[#526075]">
                <span>{row.dayLabel}</span>
                {row.specialTag ? (
                  <span className="font-[500] text-[var(--text-accent)]"> · {row.specialTag}</span>
                ) : null}
              </dt>
              <dd className="text-right font-[480] text-[#0f172a]">{row.hoursLabel}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative z-10 mt-4 flex items-center justify-between gap-3 border-t border-[#edf4f5] pt-3.5">
        <Link
          href={`/dokter/${doctor.slug}`}
          className="inline-flex items-center gap-1 text-[12.5px] font-[480] text-[#526075] transition-colors hover:text-[#067577]"
        >
          <span>Profil &amp; layanan</span>
          <ArrowRight
            className="h-3.5 w-3.5"
            strokeWidth={1.6}
            aria-hidden="true"
          />
        </Link>

        <MagneticButton
          onClick={() => openDoctorBooking(doctor.slug, doctor.primaryHospitalSlug)}
          className="inline-flex h-8.5 cursor-pointer items-center justify-center rounded-lg bg-[var(--text-accent)] px-3.5 text-[12px] font-[500] text-white transition-colors hover:bg-[var(--accent-hover)]"
        >
          Buat Janji
        </MagneticButton>
      </div>
    </article>
  );
}
