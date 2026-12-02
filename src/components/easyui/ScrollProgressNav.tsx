"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * EasyUI Scroll Progress Nav — upgraded to GSAP ScrollTrigger.
 * Drives `scaleX` directly on the GPU compositor with zero React re-renders per scroll frame.
 */
export function ScrollProgressNav({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const bar = barRef.current;
      if (!bar) return;

      const motion = gsap.matchMedia();

      motion.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(bar, { scaleX: 0, opacity: 0 });
        gsap.to(bar, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            start: 0,
            end: "max",
            scrub: 0.15,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              bar.style.opacity = self.progress > 0.008 ? "1" : "0";
            },
          },
        });
      });

      motion.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(bar, { scaleX: 0, opacity: 0 });
        ScrollTrigger.create({
          start: 0,
          end: "max",
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            bar.style.transform = `scaleX(${self.progress})`;
            bar.style.opacity = self.progress > 0.008 ? "1" : "0";
          },
        });
      });

      const refreshId = window.requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => {
        window.cancelAnimationFrame(refreshId);
        motion.revert();
      };
    },
    { scope: trackRef, dependencies: [pathname], revertOnUpdate: true },
  );

  return (
    <div
      ref={trackRef}
      data-scroll-progress-nav
      aria-hidden="true"
      className={`pointer-events-none h-[2px] w-full overflow-hidden bg-transparent ${className}`}
    >
      <div
        ref={barRef}
        data-scroll-progress-bar
        className="h-full origin-left opacity-0 transition-opacity duration-200 will-change-transform motion-reduce:transition-none"
        style={{
          transform: "scaleX(0)",
          background: "linear-gradient(90deg, #067577 0%, #078d8f 62%, #f97316 100%)",
        }}
      />
    </div>
  );
}
