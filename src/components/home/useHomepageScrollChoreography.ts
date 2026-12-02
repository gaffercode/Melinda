"use client";

import type { RefObject } from "react";
import { useCallback, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollTelemetry } from "@/lib/scroll-telemetry";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin);

/** Centralized Belooussoff-calibrated timing & easing tokens for the homepage. */
export const HOME_CHOREOGRAPHY = {
  ease: "power3.out",
  calmEase: "power2.out",
  inOutEase: "power2.inOut",
  maskDuration: 0.8,
  tileDuration: 0.88,
  tileOffset: 68,
  stagger: 0.08,
  galleryScrub: 0.5,
  storyScrub: 0.6,
  focalMaxDrop: 0.09,
  focalSlope: 0.16,
  innerParallaxPx: -40,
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
 * Full-page GSAP ScrollTrigger choreography modeled directly after `collection-belooussoff.com`:
 *
 * - Zero React `setState` during scroll: all 6 `#siloamCoes` plates stay mounted inside a
 *   single GPU-composited horizontal `.track`, scrubbed with `scrub: 0.5`, focal grow (`scale`),
 *   and internal image counter-parallax (`x: c * -40`).
 * - Single-parent `#melindaDarkzone` scrubs `backgroundColor` seamlessly (`#f7fafb -> #0f172a`)
 *   behind transparent `#siloamServices` + `#patientStories` with zero seam (100% reversible).
 * - `#patientStories` pins briefly on desktop (`refreshPriority: 1`, `scrub: 0.6`) with archive
 *   photo glide, behind-portrait watermark drift, `.melinda-mask` reveal, and crisp `#melindaWipe`.
 * - Explicit `refreshPriority` (`2 -> 1`) + `ScrollTrigger.sort()` + `fonts.ready` & `load` refresh.
 */
export function useHomepageScrollChoreography({
  scope,
  coeCount,
}: {
  scope: RefObject<HTMLDivElement | null>;
  coeCount: number;
}) {
  const stageTriggerRef = useRef<ScrollTrigger | null>(null);
  const coeTriggerRef = useRef<ScrollTrigger | null>(null);
  const activeCoeIdxRef = useRef(0);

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

          const {
            ease,
            calmEase,
            inOutEase,
            maskDuration,
            tileDuration,
            tileOffset,
            stagger,
            galleryScrub,
            storyScrub,
            focalMaxDrop,
            focalSlope,
            innerParallaxPx,
          } = HOME_CHOREOGRAPHY;
          const isWide = Boolean(context.conditions?.wide);

          const sectionReveal = (
            selector: string,
            {
              y = tileOffset,
              itemDuration = tileDuration,
              itemStagger = stagger,
              itemEase = ease,
              start = "top 86%",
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
            const triggerEl = targets[0].closest("section") ?? targets[0];
            gsap.from(targets, {
              opacity: 0,
              y,
              duration: itemDuration,
              ease: itemEase,
              stagger: itemStagger,
              clearProps: "transform,opacity,visibility",
              scrollTrigger: {
                trigger: triggerEl,
                start,
                once: true,
              },
            });
          };

          const maskReveal = (sectionEl: HTMLElement | null, start = "top 86%") => {
            if (!sectionEl) return;
            const spans = gsap.utils.toArray<HTMLElement>(".melinda-mask > span", sectionEl);
            if (spans.length === 0) return;
            gsap.set(spans, { yPercent: 115 });
            gsap.to(spans, {
              yPercent: 0,
              duration: maskDuration,
              stagger: 0.1,
              ease,
              clearProps: "transform",
              scrollTrigger: {
                trigger: sectionEl,
                start,
                once: true,
              },
            });
          };

          // -------------------------------------------------------------------
          // SECTION 1–2: BELOOUSSOFF OPENING PINNED STAGE (#heroStage + #counter-bar)
          // Desktop: inpatient room hero photo + Three.js shader STAY FIXED while
          // hero foreground UI lifts away and #counter-bar rises (78% -> 100%) over it.
          // -------------------------------------------------------------------
          const heroStage = el.querySelector<HTMLElement>("#heroStage");
          const heroForeground = heroStage?.querySelector<HTMLElement>("[data-hero-foreground]");
          const heroBgParallax = heroStage?.querySelector<HTMLElement>("[data-hero-parallax]");
          const heroScrollCue = heroStage?.querySelector<HTMLElement>("[data-hero-scroll-cue]");
          const counterBar = el.querySelector<HTMLElement>("#counter-bar");
          const stageBg = counterBar?.querySelector<HTMLElement>("[data-stage-bg]") ?? null;
          const stageContent = counterBar?.querySelector<HTMLElement>("[data-stage-content]") ?? null;
          const stageMasks = counterBar
            ? gsap.utils.toArray<HTMLElement>("[data-stage-editorial] .melinda-mask > span", counterBar)
            : [];
          const stageStats = counterBar?.querySelector<HTMLElement>("[data-stage-stats]") ?? null;
          const partnerHead = counterBar?.querySelector<HTMLElement>("[data-home-partner-head]") ?? null;
          const partnerLogos = counterBar
            ? gsap.utils.toArray<HTMLElement>("[data-home-partner-logo]", counterBar)
            : [];

          if (isWide && heroStage && counterBar && stageBg && stageContent) {
            heroStage.dataset.stageMode = "pinned";
            counterBar.style.pointerEvents = "none";
            // Pure 4x4 GPU transform matrix only (ZERO layout reflow, ZERO clip-path mask rasterization)
            gsap.set(stageBg, {
              yPercent: 102,
              scaleX: 0.78,
              scaleY: 0.8,
              transformOrigin: "50% 100%",
              force3D: true,
            });
            gsap.set(stageContent, { yPercent: 102, force3D: true });
            if (stageMasks.length > 0) gsap.set(stageMasks, { yPercent: 115, force3D: true });
            if (stageStats) gsap.set(stageStats, { opacity: 0, y: 14, force3D: true });
            if (partnerHead) gsap.set(partnerHead, { opacity: 0, y: 12, force3D: true });
            if (partnerLogos.length > 0) gsap.set(partnerLogos, { opacity: 0, y: 14, force3D: true });

            const stageTl = gsap.timeline({
              scrollTrigger: {
                id: "home-hero-stage",
                trigger: heroStage,
                start: () => `top ${getHeaderHeight()}px`,
                end: "+=210%",
                pin: true,
                scrub: storyScrub,
                anticipatePin: 0,
                invalidateOnRefresh: true,
                refreshPriority: 3,
                onUpdate: (self) => {
                  scrollTelemetry.stageProgress = self.progress;
                  const sheetInteractive = self.progress > 0.35;
                  const nextSheetPointer = sheetInteractive ? "auto" : "none";
                  if (counterBar.style.pointerEvents !== nextSheetPointer) {
                    counterBar.style.pointerEvents = nextSheetPointer;
                  }
                  if (heroForeground) {
                    const disablePointer = self.progress > 0.22;
                    const nextVal = disablePointer ? "none" : "";
                    if (heroForeground.style.pointerEvents !== nextVal) {
                      heroForeground.style.pointerEvents = nextVal;
                    }
                  }
                },
              },
              defaults: { ease: "none" },
            });

            if (heroScrollCue) {
              stageTl.to(heroScrollCue, { autoAlpha: 0, y: 6, duration: 0.6, force3D: true }, 0);
            }
            if (heroForeground) {
              stageTl.to(
                heroForeground,
                { yPercent: -16, autoAlpha: 0, duration: 1.8, ease: "power1.inOut", force3D: true },
                0.08,
              );
            }
            if (heroBgParallax) {
              // Photo stays locked in place while breathing subtly like a cinema lens
              stageTl.to(heroBgParallax, { scale: 1.035, duration: 4.5, ease: "none", force3D: true }, 0);
            }

            // P1: Crisp white architectural sheet rises at 78% visual width over the FIXED inpatient photo
            stageTl.to(
              [stageBg, stageContent],
              { yPercent: 0, duration: 2.6, ease: "power1.out", force3D: true },
              1.0,
            );
            if (stageMasks.length > 0) {
              stageTl.to(
                stageMasks,
                { yPercent: 0, duration: 1.15, stagger: 0.22, ease, force3D: true },
                2.0,
              );
            }

            // P2: Pure GPU scaleX/scaleY expands the sheet 78% -> 100% full-bleed with zero text reflow or mask pass
            stageTl.to(
              stageBg,
              {
                scaleX: 1,
                scaleY: 1,
                duration: 2.0,
                ease: "power1.inOut",
                force3D: true,
              },
              3.5,
            );
            if (stageStats) {
              stageTl.to(stageStats, { opacity: 1, y: 0, duration: 0.8, ease: calmEase, force3D: true }, 4.2);
            }
            if (partnerHead) {
              stageTl.to(partnerHead, { opacity: 1, y: 0, duration: 0.65, ease: calmEase, force3D: true }, 4.55);
            }
            if (partnerLogos.length > 0) {
              stageTl.to(
                partnerLogos,
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.55,
                  stagger: { amount: 0.28, from: "start" },
                  ease: calmEase,
                  force3D: true,
                },
                4.65,
              );
            }
            // Brief reading breath before unpinning directly into #siloamCoes
            stageTl.to({}, { duration: 0.75 });

            stageTriggerRef.current = stageTl.scrollTrigger ?? null;
          } else if (counterBar) {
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
                  duration: 0.48,
                  ease: calmEase,
                  clearProps: "transform,opacity,visibility",
                },
                0,
              );
            }
            if (partnerLogos.length > 0) {
              partnerTl.fromTo(
                partnerLogos,
                { opacity: 0, y: 12 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.42,
                  stagger: { amount: 0.28, from: "start" },
                  ease: calmEase,
                  clearProps: "transform,opacity,visibility",
                },
                0.08,
              );
            }
          }

          // -------------------------------------------------------------------
          // SECTION 3: PUSAT UNGGULAN 01–06 (#siloamCoes)
          // Exact Belooussoff #collection continuous horizontal GPU track +
          // focal grow + internal image counter-parallax (ZERO React re-renders).
          // -------------------------------------------------------------------
          const coeSection = el.querySelector<HTMLElement>("#siloamCoes");
          const coeViewport = coeSection?.querySelector<HTMLElement>("[data-coe-viewport]");
          const coeTrack = coeSection?.querySelector<HTMLElement>("[data-coe-track]");
          const coeTiles = coeSection
            ? gsap.utils.toArray<HTMLElement>("[data-coe-tile]", coeSection)
            : [];
          const coeNavBtns = coeSection
            ? gsap.utils.toArray<HTMLElement>("[data-coe-nav-btn]", coeSection)
            : [];
          const coeCounter = coeSection?.querySelector<HTMLElement>("[data-coe-counter]");
          const coeProgress = coeSection?.querySelector<HTMLElement>("[data-coe-progress]");

          if (coeSection) {
            const coeRule = coeSection.querySelector<HTMLElement>("[data-coe-rule]");
            if (coeRule) {
              gsap.fromTo(
                coeRule,
                { scaleX: 0 },
                {
                  scaleX: 1,
                  duration: 0.85,
                  ease: calmEase,
                  transformOrigin: "left center",
                  scrollTrigger: { trigger: coeSection, start: "top 88%", once: true },
                },
              );
            }

            maskReveal(coeSection, "top 88%");

            if (coeTiles.length > 0) {
              gsap.from(coeTiles, {
                y: 90,
                opacity: 0,
                duration: 0.9,
                ease,
                stagger: 0.08,
                clearProps: "opacity",
                scrollTrigger: { trigger: coeSection, start: "top 72%", once: true },
              });
            }

            let lastSyncedIdx = -1;
            const setProgressScale = coeProgress
              ? gsap.quickSetter(coeProgress, "scaleX")
              : null;

            const syncCoeIndicators = (activeIdx: number, progress: number) => {
              activeCoeIdxRef.current = activeIdx;
              setProgressScale?.(progress);
              if (activeIdx === lastSyncedIdx) return;
              lastSyncedIdx = activeIdx;
              if (coeCounter) {
                coeCounter.textContent = `${String(activeIdx + 1).padStart(2, "0")} / ${String(coeCount).padStart(2, "0")}`;
              }
              for (let i = 0; i < coeNavBtns.length; i += 1) {
                coeNavBtns[i].dataset.active = i === activeIdx ? "true" : "false";
              }
            };

            if (isWide && coeViewport && coeTrack && coeTiles.length > 0) {
              coeSection.dataset.showcaseMode = "horizontal";

              const tileScaleSetters = coeTiles.map((tile) => {
                gsap.set(tile, { transformOrigin: "50% 100%", force3D: true });
                return gsap.quickSetter(tile, "scale");
              });
              const tileImgSetters = coeTiles.map((tile) => {
                const img = tile.querySelector<HTMLElement>("[data-coe-img]");
                if (img) gsap.set(img, { force3D: true });
                return img ? gsap.quickSetter(img, "x", "px") : null;
              });

              let cachedVw = window.innerWidth || 1440;
              let cachedHalfVw = cachedVw / 2;
              let cachedDist = 0;
              let tileBaseCenters: number[] = [];

              const measureCoeGeometry = () => {
                cachedVw = window.innerWidth || 1440;
                cachedHalfVw = cachedVw / 2;
                cachedDist = Math.max(0, coeTrack.scrollWidth - coeViewport.clientWidth + 40);
                const viewportLeft = coeViewport.getBoundingClientRect().left;
                tileBaseCenters = coeTiles.map(
                  (tile) => viewportLeft + tile.offsetLeft + tile.offsetWidth / 2,
                );
              };
              measureCoeGeometry();

              const horizontalTween = gsap.to(coeTrack, {
                x: () => -cachedDist,
                ease: "none",
                force3D: true,
                scrollTrigger: {
                  id: "home-coe-horizontal",
                  trigger: coeSection,
                  pin: coeSection,
                  pinSpacing: true,
                  start: () => `top top+=${getHeaderHeight()}`,
                  end: () => `+=${Math.max(480, cachedDist)}`,
                  scrub: galleryScrub,
                  invalidateOnRefresh: true,
                  anticipatePin: 0,
                  refreshPriority: 2,
                  onRefreshInit: measureCoeGeometry,
                  onUpdate: (self) => {
                    const trackX = -cachedDist * self.progress;
                    let closestIdx = 0;
                    let closestDist = Number.POSITIVE_INFINITY;

                    for (let i = 0; i < coeTiles.length; i += 1) {
                      const c = (tileBaseCenters[i] + trackX - cachedHalfVw) / cachedVw;
                      const absC = Math.abs(c);
                      if (absC < closestDist) {
                        closestDist = absC;
                        closestIdx = i;
                      }
                      tileScaleSetters[i](1 - Math.min(focalMaxDrop, absC * focalSlope));
                      tileImgSetters[i]?.(c * innerParallaxPx);
                    }

                    syncCoeIndicators(closestIdx, self.progress);
                  },
                },
              });

              coeTriggerRef.current = horizontalTween.scrollTrigger ?? null;
              syncCoeIndicators(0, 0);
            }
          }

          // -------------------------------------------------------------------
          // SHARED #melindaDarkzone ZERO-PAINT GPU ALPHA VEIL MORPH (#f7fafb -> #0f172a)
          // Reversible, zero border line, zero main-thread backgroundColor paint.
          // -------------------------------------------------------------------
          const darkzone = el.querySelector<HTMLElement>("#melindaDarkzone");
          const darkzoneVeil = darkzone?.querySelector<HTMLElement>("[data-darkzone-veil]") ?? null;
          const servicesSection = el.querySelector<HTMLElement>("#siloamServices");
          const directorSection = el.querySelector<HTMLElement>("#patientStories");

          if (darkzoneVeil && directorSection) {
            gsap.fromTo(
              darkzoneVeil,
              { opacity: 0 },
              {
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: directorSection,
                  start: "top bottom",
                  end: "top top",
                  scrub: 0.4,
                },
              },
            );
          }

          // -------------------------------------------------------------------
          // SECTION 4: LAYANAN MEDIS TERPADU (#siloamServices)
          // -------------------------------------------------------------------
          if (servicesSection) {
            maskReveal(servicesSection, "top 86%");
            const serviceRules = gsap.utils.toArray<HTMLElement>(
              "[data-service-rule]",
              servicesSection,
            );
            if (serviceRules.length > 0) {
              gsap.fromTo(
                serviceRules,
                { scaleX: 0 },
                {
                  scaleX: 1,
                  duration: 0.72,
                  ease: calmEase,
                  stagger: 0.08,
                  transformOrigin: "left center",
                  scrollTrigger: { trigger: servicesSection, start: "top 86%", once: true },
                },
              );
            }
            sectionReveal("#siloamServices [data-service-item]", {
              y: 36,
              itemDuration: 0.72,
              itemStagger: 0.09,
              start: "top 86%",
            });
          }

          // -------------------------------------------------------------------
          // SECTION 5: SAMBUTAN DIREKTUR UTAMA (#patientStories)
          // Exact Belooussoff #chapron + #main-hand + #wipe documentary stage.
          // -------------------------------------------------------------------
          if (directorSection) {
            const directorPhoto =
              directorSection.querySelector<HTMLElement>("[data-director-photo]");
            const watermark = directorSection.querySelector<HTMLElement>(
              "[data-director-watermark]",
            );
            const wipe = directorSection.querySelector<HTMLElement>("[data-melinda-wipe]");
            const directorMasks = gsap.utils.toArray<HTMLElement>(
              ".melinda-mask > span",
              directorSection,
            );
            const directorReveals = gsap.utils.toArray<HTMLElement>(
              "[data-director-reveal]",
              directorSection,
            );

            if (isWide) {
              if (directorMasks.length > 0) gsap.set(directorMasks, { yPercent: 115 });
              if (directorReveals.length > 0) gsap.set(directorReveals, { opacity: 0, y: 22 });
              if (directorPhoto) gsap.set(directorPhoto, { xPercent: 12, yPercent: 6, scale: 1.08 });
              if (watermark) gsap.set(watermark, { yPercent: -35 });
              if (wipe) gsap.set(wipe, { xPercent: 102 });

              const storyTl = gsap.timeline({
                defaults: { ease: "none" },
                scrollTrigger: {
                  id: "home-director-story",
                  trigger: directorSection,
                  start: () => `top top+=${getHeaderHeight()}`,
                  end: "+=145%",
                  pin: true,
                  pinSpacing: true,
                  scrub: storyScrub,
                  anticipatePin: 0,
                  invalidateOnRefresh: true,
                  refreshPriority: 1,
                },
              });

              if (directorMasks.length > 0) {
                storyTl.to(
                  directorMasks,
                  { yPercent: 0, duration: 0.9, stagger: 0.14, ease },
                  0,
                );
              }
              if (directorPhoto) {
                storyTl.to(
                  directorPhoto,
                  { xPercent: 0, yPercent: 0, scale: 1, duration: 2.0, ease: "power1.inOut" },
                  0,
                );
              }
              if (watermark) {
                storyTl.to(watermark, { yPercent: 18, duration: 2.6, ease: "none" }, 0);
              }
              if (directorReveals.length > 0) {
                storyTl.to(
                  directorReveals,
                  { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease },
                  0.35,
                );
              }
              // Breathing beat to read the verbatim Director welcome comfortably.
              storyTl.to({}, { duration: 0.8 });
              // Crisp white curtain wipe handing off cleanly into #makeAppointment.
              if (wipe) {
                storyTl.to(wipe, { xPercent: 0, duration: 1.0, ease: inOutEase });
                storyTl.to({}, { duration: 0.25 });
              }
            } else {
              maskReveal(directorSection, "top 86%");
              sectionReveal("#patientStories [data-director-reveal]", {
                y: 24,
                itemDuration: 0.65,
                itemStagger: 0.08,
                start: "top 86%",
              });
            }
          }

          // -------------------------------------------------------------------
          // SECTION 6: PENDAFTARAN POLIKLINIK (#makeAppointment)
          // Belooussoff counter-parallax cards (.bg yPercent 10 -> 0).
          // -------------------------------------------------------------------
          const appointmentSection = el.querySelector<HTMLElement>("#makeAppointment");
          if (appointmentSection) {
            maskReveal(appointmentSection, "top 86%");
            sectionReveal("#makeAppointment [data-appointment-card]", {
              y: 48,
              itemDuration: 0.78,
              itemStagger: 0.12,
              start: "top 86%",
            });

            const photos = gsap.utils.toArray<HTMLElement>(
              "[data-appointment-photo]",
              appointmentSection,
            );
            for (const photo of photos) {
              gsap.fromTo(
                photo,
                { yPercent: 10 },
                {
                  yPercent: 0,
                  ease: "none",
                  force3D: true,
                  scrollTrigger: {
                    trigger: photo.parentElement ?? appointmentSection,
                    start: "top bottom",
                    end: "top top",
                    scrub: 0.35,
                    invalidateOnRefresh: true,
                  },
                },
              );
            }
          }

          // -------------------------------------------------------------------
          // SECTION 6A & AKREDITASI (#promoHomepage & #accreditation-network)
          // -------------------------------------------------------------------
          const promoSection = el.querySelector<HTMLElement>("#promoHomepage");
          maskReveal(promoSection, "top 86%");
          sectionReveal("#promoHomepage [data-news-card]", {
            y: 56,
            itemDuration: 0.82,
            itemStagger: 0.08,
            start: "top 88%",
          });
          sectionReveal("#accreditation-network [data-accred-item]", {
            y: 18,
            itemDuration: 0.55,
            itemStagger: 0.06,
            itemEase: calmEase,
            start: "top 90%",
          });

          // -------------------------------------------------------------------
          // SECTION 6B: LOKASI PETA & GOOGLE REVIEWS (#melindaLocationReviews)
          // -------------------------------------------------------------------
          const locSection = el.querySelector<HTMLElement>("#melindaLocationReviews");
          if (locSection) {
            maskReveal(locSection, "top 86%");
            const mapCard = locSection.querySelector<HTMLElement>("[data-location-map]");
            if (mapCard) {
              // Avoid scaling the 3,000-path SVG map (prevents CPU vector re-rasterization spike)
              gsap.fromTo(
                mapCard,
                { opacity: 0, y: 18 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.72,
                  ease,
                  force3D: true,
                  clearProps: "transform,opacity,visibility",
                  scrollTrigger: { trigger: locSection, start: "top 86%", once: true },
                },
              );
            }
            sectionReveal("#melindaLocationReviews [data-reviews-panel]", {
              y: 28,
              itemDuration: 0.75,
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
                  duration: 0.8,
                  stagger: 0.1,
                  ease: calmEase,
                  transformOrigin: "left center",
                  scrollTrigger: {
                    trigger: locSection,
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
          const calcSection = el.querySelector<HTMLElement>("#healthCalculator");
          maskReveal(calcSection, "top 86%");
          sectionReveal("#healthCalculator [data-calc-card]", {
            y: 44,
            itemDuration: 0.78,
            start: "top 86%",
          });
          sectionReveal("#healthCalculator [data-calc-step]", {
            y: 22,
            itemDuration: 0.65,
            itemStagger: 0.1,
            start: "top 86%",
          });

          // -------------------------------------------------------------------
          // SECTION 8: JURNAL KESEHATAN (#articleHomepage)
          // -------------------------------------------------------------------
          const articleSection = el.querySelector<HTMLElement>("#articleHomepage");
          maskReveal(articleSection, "top 86%");
          sectionReveal("#articleHomepage [data-article-sidebar]", {
            y: 22,
            itemDuration: 0.68,
            start: "top 88%",
          });
          sectionReveal("#articleHomepage [data-article-card]", {
            y: 52,
            itemDuration: 0.8,
            itemStagger: 0.08,
            start: "top 88%",
          });

          // Belooussoff ordering guarantee: sort by document position & refresh.
          ScrollTrigger.sort();
          ScrollTrigger.refresh();

          return () => {
            scrollTelemetry.stageProgress = 0;
            stageTriggerRef.current = null;
            if (heroStage) delete heroStage.dataset.stageMode;
            if (counterBar) counterBar.style.pointerEvents = "";
            if (heroForeground) {
              heroForeground.style.pointerEvents = "";
              gsap.set(heroForeground, { clearProps: "transform,opacity,visibility" });
            }
            if (heroBgParallax) gsap.set(heroBgParallax, { clearProps: "transform" });
            if (heroScrollCue) gsap.set(heroScrollCue, { clearProps: "transform,opacity,visibility" });
            if (stageBg) gsap.set(stageBg, { clearProps: "transform" });
            if (stageContent) gsap.set(stageContent, { clearProps: "transform" });
            if (darkzoneVeil) gsap.set(darkzoneVeil, { clearProps: "opacity" });
            for (const node of [...stageMasks, stageStats, partnerHead, ...partnerLogos]) {
              if (node) gsap.set(node, { clearProps: "transform,opacity,visibility" });
            }
            if (coeSection) delete coeSection.dataset.showcaseMode;
            coeTriggerRef.current = null;
            for (const tile of coeTiles) {
              gsap.set(tile, { clearProps: "transform,opacity" });
              const img = tile.querySelector<HTMLElement>("[data-coe-img]");
              if (img) gsap.set(img, { clearProps: "transform" });
            }
            if (directorSection) {
              const wipe = directorSection.querySelector<HTMLElement>("[data-melinda-wipe]");
              if (wipe) gsap.set(wipe, { clearProps: "transform" });
              for (const node of directorSection.querySelectorAll<HTMLElement>(
                ".melinda-mask > span, [data-director-reveal], [data-director-photo], [data-director-watermark]",
              )) {
                gsap.set(node, { clearProps: "transform,opacity,visibility" });
              }
            }
          };
        },
      );

      // Recalculate trigger geometry once fonts, images, and window load settle.
      const hashTarget =
        typeof window !== "undefined" && window.location.hash
          ? document.getElementById(decodeURIComponent(window.location.hash.slice(1)))
          : null;
      document.fonts?.ready.then(() => {
        refresh();
        if (hashTarget && el.contains(hashTarget)) hashTarget.scrollIntoView();
      });

      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", onLoad, { once: true });

      const pendingImages = [...el.querySelectorAll("img")].filter((img) => !img.complete);
      for (const img of pendingImages) {
        img.addEventListener("load", refresh, { once: true });
      }

      const cueLink = el.querySelector<HTMLAnchorElement>(
        '[data-hero-scroll-cue] a[href="#counter-bar"]',
      );
      const handleCueClick = (event: MouseEvent) => {
        if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
        const stageSt = stageTriggerRef.current;
        if (stageSt && window.matchMedia("(min-width: 1024px)").matches) {
          event.preventDefault();
          const targetY = stageSt.start + (stageSt.end - stageSt.start) * 0.84;
          gsap.to(window, {
            scrollTo: { y: targetY, autoKill: true },
            duration: 1.05,
            ease: "power2.inOut",
          });
          return;
        }
        const target = el.querySelector<HTMLElement>("#counter-bar");
        if (!target) return;
        event.preventDefault();
        gsap.to(window, {
          scrollTo: { y: target, offsetY: getHeaderHeight() + 8, autoKill: true },
          duration: 0.85,
          ease: "power2.inOut",
        });
      };
      cueLink?.addEventListener("click", handleCueClick);

      return () => {
        window.removeEventListener("load", onLoad);
        cueLink?.removeEventListener("click", handleCueClick);
        for (const img of pendingImages) {
          img.removeEventListener("load", refresh);
        }
        stageTriggerRef.current = null;
        coeTriggerRef.current = null;
        motion.revert();
      };
    },
    { scope },
  );

  const animateArticleCards = contextSafe(() => {
    const el = scope.current;
    if (!el || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const cards = el.querySelectorAll<HTMLElement>("#articleHomepage [data-article-card]");
    if (cards.length === 0) return;
    gsap.fromTo(
      cards,
      { opacity: 0.65, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.42,
        stagger: 0.055,
        ease: "power3.out",
        overwrite: "auto",
        clearProps: "transform,opacity",
      },
    );
  });

  const scrollToCoeSlide = useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % coeCount) + coeCount) % coeCount;
      const trigger = coeTriggerRef.current;

      if (
        trigger &&
        window.matchMedia("(prefers-reduced-motion: no-preference)").matches &&
        window.matchMedia("(min-width: 1024px)").matches
      ) {
        const ratio = coeCount > 1 ? normalized / (coeCount - 1) : 0;
        const targetY = trigger.start + (trigger.end - trigger.start) * ratio;
        gsap.to(window, {
          scrollTo: { y: targetY, autoKill: true },
          duration: 0.65,
          ease: "power2.inOut",
        });
        return;
      }

      const el = scope.current;
      const tiles = el?.querySelectorAll<HTMLElement>("#siloamCoes [data-coe-tile]");
      tiles?.[normalized]?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        inline: "center",
        block: "nearest",
      });
    },
    [coeCount, scope],
  );

  const stepCoeSlide = useCallback(
    (delta: number) => {
      scrollToCoeSlide(activeCoeIdxRef.current + delta);
    },
    [scrollToCoeSlide],
  );

  return {
    scrollToCoeSlide,
    stepCoeSlide,
    animateArticleCards,
  };
}
