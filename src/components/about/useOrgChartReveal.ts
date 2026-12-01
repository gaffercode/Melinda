"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type RefObject, useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Pixels per second a connector grows. One speed for every line, so the tree grows as one flow. */
const LINE_SPEED = 420;
/** Seconds a box takes to fade in; it starts a little before its line arrives so the two meet. */
const NODE_FADE = 0.5;
const NODE_LEAD = 0.12;
/** Pixels per second the highlighted reporting line extends when the active box changes. */
const HOOK_SPEED = 1100;

/**
 * Reveals the chart once when it scrolls into view, as one continuous growth from the Director down
 * (Gaffer, 2026-12-01: "buat halus"). Every connector draws at the same speed and starts the moment
 * its parent's line arrives, so siblings share one moving tip and nothing waits for a whole level to
 * finish. Each box fades in as its line reaches it. The whole sequence plays under one gentle ease.
 *
 * Runs only after the connectors have been measured (`ready`). With `prefers-reduced-motion: reduce`
 * nothing is animated and the chart shows in its final state. `useGSAP` reverts every tween and the
 * ScrollTrigger on unmount.
 */
export function useOrgChartReveal(scope: RefObject<HTMLElement | null>, ready: boolean) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root || !ready) return;

      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const tokens = getComputedStyle(root);
        const distance = Number.parseFloat(tokens.getPropertyValue("--motion-distance"));
        const ease = tokens.getPropertyValue("--motion-gsap-ease").trim().replaceAll('"', "");

        const growth = gsap.timeline({ paused: true });
        // Seconds at which each box's line reaches it. Items are in document order, parents first.
        const arrival = new Map<string, number>();

        for (const item of root.querySelectorAll<HTMLElement>("[data-org-item]")) {
          const id = item.dataset.orgItem ?? "";
          const start = arrival.get(item.dataset.parent ?? "") ?? 0;
          const link = root.querySelector<SVGPathElement>(`[data-org-link="${id}"]`);
          let end = start;

          if (link) {
            const draw = link.getTotalLength() / LINE_SPEED;
            // autoRound: false, or GSAP rounds the px offset to whole numbers and a 0–1 line just pops in.
            growth.fromTo(link, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: draw, ease: "none", autoRound: false }, start);
            end = start + draw;
          }
          arrival.set(id, end);

          growth.fromTo(
            item.querySelector(":scope > [data-org-node]"),
            { autoAlpha: 0, y: distance },
            { autoAlpha: 1, y: 0, duration: NODE_FADE, ease, clearProps: "transform,opacity,visibility" },
            Math.max(0, end - NODE_LEAD),
          );
        }

        gsap.to(growth, {
          progress: 1,
          duration: growth.duration(),
          ease: "sine.inOut",
          scrollTrigger: { trigger: root, start: "top 80%", once: true },
        });
      });

      return () => motion.revert();
    },
    { scope, dependencies: [ready] },
  );
}

/**
 * Extends the highlighted reporting line like a hook sidebar (RareUI "Hook Sidebar", Gaffer
 * 2026-12-01): when the active box changes, connectors shared with the previous line stay drawn and
 * only the new ones grow, top-down at one speed, easing out as the line hooks into the box.
 *
 * `activeIds` are the connectors of the line in top-down order; each has a mask path
 * `[data-org-hook]`. With reduced motion the line simply appears.
 */
export function useHookLine(scope: RefObject<HTMLElement | null>, activeIds: readonly string[]) {
  const previous = useRef<ReadonlySet<string>>(new Set());

  useGSAP(
    () => {
      const root = scope.current;
      const before = previous.current;
      previous.current = new Set(activeIds);
      const fresh = activeIds.filter((id) => !before.has(id));
      if (!root || fresh.length === 0) return;

      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const extend = gsap.timeline({ paused: true });
        for (const id of fresh) {
          const mask = root.querySelector<SVGPathElement>(`[data-org-hook="${id}"]`);
          if (!mask) continue;
          extend.fromTo(
            mask,
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: mask.getTotalLength() / HOOK_SPEED, ease: "none", autoRound: false },
          );
        }
        gsap.to(extend, { progress: 1, duration: extend.duration(), ease: "power2.out" });
      });
      return () => motion.revert();
    },
    { scope, dependencies: [activeIds.join(">")], revertOnUpdate: true },
  );
}
