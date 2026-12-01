"use client";

import { useEffect, useState } from "react";

/**
 * EasyUI Scroll Progress Nav (adapted from https://easyui.site/components/scroll-progress-nav)
 * 120fps GPU-composited scroll progress hairline anchored to the navbar or article container.
 */
export function ScrollProgressNav({ className = "" }: { className?: string }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none h-[2px] w-full overflow-hidden bg-transparent ${className}`}
    >
      <div
        className="h-full origin-left transition-[opacity] duration-200 will-change-transform"
        style={{
          transform: `scaleX(${progress})`,
          opacity: progress > 0.008 ? 1 : 0,
          background: "linear-gradient(90deg, #078d8f 0%, #078d8f 62%, #f97316 100%)",
        }}
      />
    </div>
  );
}
