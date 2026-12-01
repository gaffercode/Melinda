"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type ReactNode, useId, useLayoutEffect, useRef, useState } from "react";
import styles from "./SectionHookRail.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CORNER = 6;
/** Viewport line that the drawn end of the rail follows while scrolling. */
const READ_LINE = "60%";

interface RailGeometry {
  rail: string;
  hooks: string[];
  /** y of the last hook, where the drawing ends. */
  end: number;
}

/** One vertical rail in the left gutter and a curved hook towards each `[data-hook-anchor]` label. */
function measureRail(root: HTMLElement, svg: SVGSVGElement): RailGeometry | null {
  const anchors = [...root.querySelectorAll<HTMLElement>("[data-hook-anchor]")];
  const box = svg.getBoundingClientRect();
  if (anchors.length === 0 || box.width === 0) return null;
  const x = box.width * 0.35;
  const tip = box.width - 3;
  const r = Math.min(CORNER, tip - x);
  // Every hook lands on the content edge at its label's first line, so labels in a side column
  // (Sambutan at desktop) and wrapped labels (mobile) get the same short hook.
  const ys = anchors.map((anchor) => {
    const rect = anchor.getBoundingClientRect();
    const firstLine = Number.parseFloat(getComputedStyle(anchor).lineHeight) || rect.height;
    return rect.top - box.top + Math.min(rect.height, firstLine) / 2;
  });
  const end = ys[ys.length - 1];
  return {
    rail: `M ${x} 0 V ${end - r}`,
    hooks: ys.map((y) => `M ${x} ${y - r} Q ${x} ${y} ${x + r} ${y} H ${tip}`),
    end,
  };
}

/**
 * Continues the org chart's hook-sidebar line through the sections of /tentang-kami: a dashed rail
 * in the container gutter whose red-orange part is drawn by scrolling, hooking into each section label.
 * Decorative only; the sections read the same without it.
 */
export function SectionHookRail({ className, children }: { className?: string; children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const maskId = `rail-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [geometry, setGeometry] = useState<RailGeometry | null>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const svg = svgRef.current;
    if (!root || !svg) return;
    const update = () => setGeometry(measureRail(root, svg));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || !geometry) return;
      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        // Timeline time is in px of rail, so scroll distance maps 1:1 to drawn length.
        const draw = gsap.timeline({
          scrollTrigger: { trigger: root, start: `top ${READ_LINE}`, end: `top+=${geometry.end} ${READ_LINE}`, scrub: 0.6 },
        });
        const rail = root.querySelector<SVGPathElement>("[data-rail]");
        if (rail) {
          draw.fromTo(rail, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: rail.getTotalLength(), ease: "none", autoRound: false }, 0);
        }
        for (const hook of root.querySelectorAll<SVGPathElement>("[data-rail-hook]")) {
          const start = hook.getPointAtLength(0).y;
          draw.fromTo(hook, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: hook.getTotalLength(), ease: "none", autoRound: false }, start);
        }
      });
      return () => motion.revert();
    },
    { scope: rootRef, dependencies: [geometry], revertOnUpdate: true },
  );

  const paths = geometry ? [geometry.rail, ...geometry.hooks] : [];

  return (
    <div ref={rootRef} className={`${styles.root} ${className ?? ""}`}>
      <svg ref={svgRef} className={styles.lines} aria-hidden="true" focusable="false">
        {geometry ? (
          <>
            <defs>
              <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
                <path className={styles.mask} d={geometry.rail} pathLength={1} data-rail="" />
                {geometry.hooks.map((d) => (
                  <path key={d} className={styles.mask} d={d} pathLength={1} data-rail-hook="" />
                ))}
              </mask>
            </defs>
            <g className={styles.track}>
              {paths.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
            <g className={styles.drawn} mask={`url(#${maskId})`}>
              {paths.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
          </>
        ) : null}
      </svg>
      {children}
    </div>
  );
}
