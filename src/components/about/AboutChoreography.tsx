"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type ReactNode, useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** One motion vocabulary for /tentang-kami: calm, short, never bouncy. */
export const ABOUT_MOTION = {
  ease: "power3.out",
  duration: 0.8,
  offset: 28,
  stagger: 0.08,
  scrub: 0.6,
  count: 1.4,
} as const;

/**
 * Scroll choreography for the server-rendered /tentang-kami chapters, driven by data attributes:
 * `[data-scrub-words]` fills word by word with scroll, `[data-timeline]` scrubs its hairline
 * progress and marks each `[data-milestone]` it passes, and `[data-count]` counts up once.
 * Everything runs only with `prefers-reduced-motion: no-preference`; the server markup is already
 * the final state, and `useGSAP` reverts every tween and ScrollTrigger on unmount.
 */
export function AboutChoreography({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const refresh = () => ScrollTrigger.refresh();
      const motion = gsap.matchMedia();

      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const { ease, duration, offset, stagger, scrub, count } = ABOUT_MOTION;

        for (const block of el.querySelectorAll<HTMLElement>("[data-scrub-words]")) {
          gsap.fromTo(
            block.querySelectorAll("[data-word]"),
            { opacity: 0.16 },
            { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: block, start: "top 78%", end: "bottom 45%", scrub } },
          );
        }

        for (const timeline of el.querySelectorAll<HTMLElement>("[data-timeline]")) {
          gsap.fromTo(
            timeline.querySelector("[data-timeline-progress]"),
            { scaleY: 0 },
            { scaleY: 1, ease: "none", scrollTrigger: { trigger: timeline, start: "top 62%", end: "bottom 62%", scrub } },
          );
          const milestones = gsap.utils.toArray<HTMLElement>("[data-milestone]", timeline);
          for (const milestone of milestones) {
            milestone.dataset.reached = "false";
            ScrollTrigger.create({
              trigger: milestone,
              start: "top 62%",
              onEnter: () => { milestone.dataset.reached = "true"; },
              onLeaveBack: () => { milestone.dataset.reached = "false"; },
            });
          }
          gsap.set(milestones, { opacity: 0, y: offset });
          ScrollTrigger.batch(milestones, {
            start: "top 86%",
            once: true,
            onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration, ease, stagger, overwrite: true }),
          });
        }

        const counters = gsap.utils.toArray<HTMLElement>("[data-count]", el);
        for (const counter of counters) {
          const value = counter.querySelector<HTMLElement>("[data-count-value]");
          const target = Number(counter.dataset.count);
          if (!value || !Number.isFinite(target)) continue;
          const state = { n: 0 };
          value.textContent = "0";
          gsap.to(state, {
            n: target,
            duration: count,
            ease: "power2.out",
            onUpdate: () => { value.textContent = String(Math.round(state.n)); },
            scrollTrigger: { trigger: counter, start: "top 88%", once: true },
          });
        }

        return () => {
          for (const counter of counters) {
            const value = counter.querySelector<HTMLElement>("[data-count-value]");
            if (value) value.textContent = counter.dataset.count ?? value.textContent;
          }
          for (const milestone of el.querySelectorAll<HTMLElement>("[data-milestone]")) {
            delete milestone.dataset.reached;
          }
        };
      });

      // Trigger positions depend on web fonts and the Director's portrait; measure again once they land.
      document.fonts?.ready.then(refresh);
      const pending = [...el.querySelectorAll("img")].filter((img) => !img.complete);
      for (const img of pending) img.addEventListener("load", refresh, { once: true });

      return () => {
        for (const img of pending) img.removeEventListener("load", refresh);
        motion.revert();
      };
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
