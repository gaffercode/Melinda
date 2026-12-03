import type { RefObject } from "react";
import { gsap } from "gsap";
import type { ScrollTrigger } from "gsap/ScrollTrigger";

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

export type HomeChoreographyTokens = typeof HOME_CHOREOGRAPHY;

export interface SectionRevealOptions {
  y?: number;
  itemDuration?: number;
  itemStagger?: number;
  itemEase?: string;
  start?: string;
}

export type SectionRevealFn = (selector: string, options?: SectionRevealOptions) => void;
export type MaskRevealFn = (sectionEl: HTMLElement | null, start?: string) => void;

export interface ChoreographyContext {
  el: HTMLElement;
  isWide: boolean;
  coeCount: number;
  stageTriggerRef: RefObject<ScrollTrigger | null>;
  coeTriggerRef: RefObject<ScrollTrigger | null>;
  activeCoeIdxRef: RefObject<number>;
  sectionReveal: SectionRevealFn;
  maskReveal: MaskRevealFn;
  tokens: HomeChoreographyTokens;
}

export function getHeaderHeight(): number {
  if (typeof window === "undefined") return 104;
  return (
    Number.parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue("--site-header-height"),
    ) || 104
  );
}

export function createSectionReveal(
  el: HTMLElement,
  tokens: HomeChoreographyTokens,
): SectionRevealFn {
  const { ease, tileDuration, tileOffset, stagger } = tokens;

  return (
    selector: string,
    {
      y = tileOffset,
      itemDuration = tileDuration,
      itemStagger = stagger,
      itemEase = ease,
      start = "top 86%",
    }: SectionRevealOptions = {},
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
}

export function createMaskReveal(tokens: HomeChoreographyTokens): MaskRevealFn {
  const { ease, maskDuration } = tokens;

  return (sectionEl: HTMLElement | null, start = "top 86%") => {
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
}
