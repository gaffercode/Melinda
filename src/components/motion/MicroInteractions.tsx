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

type Pull = { x: gsap.QuickToFunc; y: gsap.QuickToFunc };

/**
 * Site-wide micro-interactions, all opt-in by attribute so pages stay plain markup:
 * - a cursor ring that follows a fine pointer (the native cursor stays visible);
 * - `data-magnetic` elements lean toward the pointer (max 12 px) and settle back;
 * - `data-kinetic` headings below the first viewport reveal line by line behind a mask
 *   and skew slightly with scroll velocity.
 * Reduced motion and touch get none of it; the server-rendered text is never hidden.
 */
export function MicroInteractions() {
  const ringRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(FINE_MOTION, () => {
      const ring = ringRef.current;
      if (!ring) return;
      const root = document.documentElement;
      root.dataset.cursor = "on";
      gsap.set(ring, { xPercent: -50, yPercent: -50 });
      const toX = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3.out" });
      const toY = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3.out" });

      // One reusable quickTo pair per magnetic element: pointer moves never create new tweens.
      const pulls = new Map<HTMLElement, Pull>();
      const pullFor = (el: HTMLElement): Pull => {
        let pull = pulls.get(el);
        if (!pull) {
          for (const known of pulls.keys()) if (!known.isConnected) pulls.delete(known);
          pull = {
            x: gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" }),
            y: gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" }),
          };
          pulls.set(el, pull);
        }
        return pull;
      };

      let magnet: HTMLElement | null = null;
      let rest: DOMRect | null = null;
      const release = () => {
        if (magnet) {
          const pull = pullFor(magnet);
          pull.x(0);
          pull.y(0);
        }
        magnet = null;
        rest = null;
      };

      const onMove = (event: PointerEvent) => {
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
          const pull = pullFor(magnet);
          pull.x(clampMagnet((event.clientX - (rest.left + rest.width / 2)) * MAGNET_STRENGTH));
          pull.y(clampMagnet((event.clientY - (rest.top + rest.height / 2)) * MAGNET_STRENGTH));
        }
      };
      const onLeave = () => {
        ring.dataset.state = "hidden";
        release();
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      root.addEventListener("pointerleave", onLeave);
      return () => {
        window.removeEventListener("pointermove", onMove);
        root.removeEventListener("pointerleave", onLeave);
        for (const el of pulls.keys()) {
          gsap.killTweensOf(el, "x,y");
          gsap.set(el, { x: 0, y: 0 });
        }
        pulls.clear();
        delete root.dataset.cursor;
      };
    });
  });

  // Kinetic headings are rebuilt per route; revertOnUpdate restores the original text nodes.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        // Measured in document coordinates, so a client navigation from a scrolled page (before
        // Next resets the scroll) still treats first-viewport headings as on screen and leaves
        // their server-painted text untouched. Headings holding a link or button are skipped:
        // SplitText marks its line wrappers aria-hidden, which must never contain focusable content.
        const headings = gsap.utils
          .toArray<HTMLElement>("[data-kinetic]")
          .filter((el) => el.getBoundingClientRect().top + window.scrollY > window.innerHeight)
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
                // Negative priority: refreshed after page pins so their spacing is counted.
                scrollTrigger: { trigger: heading, start: "top 88%", once: true, refreshPriority: -1 },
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
