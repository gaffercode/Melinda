"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { scrollTelemetry } from "@/lib/scroll-telemetry";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const FINE_MOTION = "(pointer: fine) and (prefers-reduced-motion: no-preference)";
const MOTION = "(prefers-reduced-motion: no-preference)";
const INTERACTIVE = "a[href], button, [role='button'], summary, label";
const TEXT_FIELD = "input, textarea, select, [contenteditable='true']";
const FOCUSABLE = "a[href], button, input, select, textarea, [tabindex]";
// Phone links (IGD, admission) never drift away from the pointer.
const NOT_MAGNETIC = 'a[href^="tel:"]';
const MAGNET_STRENGTH = 0.3;
const MAGNET_MAX_PX = 12;
const SKEW_MAX_DEG = 4;

const clampMagnet = gsap.utils.clamp(-MAGNET_MAX_PX, MAGNET_MAX_PX);
const clampSkew = gsap.utils.clamp(-SKEW_MAX_DEG, SKEW_MAX_DEG);

/**
 * Site-wide micro-interactions, all opt-in by attribute so pages stay plain markup:
 * - a cursor ring that follows a fine pointer (the native cursor stays visible);
 * - `data-magnetic` elements lean toward the pointer (max 12 px) and spring back;
 * - `data-kinetic` headings below the first viewport reveal line by line behind a mask
 *   and skew slightly with scroll velocity.
 * Reduced motion and touch get none of it; the server-rendered text is never hidden.
 */
export function MicroInteractions() {
  const ringRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP((_context, contextSafe) => {
    const mm = gsap.matchMedia();
    mm.add(FINE_MOTION, () => {
      const ring = ringRef.current;
      if (!ring || !contextSafe) return;
      const root = document.documentElement;
      root.dataset.cursor = "on";
      gsap.set(ring, { xPercent: -50, yPercent: -50 });
      const toX = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3.out" });
      const toY = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3.out" });

      let magnet: HTMLElement | null = null;
      let rest: DOMRect | null = null;

      const release = () => {
        if (magnet) gsap.to(magnet, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.45)", overwrite: "auto" });
        magnet = null;
        rest = null;
      };

      const onMove = contextSafe((event: PointerEvent) => {
        toX(event.clientX);
        toY(event.clientY);
        const target = event.target instanceof Element ? event.target : null;
        ring.dataset.state = target?.closest(TEXT_FIELD) ? "text" : target?.closest(INTERACTIVE) ? "link" : "default";

        const candidate = target?.closest<HTMLElement>("[data-magnetic]") ?? null;
        const next = candidate && !candidate.matches(NOT_MAGNETIC) && !candidate.querySelector(NOT_MAGNETIC) ? candidate : null;
        if (next !== magnet) {
          release();
          magnet = next;
          rest = next ? next.getBoundingClientRect() : null;
        }
        if (magnet && rest) {
          gsap.to(magnet, {
            x: clampMagnet((event.clientX - (rest.left + rest.width / 2)) * MAGNET_STRENGTH),
            y: clampMagnet((event.clientY - (rest.top + rest.height / 2)) * MAGNET_STRENGTH),
            duration: 0.3,
            ease: "power3.out",
            overwrite: "auto",
          });
        }
      });
      const onLeave = contextSafe(() => {
        ring.dataset.state = "hidden";
        release();
      });

      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      return () => {
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", onLeave);
        delete root.dataset.cursor;
      };
    });
  });

  // Kinetic headings are rebuilt per route; revertOnUpdate restores the original text nodes.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        // Headings already on screen at mount keep their server-painted text untouched, and
        // headings that hold a link or button are skipped: SplitText marks its line wrappers
        // aria-hidden, which must never contain focusable content.
        const headings = gsap.utils
          .toArray<HTMLElement>("[data-kinetic]")
          .filter((el) => el.getBoundingClientRect().top > window.innerHeight)
          .filter((el) => !el.querySelector(FOCUSABLE));
        const splits = headings.map((heading) =>
          SplitText.create(heading, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: 0.9,
                stagger: 0.08,
                ease: "power3.out",
                scrollTrigger: { trigger: heading, start: "top 88%", once: true },
              }),
          }),
        );

        const skewers = headings.map((heading) => gsap.quickTo(heading, "skewY", { duration: 0.45, ease: "power3.out" }));
        let lastSkew = 0;
        const tick = () => {
          const skew = clampSkew(scrollTelemetry.velocity * SKEW_MAX_DEG);
          // At rest the target stays 0, so idle frames write nothing.
          if (Math.abs(skew - lastSkew) < 0.01) return;
          lastSkew = skew;
          for (const set of skewers) set(skew);
        };
        if (skewers.length > 0) gsap.ticker.add(tick);

        return () => {
          gsap.ticker.remove(tick);
          for (const split of splits) split.revert();
        };
      });
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return <div ref={ringRef} className="cursor-ring" aria-hidden="true" data-state="hidden" />;
}
