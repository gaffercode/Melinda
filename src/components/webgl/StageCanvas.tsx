"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CHAPTER_ORDER, type ChapterName } from "@/webgl/chapters";
import type { StageHandle } from "@/webgl/engine";
import { stageState } from "@/webgl/stage-state";
import { pickStageTier } from "@/webgl/tier";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CALM_INDEX = CHAPTER_ORDER.indexOf("calm");

const chapterIndex = (el: HTMLElement): number =>
  CHAPTER_ORDER.indexOf((el.dataset.stageChapter ?? "") as ChapterName);

/**
 * The one WebGL canvas behind every route (fixed, inset 0, z-index 0, no pointer events).
 * The initial HTML paints a CSS gradient; three.js loads only after `load` + idle and only
 * when the tier allows it. Sections opt into camera chapters with data-stage-chapter.
 */
export function StageCanvas() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<StageHandle | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const tier = pickStageTier({
      reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      webgl: typeof WebGLRenderingContext !== "undefined",
      saveData: connection?.saveData === true,
      width: window.innerWidth,
      cores: navigator.hardwareConcurrency || 4,
    });
    if (tier.tier === "off") return;

    let cancelled = false;
    let idleId = 0;
    let timeoutId = 0;

    const boot = async () => {
      const { createStage } = await import("@/webgl/engine");
      const canvas = canvasRef.current;
      if (cancelled || !canvas) return;
      try {
        stageRef.current = createStage(canvas, tier);
        rootRef.current?.setAttribute("data-state", "ready");
      } catch {
        // No usable WebGL context: the CSS gradient stays as the backdrop.
      }
    };
    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") idleId = window.requestIdleCallback(() => void boot(), { timeout: 2000 });
      else timeoutId = window.setTimeout(() => void boot(), 600);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    const onPointer = (event: PointerEvent) => {
      stageState.pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      stageState.pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
      stageRef.current?.wake();
    };
    const onScroll = () => stageRef.current?.wake();
    const onResize = () => stageRef.current?.resize();
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (idleId) window.cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      stageRef.current?.dispose();
      stageRef.current = null;
    };
  }, []);

  // Rebuild the chapter triggers for every route; useGSAP reverts the previous page's set.
  useGSAP(
    () => {
      const markers = gsap.utils
        .toArray<HTMLElement>("[data-stage-chapter]")
        .filter((el) => chapterIndex(el) >= 0);
      const wake = () => stageRef.current?.wake();

      if (markers.length === 0) {
        gsap.to(stageState, { chapter: CALM_INDEX, duration: 1.2, ease: "power2.out", overwrite: true, onUpdate: wake });
        return;
      }

      stageState.chapter = chapterIndex(markers[0]);
      markers.forEach((el, i) => {
        if (i === 0) return;
        gsap.fromTo(
          stageState,
          { chapter: chapterIndex(markers[i - 1]) },
          {
            chapter: chapterIndex(el),
            ease: "none",
            immediateRender: false,
            onUpdate: wake,
            scrollTrigger: { trigger: el, start: "top bottom", end: "top 30%", scrub: 1.5 },
          },
        );
      });
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return (
    <div ref={rootRef} className="stage-root" aria-hidden="true" data-state="idle">
      <canvas ref={canvasRef} className="stage-canvas" />
    </div>
  );
}
