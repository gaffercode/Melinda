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
 * The initial HTML paints a CSS gradient. When the tier allows it and the route has a transparent
 * [data-stage-window] section, three.js loads at load + idle, and the engine renders only while
 * such a window is visible: elsewhere solid reading surfaces cover the canvas.
 * Sections drive camera chapters with data-stage-chapter.
 */
export function StageCanvas() {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<StageHandle | null>(null);
  const requestBootRef = useRef<() => void>(() => {});
  const pathname = usePathname();

  useEffect(() => {
    // gsap.matchMedia re-runs this when reduced motion or the mobile breakpoint changes
    // mid-session: the old stage is disposed and the right tier (or none) takes over. It runs a
    // callback only while one condition matches, so `always` covers a phone with motion allowed.
    const mm = gsap.matchMedia();
    mm.add({ always: "all", reduce: "(prefers-reduced-motion: reduce)", wide: "(min-width: 1024px)" }, (context) => {
      const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
      const tier = pickStageTier({
        reducedMotion: context.conditions?.reduce === true,
        webgl: typeof WebGLRenderingContext !== "undefined",
        saveData: connection?.saveData === true,
        width: window.innerWidth,
        cores: navigator.hardwareConcurrency || 4,
      });
      if (tier.tier === "off") return;

      let cancelled = false;
      let requested = false;
      let idleId = 0;
      let timeoutId = 0;
      let canvas: HTMLCanvasElement | null = null;

      const boot = async () => {
        const { createStage } = await import("@/webgl/engine");
        const root = rootRef.current;
        if (cancelled || !root) return;
        // A fresh canvas per stage: dispose() forces context loss, so a canvas is never reused.
        canvas = document.createElement("canvas");
        canvas.className = "stage-canvas";
        root.append(canvas);
        try {
          stageRef.current = createStage(canvas, tier);
          // Commit the new canvas' opacity 0 first, so data-state="ready" fades it in.
          canvas.getBoundingClientRect();
          root.setAttribute("data-state", "ready");
        } catch {
          // No usable WebGL context: the CSS gradient stays as the backdrop.
          canvas.remove();
          canvas = null;
        }
      };
      const schedule = () => {
        if (typeof window.requestIdleCallback === "function") idleId = window.requestIdleCallback(() => void boot(), { timeout: 2000 });
        else timeoutId = window.setTimeout(() => void boot(), 600);
      };
      // Boot once per tier, after load + idle.
      requestBootRef.current = () => {
        if (requested) return;
        requested = true;
        if (document.readyState === "complete") schedule();
        else window.addEventListener("load", schedule, { once: true });
      };
      // Boot at load + idle on any route that has a stage window, before the visitor scrolls to
      // it: booting when the window entered the viewport froze the scroll for ~150 ms.
      if (document.querySelector("[data-stage-window]")) requestBootRef.current();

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
        requestBootRef.current = () => {};
        window.removeEventListener("load", schedule);
        if (idleId) window.cancelIdleCallback(idleId);
        if (timeoutId) window.clearTimeout(timeoutId);
        window.removeEventListener("pointermove", onPointer);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        stageRef.current?.dispose();
        stageRef.current = null;
        canvas?.remove();
        canvas = null;
        rootRef.current?.setAttribute("data-state", "idle");
      };
    });
    return () => mm.revert();
  }, []);

  // Per route: window visibility, a hard cut to the page's first chapter, and the scrubbed
  // chapter triggers. useGSAP reverts the previous page's set on every pathname change.
  useGSAP(
    () => {
      const wake = () => stageRef.current?.wake();

      const windows = gsap.utils.toArray<HTMLElement>("[data-stage-window]");
      const visible = new Set<Element>();
      stageState.windowsInView = 0;
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        stageState.windowsInView = visible.size;
        if (visible.size > 0) wake();
      });
      for (const el of windows) observer.observe(el);
      if (windows.length > 0) requestBootRef.current();

      const markers = gsap.utils
        .toArray<HTMLElement>("[data-stage-chapter]")
        .filter((el) => chapterIndex(el) >= 0);
      stageState.chapter = markers.length > 0 ? chapterIndex(markers[0]) : CALM_INDEX;
      stageState.cut += 1;
      wake();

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
            // Negative priority: refreshed after page pins so their spacing is counted.
            scrollTrigger: { trigger: el, start: "top bottom", end: "top 30%", scrub: 1.5, refreshPriority: -1 },
          },
        );
      });

      return () => {
        observer.disconnect();
        stageState.windowsInView = 0;
      };
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return (
    <div ref={rootRef} className="stage-root" aria-hidden="true" data-state="idle" />
  );
}
