"use client";

import type { RefObject } from "react";
import { useCallback, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin);

/** Centralized tuning tokens for Homepage Editorial Showcase (Opsi B). */
export const HOME_CHOREOGRAPHY = {
  ease: "power3.out",
  calmEase: "power2.out",
  duration: 0.65,
  fastDuration: 0.48,
  offset: 20,
  stagger: 0.08,
  scrub: 0.55,
  coePinDistance: 1320,
} as const;

function getHeaderHeight(): number {
  if (typeof window === "undefined") return 104;
  return (
    Number.parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue("--site-header-height"),
    ) || 104
  );
}

/**
 * Full-page GSAP ScrollTrigger choreography for the RSIA Melinda DHAI homepage
 * (Option B — Editorial Showcase), scoped to `#Home` through `useGSAP`.
 *
 * - Strictly created top-to-bottom in DOM order so the desktop pinned `#siloamCoes`
 *   showcase adds its `pinSpacing` before downstream triggers measure positions.
 * - Runs only when `(prefers-reduced-motion: no-preference)` holds; desktop pinning
 *   and scrubbed documentary parallax activate only from `1024 px` (`wide`).
 * - Zero `width`/`height`/`top`/`left` tweens: strictly GPU-composited transforms & opacity.
 */
export function useHomepageScrollChoreography({
  scope,
  coeCount,
  onCoeScrollIndex,
}: {
  scope: RefObject<HTMLDivElement | null>;
  coeCount: number;
  onCoeScrollIndex: (index: number) => void;
}) {
  const coeTriggerRef = useRef<ScrollTrigger | null>(null);
  const lastCoeIdxRef = useRef(0);
  const onCoeScrollIndexRef = useRef(onCoeScrollIndex);
  onCoeScrollIndexRef.current = onCoeScrollIndex;

  const { contextSafe } = useGSAP(
    () => {
      const el = scope.current;
      if (!el) return;

      ScrollTrigger.config({
        limitCallbacks: true,
        ignoreMobileResize: true,
      });

      const refresh = () => ScrollTrigger.refresh();
      const motion = gsap.matchMedia();

      motion.add(
        {
          calm: "(prefers-reduced-motion: no-preference)",
          wide: "(min-width: 1024px)",
        },
        (context) => {
          if (!context.conditions?.calm) return;

          const { ease, calmEase, duration, offset, stagger, scrub } = HOME_CHOREOGRAPHY;
          const isWide = Boolean(context.conditions?.wide);

          const batchReveal = (
            selector: string,
            {
              y = offset,
              itemDuration = duration,
              itemStagger = stagger,
              itemEase = ease,
              start = "top 88%",
            }: {
              y?: number;
              itemDuration?: number;
              itemStagger?: number;
              itemEase?: string;
              start?: string;
            } = {},
          ) => {
            const targets = gsap.utils.toArray<HTMLElement>(selector, el);
            if (targets.length === 0) return;
            gsap.set(targets, { opacity: 0, y });
            ScrollTrigger.batch(targets, {
              start,
              once: true,
              onEnter: (batch) => {
                gsap.to(batch, {
                  opacity: 1,
                  y: 0,
                  duration: itemDuration,
                  ease: itemEase,
                  stagger: itemStagger,
                  overwrite: true,
                  clearProps: "transform,opacity,visibility",
                });
              },
            });
          };

          // -------------------------------------------------------------------
          // SECTION 2: PARTNER PENJAMINAN & ASURANSI (#counter-bar)
          // Above-the-fold at 1440x900+: reveal the whole bar together on entry
          // so no partner logo ever stays hidden at y=0.
          // -------------------------------------------------------------------
          const counterBar = el.querySelector<HTMLElement>("#counter-bar");
          if (counterBar) {
            const partnerLogos = gsap.utils.toArray<HTMLElement>(
              "[data-home-partner-logo]",
              counterBar,
            );
            const partnerHead = counterBar.querySelector<HTMLElement>("[data-home-partner-head]");
            const partnerTl = gsap.timeline({
              scrollTrigger: {
                trigger: counterBar,
                start: "top bottom",
                once: true,
              },
            });
            if (partnerHead) {
              partnerTl.fromTo(
                partnerHead,
                { opacity: 0, y: 10 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.45,
                  ease: calmEase,
                  clearProps: "transform,opacity,visibility",
                },
                0,
              );
            }
            if (partnerLogos.length > 0) {
              partnerTl.fromTo(
                partnerLogos,
                { opacity: 0, y: 10 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.42,
                  stagger: 0.035,
                  ease: calmEase,
                  clearProps: "transform,opacity,visibility",
                },
                0.08,
              );
            }
          }

          // -------------------------------------------------------------------
          // SECTION 3: PUSAT UNGGULAN 01–06 (#siloamCoes — Opsi B Pinned Stage)
          // -------------------------------------------------------------------
          const coeSection = el.querySelector<HTMLElement>("#siloamCoes");
          if (coeSection) {
            const coeRule = coeSection.querySelector<HTMLElement>("[data-coe-rule]");
            if (coeRule) {
              gsap.fromTo(
                coeRule,
                { scaleX: 0 },
                {
                  scaleX: 1,
                  duration: 0.75,
                  ease: calmEase,
                  transformOrigin: "left center",
                  scrollTrigger: { trigger: coeSection, start: "top 86%", once: true },
                },
              );
            }

            batchReveal("#siloamCoes [data-coe-card]", {
              y: 18,
              itemDuration: 0.62,
              itemStagger: 0.08,
              start: "top 86%",
            });

            if (isWide) {
              coeSection.dataset.showcaseMode = "pinned";
              const progressBar = coeSection.querySelector<HTMLElement>("[data-coe-progress]");

              const pinTimeline = gsap.timeline({
                defaults: { ease: "none" },
                scrollTrigger: {
                  id: "home-coe-showcase",
                  trigger: coeSection,
                  pin: true,
                  pinSpacing: true,
                  start: () => `top top+=${getHeaderHeight()}`,
                  end: () => `+=${HOME_CHOREOGRAPHY.coePinDistance}`,
                  scrub,
                  anticipatePin: 1,
                  invalidateOnRefresh: true,
                  onUpdate: (self) => {
                    const nextIdx = Math.min(
                      coeCount - 1,
                      Math.max(0, Math.floor(self.progress * coeCount)),
                    );
                    if (nextIdx !== lastCoeIdxRef.current) {
                      lastCoeIdxRef.current = nextIdx;
                      onCoeScrollIndexRef.current(nextIdx);
                      window.requestAnimationFrame(() => {
                        const cards = el.querySelectorAll<HTMLElement>("#siloamCoes [data-coe-card]");
                        if (cards.length === 0) return;
                        gsap.fromTo(
                          cards,
                          { opacity: 0.72, y: 10 },
                          {
                            opacity: 1,
                            y: 0,
                            duration: 0.34,
                            stagger: 0.045,
                            ease: "power2.out",
                            overwrite: "auto",
                            clearProps: "transform,opacity",
                          },
                        );
                      });
                    }
                  },
                },
              });

              if (progressBar) {
                pinTimeline.fromTo(
                  progressBar,
                  { scaleX: 0 },
                  { scaleX: 1, transformOrigin: "left center" },
                  0,
                );
              } else {
                pinTimeline.to({}, { duration: 1 }, 0);
              }

              coeTriggerRef.current = pinTimeline.scrollTrigger ?? null;
            }
          }

          // -------------------------------------------------------------------
          // SECTION 4: LAYANAN MEDIS TERPADU (#siloamServices)
          // -------------------------------------------------------------------
          const serviceRules = gsap.utils.toArray<HTMLElement>(
            "#siloamServices [data-service-rule]",
            el,
          );
          if (serviceRules.length > 0) {
            gsap.set(serviceRules, { scaleX: 0, transformOrigin: "left center" });
            ScrollTrigger.batch(serviceRules, {
              start: "top 88%",
              once: true,
              onEnter: (batch) => {
                gsap.to(batch, {
                  scaleX: 1,
                  duration: 0.65,
                  ease: calmEase,
                  stagger: 0.08,
                  overwrite: true,
                });
              },
            });
          }
          batchReveal("#siloamServices [data-service-item]", {
            y: 20,
            itemDuration: 0.62,
            itemStagger: 0.09,
            start: "top 88%",
          });

          // -------------------------------------------------------------------
          // SECTION 5: SAMBUTAN DIREKTUR UTAMA (#patientStories — Documentary Parallax)
          // -------------------------------------------------------------------
          const directorSection = el.querySelector<HTMLElement>("#patientStories");
          if (directorSection) {
            const directorPhoto =
              directorSection.querySelector<HTMLElement>("[data-director-photo]");
            if (isWide && directorPhoto) {
              gsap.fromTo(
                directorPhoto,
                { yPercent: -6, scale: 1.08 },
                {
                  yPercent: 6,
                  scale: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: directorSection,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.7,
                    invalidateOnRefresh: true,
                  },
                },
              );
            }
            batchReveal("#patientStories [data-director-reveal]", {
              y: 18,
              itemDuration: 0.65,
              itemStagger: 0.08,
              start: "top 84%",
            });
          }

          // -------------------------------------------------------------------
          // SECTION 6: PENDAFTARAN POLIKLINIK (#makeAppointment)
          // -------------------------------------------------------------------
          const appointmentSection = el.querySelector<HTMLElement>("#makeAppointment");
          if (appointmentSection) {
            batchReveal("#makeAppointment [data-appointment-card]", {
              y: 22,
              itemDuration: 0.65,
              itemStagger: 0.12,
              start: "top 86%",
            });
            if (isWide) {
              const photos = gsap.utils.toArray<HTMLElement>(
                "#makeAppointment [data-appointment-photo]",
                el,
              );
              for (const photo of photos) {
                gsap.fromTo(
                  photo,
                  { yPercent: -5, scale: 1.08 },
                  {
                    yPercent: 5,
                    scale: 1.02,
                    ease: "none",
                    scrollTrigger: {
                      trigger: photo.parentElement ?? appointmentSection,
                      start: "top bottom",
                      end: "bottom top",
                      scrub: true,
                      invalidateOnRefresh: true,
                    },
                  },
                );
              }
            }
          }

          // -------------------------------------------------------------------
          // SECTION 6A & AKREDITASI (#promoHomepage & #accreditation-network)
          // -------------------------------------------------------------------
          batchReveal("#promoHomepage [data-news-card]", {
            y: 20,
            itemDuration: 0.6,
            itemStagger: 0.08,
            start: "top 88%",
          });
          batchReveal("#accreditation-network [data-accred-item]", {
            y: 14,
            itemDuration: 0.5,
            itemStagger: 0.06,
            itemEase: calmEase,
            start: "top 90%",
          });

          // -------------------------------------------------------------------
          // SECTION 6B: LOKASI PETA & GOOGLE REVIEWS (#melindaLocationReviews)
          // -------------------------------------------------------------------
          const locSection = el.querySelector<HTMLElement>("#melindaLocationReviews");
          if (locSection) {
            const mapCard = locSection.querySelector<HTMLElement>("[data-location-map]");
            if (mapCard) {
              gsap.fromTo(
                mapCard,
                { opacity: 0, scale: 0.985 },
                {
                  opacity: 1,
                  scale: 1,
                  duration: 0.7,
                  ease: calmEase,
                  clearProps: "transform,opacity,visibility",
                  scrollTrigger: { trigger: mapCard, start: "top 86%", once: true },
                },
              );
            }
            batchReveal("#melindaLocationReviews [data-reviews-panel]", {
              y: 18,
              itemDuration: 0.65,
              start: "top 86%",
            });
            const ratingBars = gsap.utils.toArray<HTMLElement>(
              "#melindaLocationReviews [data-rating-bar]",
              el,
            );
            if (ratingBars.length > 0) {
              gsap.fromTo(
                ratingBars,
                { scaleX: 0 },
                {
                  scaleX: 1,
                  duration: 0.75,
                  stagger: 0.1,
                  ease: calmEase,
                  transformOrigin: "left center",
                  scrollTrigger: {
                    trigger: locSection.querySelector("[data-reviews-panel]") ?? locSection,
                    start: "top 82%",
                    once: true,
                  },
                },
              );
            }
          }

          // -------------------------------------------------------------------
          // SECTION 7: KALKULATOR KEHAMILAN (#healthCalculator — visual only, R1)
          // -------------------------------------------------------------------
          batchReveal("#healthCalculator [data-calc-card]", {
            y: 24,
            itemDuration: 0.7,
            start: "top 86%",
          });
          batchReveal("#healthCalculator [data-calc-step]", {
            y: 16,
            itemDuration: 0.58,
            itemStagger: 0.1,
            start: "top 86%",
          });

          // -------------------------------------------------------------------
          // SECTION 8: JURNAL KESEHATAN (#articleHomepage)
          // -------------------------------------------------------------------
          batchReveal("#articleHomepage [data-article-sidebar]", {
            y: 16,
            itemDuration: 0.6,
            start: "top 88%",
          });
          batchReveal("#articleHomepage [data-article-card]", {
            y: 18,
            itemDuration: 0.6,
            itemStagger: 0.08,
            start: "top 88%",
          });

          return () => {
            if (coeSection) delete coeSection.dataset.showcaseMode;
            coeTriggerRef.current = null;
          };
        },
      );

      // Re-measure positions once fonts and images settle (including below the pinned #siloamCoes).
      const hashTarget =
        typeof window !== "undefined" && window.location.hash
          ? document.getElementById(decodeURIComponent(window.location.hash.slice(1)))
          : null;
      document.fonts?.ready.then(() => {
        refresh();
        if (hashTarget && el.contains(hashTarget)) hashTarget.scrollIntoView();
      });

      const pendingImages = [...el.querySelectorAll("img")].filter((img) => !img.complete);
      for (const img of pendingImages) {
        img.addEventListener("load", refresh, { once: true });
      }

      const cueLink = el.querySelector<HTMLAnchorElement>(
        '[data-hero-scroll-cue] a[href="#counter-bar"]',
      );
      const handleCueClick = (event: MouseEvent) => {
        if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
        const target = el.querySelector<HTMLElement>("#counter-bar");
        if (!target) return;
        event.preventDefault();
        gsap.to(window, {
          scrollTo: { y: target, offsetY: getHeaderHeight() + 8, autoKill: true },
          duration: 0.8,
          ease: "power2.inOut",
        });
      };
      cueLink?.addEventListener("click", handleCueClick);

      return () => {
        cueLink?.removeEventListener("click", handleCueClick);
        for (const img of pendingImages) {
          img.removeEventListener("load", refresh);
        }
        coeTriggerRef.current = null;
        motion.revert();
      };
    },
    { scope },
  );

  const animateCoeCards = contextSafe(() => {
    const el = scope.current;
    if (!el || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const cards = el.querySelectorAll<HTMLElement>("#siloamCoes [data-coe-card]");
    if (cards.length === 0) return;
    gsap.fromTo(
      cards,
      { opacity: 0.72, y: 10 },
      {
        opacity: 1,
        y: 0,
        duration: 0.34,
        stagger: 0.045,
        ease: "power2.out",
        overwrite: "auto",
        clearProps: "transform,opacity",
      },
    );
  });

  const animateArticleCards = contextSafe(() => {
    const el = scope.current;
    if (!el || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const cards = el.querySelectorAll<HTMLElement>("#articleHomepage [data-article-card]");
    if (cards.length === 0) return;
    gsap.fromTo(
      cards,
      { opacity: 0.72, y: 10 },
      {
        opacity: 1,
        y: 0,
        duration: 0.34,
        stagger: 0.045,
        ease: "power2.out",
        overwrite: "auto",
        clearProps: "transform,opacity",
      },
    );
  });

  const scrollToCoeSlide = useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % coeCount) + coeCount) % coeCount;
      lastCoeIdxRef.current = normalized;
      onCoeScrollIndexRef.current(normalized);

      const trigger = coeTriggerRef.current;
      if (
        trigger &&
        window.matchMedia("(prefers-reduced-motion: no-preference)").matches &&
        window.matchMedia("(min-width: 1024px)").matches
      ) {
        const ratio = (normalized + 0.15) / coeCount;
        const targetY = trigger.start + (trigger.end - trigger.start) * Math.min(0.98, ratio);
        gsap.to(window, {
          scrollTo: { y: targetY, autoKill: true },
          duration: 0.55,
          ease: "power2.out",
        });
      }
      window.requestAnimationFrame(() => animateCoeCards());
    },
    [animateCoeCards, coeCount],
  );

  return {
    scrollToCoeSlide,
    animateCoeCards,
    animateArticleCards,
  };
}
