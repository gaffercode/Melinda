"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP);

export function NestTimelineMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useGSAP((_context, contextSafe) => {
    const root = scope.current;
    if (!root || !contextSafe) return;
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const tokens = getComputedStyle(root);
      const duration = Number.parseFloat(tokens.getPropertyValue("--motion-standard")) / 1000;
      const ease = tokens.getPropertyValue("--motion-gsap-ease").trim().replaceAll('"', "");
      const activate = contextSafe((event: Event) => {
        if (!(event.target instanceof Element)) return;
        const item = event.target.closest("button");
        const rail = item?.querySelector("[data-stage-rail]");
        const marker = item?.querySelector("[data-stage-marker]");
        if (!rail || !marker) return;
        if (gsap.isTweening(rail) || gsap.isTweening(marker)) return;
        gsap.timeline({ defaults: { duration, ease } })
          .fromTo(rail, { scaleX: 0.4 }, { scaleX: 1, clearProps: "transform" })
          .fromTo(marker, { opacity: 0.7 }, { opacity: 1, clearProps: "opacity" }, "<0.06");
      });
      root.addEventListener("click", activate);
      return () => {
        root.removeEventListener("click", activate);
        gsap.killTweensOf(root.querySelectorAll("[data-stage-rail], [data-stage-marker]"));
        gsap.set(root.querySelectorAll("[data-stage-rail], [data-stage-marker]"), { clearProps: "transform,opacity" });
      };
    });
    return () => motion.revert();
  }, { scope });

  return <div ref={scope}>{children}</div>;
}
