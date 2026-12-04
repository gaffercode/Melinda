"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import type { CenterOfExcellence } from "@/data/coe";
import { CoeClinicalMotionArt } from "./CoeClinicalMotionArt";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Interactive Swiss-architectural matrix for `/pusat-unggulan`:
 * staggered GPU ScrollTrigger entrances + 8 description-matched clinical motion specimens
 * that gently accelerate on card hover/focus and stay calm under reduced motion.
 */
export function PusatUnggulanShowcase({
  items,
}: {
  items: readonly CenterOfExcellence[];
}) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  useGSAP(
    () => {
      const container = gridRef.current;
      if (!container) return;

      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-coe-matrix-card]", container);

        for (let i = 0; i < cards.length; i += 1) {
          const card = cards[i];
          const rule = card.querySelector<HTMLElement>("[data-coe-card-rule]");
          const subs = card.querySelectorAll<HTMLElement>("[data-coe-subitem]");

          gsap.from(card, {
            opacity: 0,
            y: 26,
            duration: 0.72,
            delay: (i % 2) * 0.08,
            ease: "power3.out",
            force3D: true,
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              once: true,
            },
          });

          if (rule) {
            gsap.fromTo(
              rule,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 0.75,
                ease: "power2.out",
                transformOrigin: "left center",
                scrollTrigger: {
                  trigger: card,
                  start: "top 90%",
                  once: true,
                },
              },
            );
          }

          if (subs.length > 0) {
            gsap.from(subs, {
              opacity: 0,
              x: -10,
              duration: 0.45,
              stagger: 0.06,
              ease: "power2.out",
              force3D: true,
              clearProps: "transform,opacity,visibility",
              scrollTrigger: {
                trigger: card,
                start: "top 86%",
                once: true,
              },
            });
          }
        }
      });

      return () => motion.revert();
    },
    { scope: gridRef },
  );

  return (
    <div ref={gridRef} className="siloam-container mt-6">
      <div className="grid grid-cols-1 border-t border-l border-[#e2e8f0] md:grid-cols-2">
        {items.map((coe, idx) => {
          const detailHref =
            coe.slug === "ibu-dan-anak" ? "/nest" : `/pusat-unggulan/${coe.slug}`;
          const num = String(idx + 1).padStart(2, "0");
          const isActive = activeSlug === coe.slug;

          return (
            <article
              key={coe.slug}
              data-coe-matrix-card={coe.slug}
              onMouseEnter={() => setActiveSlug(coe.slug)}
              onMouseLeave={() => setActiveSlug((prev) => (prev === coe.slug ? null : prev))}
              onFocus={() => setActiveSlug(coe.slug)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setActiveSlug((prev) => (prev === coe.slug ? null : prev));
                }
              }}
              className="group relative flex flex-col justify-between border-r border-b border-[#e2e8f0] bg-white transition-colors duration-200 hover:bg-[#fafdfd]"
            >
              {/* Swiss Top Scroll Rule + Hover Accent */}
              <span
                data-coe-card-rule
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left bg-[#078d8f]/35"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#f97316] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />

              <div>
                {/* Swiss Top Index Bar */}
                <div className="grid grid-cols-12 items-center border-b border-[#e2e8f0]">
                  <div className="col-span-2 border-r border-[#e2e8f0] px-4 py-3 text-[13px] font-[540] tabular-nums tracking-[0.12em] text-[var(--text-accent)]">
                    {num}
                  </div>
                  <div className="col-span-10 px-4 py-3 text-[11px] font-[500] tracking-[0.09em] text-[#64748b] uppercase">
                    {coe.nameEn}
                  </div>
                </div>

                {/* Bespoke Description-Matched Clinical Motion Specimen */}
                <CoeClinicalMotionArt slug={coe.slug} active={isActive} />

                {/* Swiss Content & Ruled List */}
                <div className="p-6 sm:p-7">
                  <h2 className="melinda-h2" data-kinetic>
                    <Link
                      href={detailHref}
                      className="transition-colors group-hover:text-[#067577]"
                    >
                      {coe.name}
                    </Link>
                  </h2>

                  <p className="melinda-body mt-3">{coe.description}</p>

                  <ul className="mt-5 divide-y divide-[#edf5f6] border-t border-[#e2e8f0] text-[12.5px] text-[#525c73]">
                    {coe.subSpecialties.slice(0, 3).map((item, sIdx) => (
                      <li
                        key={item}
                        data-coe-subitem
                        className="flex items-baseline gap-3 py-2"
                      >
                        <span className="text-[10.5px] font-[520] tabular-nums text-[var(--text-muted)]">
                          {num}.{sIdx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Swiss Bottom Ledger Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e2e8f0] bg-[#fafdfd] px-6 py-3.5 text-[12px]">
                <span className="font-[460] text-[#067577]">{coe.statsLabel}</span>
                <div className="flex items-center gap-5">
                  <Link
                    href={`/cari-dokter?coe=${coe.slug}`}
                    className="font-[480] text-[#64748b] transition-colors hover:text-[#067577]"
                  >
                    <span className="melinda-roll">
                      <span className="melinda-roll-in">
                        <span>Jadwal Dokter</span>
                        <span aria-hidden="true">Jadwal Dokter</span>
                      </span>
                    </span>
                  </Link>
                  <Link
                    href={detailHref}
                    className="inline-flex items-center gap-1 font-[520] text-[#067577] transition-colors hover:text-[var(--text-accent)]"
                  >
                    <span className="melinda-roll">
                      <span className="melinda-roll-in">
                        <span>Detail Unit</span>
                        <span aria-hidden="true">Detail Unit</span>
                      </span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.65} />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
