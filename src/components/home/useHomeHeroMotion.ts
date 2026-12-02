"use client";

import type { RefObject } from "react";
import { useRef, useSyncExternalStore } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Timing and distances for the homepage hero (one place to tune). */
export const HERO_MOTION = {
  settle: { duration: 1.8, ease: "power2.out" },
  reveal: { y: 18, duration: 0.7, stagger: 0.08, ease: "power3.out" },
  parallaxYPercent: 4,
  canvasFadeEnd: 0.7,
  scrollCueFadeEnd: 0.18,
} as const;

const noopSubscribe = () => () => {};

/**
 * Hero entrance & compact-viewport fallback motion scoped to `#homepage` via `useGSAP`.
 *
 * - On desktop (`>= 1024px`, motion allowed), `useHomepageScrollChoreography` pins `#heroStage`
 *   so the inpatient room photo + Three.js GLSL shader stay locked still while the foreground UI
 *   and `#counter-bar` sheet glide over it (Belooussoff opening pattern).
 * - On compact screens (`< 1024px`), lightweight background parallax runs cleanly without pinning.
 * - On a hard load, server-painted copy is never hidden; client navigation rises in cleanly.
 */
export function useHomeHeroMotion(scope: RefObject<HTMLElement | null>) {
  const hydrating = useSyncExternalStore(noopSubscribe, () => false, () => true);
  const firstRenderWasHydration = useRef(hydrating);

  useGSAP(
    () => {
      const motion = gsap.matchMedia();
      motion.add(
        {
          calm: "(prefers-reduced-motion: no-preference)",
          compact: "(max-width: 1023px)",
        },
        (context) => {
          if (!context.conditions?.calm) return;

          gsap.to("[data-hero-settle]", { scale: 1, ...HERO_MOTION.settle });

          if (!firstRenderWasHydration.current) {
            gsap.from("[data-hero-reveal]", {
              autoAlpha: 0,
              clearProps: "opacity,visibility,transform",
              ...HERO_MOTION.reveal,
            });
          }

          if (context.conditions?.compact) {
            gsap.to("[data-hero-parallax]", {
              yPercent: HERO_MOTION.parallaxYPercent,
              ease: "none",
              scrollTrigger: {
                trigger: scope.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            });
            gsap.to("[data-hero-canvas]", {
              autoAlpha: 0,
              ease: "none",
              scrollTrigger: {
                trigger: scope.current,
                start: "top top",
                end: `${HERO_MOTION.canvasFadeEnd * 100}% top`,
                scrub: true,
              },
            });
            gsap.to("[data-hero-scroll-cue]", {
              autoAlpha: 0,
              y: 6,
              ease: "none",
              scrollTrigger: {
                trigger: scope.current,
                start: "top top",
                end: `${HERO_MOTION.scrollCueFadeEnd * 100}% top`,
                scrub: true,
              },
            });
          }
        },
      );
      return () => motion.revert();
    },
    { scope },
  );
}
