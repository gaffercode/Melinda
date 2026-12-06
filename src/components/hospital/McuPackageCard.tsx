"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SpotlightCard } from "@/components/easyui";
import type { McuPackage } from "@/data/mcu";
import { usePortal } from "@/components/layout/PortalProvider";

export function McuPackageCard({
  pkg,
  motionOnEntry = false,
  priority = false,
}: {
  pkg: McuPackage;
  motionOnEntry?: boolean;
  priority?: boolean;
}) {
  const { openMcuBooking } = usePortal();

  return (
    <SpotlightCard className={`${motionOnEntry ? "motion-item-enter" : ""} border-t border-[#ddeceb] bg-white transition-colors`}>
      <article className="group relative flex h-full flex-col justify-between pt-4 pb-3">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-[#078d8f] to-[#f97316] opacity-0 transition-opacity group-hover:opacity-100"
        />

        <div>
          <Link
            href={`/mcu/paket/${pkg.slug}`}
            className="block overflow-hidden rounded-xl bg-[#eef7f7]"
          >
            <img
              src={pkg.image}
              alt={pkg.title}
              width={1200}
              height={750}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : undefined}
              decoding="async"
              className="aspect-[16/10] w-full object-cover"
            />
          </Link>

          <div className="mt-4">
            <div className="flex items-center justify-between gap-2 text-[10.5px]">
              <span className="truncate font-[520] tracking-[0.06em] text-[#067577] uppercase">
                {pkg.category}
              </span>
              {pkg.badge ? (
                <span className="shrink-0 font-[480] text-[var(--text-accent)]">{pkg.badge}</span>
              ) : null}
            </div>

            <h3 className="melinda-h3 mt-1.5 line-clamp-2 min-h-[44px]">
              <Link
                href={`/mcu/paket/${pkg.slug}`}
                className="transition-colors group-hover:text-[#067577]"
              >
                {pkg.title}
              </Link>
            </h3>

            <p className="melinda-caption mt-1.5 line-clamp-2">{pkg.summary}</p>

            <p className="melinda-meta mt-3">
              {pkg.isInformational ? `${pkg.testsCount} misi` : `${pkg.testsCount} cakupan · ${pkg.durationEstimate}`}
            </p>
          </div>
        </div>

        <div className="mt-4 border-t border-[#edf4f5] pt-3.5">
          <div className="mb-3">
            {pkg.originalPriceDisplay ? (
              <span className="block text-[11px] text-[#95a4b5] line-through">
                {pkg.originalPriceDisplay}
              </span>
            ) : null}
            <span className="text-[13px] font-[500] text-[#0f172a]">{pkg.priceDisplay}</span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <Link
              href={`/mcu/paket/${pkg.slug}`}
              className="inline-flex items-center gap-1 text-[12.5px] font-[480] text-[#526075] transition-colors hover:text-[#067577]"
            >
              <span>Detail</span>
              <ArrowRight
                className="h-3.5 w-3.5"
                strokeWidth={1.6}
              />
            </Link>
            {!pkg.isInformational ? (
              <button
                type="button"
                onClick={() => openMcuBooking(pkg.slug)}
                className="inline-flex h-8.5 cursor-pointer items-center justify-center rounded-lg bg-[var(--text-accent)] px-3.5 text-[12px] font-[500] text-white transition-colors hover:bg-[var(--accent-hover)]"
              >
                Reservasi
              </button>
            ) : null}
          </div>
        </div>
      </article>
    </SpotlightCard>
  );
}
