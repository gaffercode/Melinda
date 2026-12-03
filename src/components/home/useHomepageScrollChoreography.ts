"use client";

import type { RefObject } from "react";
import { useCallback, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  type ChoreographyContext,
  HOME_CHOREOGRAPHY,
  createMaskReveal,
  createSectionReveal,
  getHeaderHeight,
} from "./choreography/shared";
import { registerOpeningStage } from "./choreography/openingStage";
import { registerCoeHorizontalTrack } from "./choreography/coeHorizontalTrack";
import { registerDarkzoneAndDirector } from "./choreography/darkzoneAndDirector";
import { registerLowerSections } from "./choreography/lowerSections";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin);

export { HOME_CHOREOGRAPHY } from "./choreography/shared";

/**
 * Full-page GSAP ScrollTrigger choreography modeled directly after `collection-belooussoff.com`:
 *
 * - Zero React `setState` during scroll: all 6 `#siloamCoes` plates stay mounted inside a
 *   single GPU-composited horizontal `.track`, scrubbed with `scrub: 0.5`, focal grow (`scale`),
 *   and internal image counter-parallax (`x: c * -40`).
 * - Single-parent `#melindaDarkzone` scrubs a GPU opacity veil (`#f7fafb -> #0f172a`)
 *   behind transparent `#siloamServices` + `#patientStories` with zero seam (100% reversible).
 * - `#patientStories` pins briefly on desktop (`refreshPriority: 1`, `scrub: 0.6`) with archive
 *   photo glide, behind-portrait watermark drift, `.melinda-mask` reveal, and crisp `#melindaWipe`.
 * - Explicit `refreshPriority` (`3 -> 2 -> 1`) + `ScrollTrigger.sort()` + `fonts.ready` & `load` refresh.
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

      let unmounted = false;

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

          const ctx: ChoreographyContext = {
            el,
            isWide: Boolean(context.conditions?.wide),
            coeCount,
            stageTriggerRef,
            coeTriggerRef,
            activeCoeIdxRef,
            sectionReveal: createSectionReveal(el, HOME_CHOREOGRAPHY),
            maskReveal: createMaskReveal(HOME_CHOREOGRAPHY),
            tokens: HOME_CHOREOGRAPHY,
          };

          const cleanupOpeningStage = registerOpeningStage(ctx);
          const cleanupCoeHorizontalTrack = registerCoeHorizontalTrack(ctx);
          const cleanupDarkzoneAndDirector = registerDarkzoneAndDirector(ctx);
          registerLowerSections(ctx);

          // Belooussoff ordering guarantee: sort by document position & refresh.
          ScrollTrigger.sort();
          ScrollTrigger.refresh();

          return () => {
            cleanupOpeningStage();
            cleanupCoeHorizontalTrack();
            cleanupDarkzoneAndDirector();
          };
        },
      );

      // Recalculate trigger geometry once fonts, images, and window load settle.
      const hashTarget =
        typeof window !== "undefined" && window.location.hash
          ? document.getElementById(decodeURIComponent(window.location.hash.slice(1)))
          : null;
      document.fonts?.ready.then(() => {
        if (unmounted) return;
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
        unmounted = true;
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
