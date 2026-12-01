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
 * progress and marks each `[data-milestone]` it passes, `[data-journey]` is pinned from 1024 px while its track
 * slides sideways, and `[data-count]` counts up once.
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

      motion.add({ calm: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 1024px)" }, (context) => {
        if (!context.conditions?.calm) return;
        const { ease, duration, offset, stagger, scrub, count } = ABOUT_MOTION;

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

        // Story from 2011 onwards (Gaffer, 2026-12-01): pin the section and slide its track to the left while the page
        // scrolls, so the chapters move in from the right; the page scrolls down again after the motto. Created here,
        // between the timeline above and the counters below, so ScrollTrigger refreshes in page order.
        const journey = el.querySelector<HTMLElement>("[data-journey]");
        const frame = journey?.querySelector<HTMLElement>("[data-journey-frame]");
        const track = journey?.querySelector<HTMLElement>("[data-journey-track]");
        const panels = journey ? gsap.utils.toArray<HTMLElement>("[data-panel]", journey) : [];
        if (context.conditions?.wide && journey && frame && track) {
          journey.dataset.mode = "horizontal";
          const header = () => Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--site-header-height")) || 0;
          const distance = () => {
            const style = getComputedStyle(frame);
            const inner = frame.clientWidth - Number.parseFloat(style.paddingLeft) - Number.parseFloat(style.paddingRight);
            return Math.max(0, track.scrollWidth - inner);
          };
          const slide = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: journey,
              pin: true,
              start: () => `top top+=${header()}`,
              end: () => `+=${distance()}`,
              scrub,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });
          slide
            .to(track, { x: () => -distance() }, 0)
            .fromTo(journey.querySelector("[data-journey-progress]"), { scaleX: 0 }, { scaleX: 1 }, 0);
          for (const panel of panels) {
            panel.dataset.reached = "false";
            ScrollTrigger.create({
              trigger: panel,
              containerAnimation: slide,
              start: "left 75%",
              onEnter: () => { panel.dataset.reached = "true"; },
              onLeaveBack: () => { panel.dataset.reached = "false"; },
            });
          }
        }

        // Filosofi pelayanan sits below the pinned journey; created after the pin so its start includes the pin spacing.
        for (const block of el.querySelectorAll<HTMLElement>("[data-scrub-words]")) {
          gsap.fromTo(
            block.querySelectorAll("[data-word]"),
            { opacity: 0.16 },
            { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: block, start: "top 78%", end: "bottom 45%", scrub } },
          );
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
          for (const milestone of el.querySelectorAll<HTMLElement>("[data-milestone], [data-panel]")) {
            delete milestone.dataset.reached;
          }
          if (journey) delete journey.dataset.mode;
        };
      });

      // Trigger positions depend on web fonts and the Director's portrait; measure again once they land.
      // The browser jumps to a #chapter before the pinned story adds its scroll length above it, so jump again once measured.
      const hashTarget = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
      document.fonts?.ready.then(() => {
        refresh();
        if (hashTarget && el.contains(hashTarget)) hashTarget.scrollIntoView();
      });
      const pending = [...el.querySelectorAll("img")].filter((img) => !img.complete);
      for (const img of pending) img.addEventListener("load", refresh, { once: true });
      // Opening or closing a "Baca selengkapnya" chapter changes the page height. `toggle` does not bubble.
      el.addEventListener("toggle", refresh, true);

      return () => {
        el.removeEventListener("toggle", refresh, true);
        for (const img of pending) img.removeEventListener("load", refresh);
        motion.revert();
      };
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
