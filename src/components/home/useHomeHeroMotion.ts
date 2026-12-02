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
 * Hero choreography on the homepage, scoped to the hero section through `useGSAP`
 * (a `gsap.context` that reverts every tween and ScrollTrigger on unmount).
 *
 * - The video settles from 105% to 100% once (decorative layer only).
 * - On a client-side navigation to `/`, the eyebrow, headline, quick links, cards and tiles
 *   rise in before the first paint. On a hard load they are already painted by the server,
 *   so they are never hidden: the search box and links are usable from the first second.
 * - Scrolling moves only the background: the video drifts down slightly and the light layer fades.
 * - With `prefers-reduced-motion: reduce` nothing runs and everything shows in its final state.
 */
export function useHomeHeroMotion(scope: RefObject<HTMLElement | null>) {
  // true when this mount hydrates server HTML, false when React renders it on the client.
  const hydrating = useSyncExternalStore(noopSubscribe, () => false, () => true);
  const firstRenderWasHydration = useRef(hydrating);

  useGSAP(
    () => {
      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to("[data-hero-settle]", { scale: 1, ...HERO_MOTION.settle });

        if (!firstRenderWasHydration.current) {
          gsap.from("[data-hero-reveal]", { autoAlpha: 0, clearProps: "opacity,visibility,transform", ...HERO_MOTION.reveal });
        }

        gsap.to("[data-hero-parallax]", {
          yPercent: HERO_MOTION.parallaxYPercent,
          ease: "none",
          scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to("[data-hero-canvas]", {
          autoAlpha: 0,
          ease: "none",
          scrollTrigger: { trigger: scope.current, start: "top top", end: `${HERO_MOTION.canvasFadeEnd * 100}% top`, scrub: true },
        });
        gsap.to("[data-hero-scroll-cue]", {
          autoAlpha: 0,
          y: 6,
          ease: "none",
          scrollTrigger: { trigger: scope.current, start: "top top", end: `${HERO_MOTION.scrollCueFadeEnd * 100}% top`, scrub: true },
        });
      });
      return () => motion.revert();
    },
    { scope },
  );
}
