"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { normalizeVelocity, shouldSmoothScroll } from "@/lib/motion/policy";
import { scrollTelemetry } from "@/lib/scroll-telemetry";

gsap.registerPlugin(ScrollTrigger);

const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

/**
 * Site-wide scroll foundation. Lenis smooths the window scroll for fine pointers, runs on
 * `gsap.ticker` (no second rAF loop) and feeds `ScrollTrigger.update` plus the shared
 * `scrollTelemetry` the WebGL stage reads. Touch and reduced-motion visitors keep native
 * scrolling; telemetry is still measured so the stage can react.
 */
export function MotionProvider() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    gsap.ticker.lagSmoothing(0);

    if (!shouldSmoothScroll({ reducedMotion, finePointer })) {
      // Native scroll: measure velocity for the stage and decay it on the ticker, which is
      // attached only while there is velocity left to decay.
      let lastY = window.scrollY;
      let decaying = false;
      const decay = () => {
        scrollTelemetry.velocity *= 0.9;
        if (Math.abs(scrollTelemetry.velocity) < 0.001) {
          scrollTelemetry.velocity = 0;
          gsap.ticker.remove(decay);
          decaying = false;
        }
      };
      const onScroll = () => {
        const y = window.scrollY;
        scrollTelemetry.velocity = normalizeVelocity(y - lastY);
        const max = maxScroll();
        scrollTelemetry.progress = max > 0 ? y / max : 0;
        lastY = y;
        if (!decaying) {
          decaying = true;
          gsap.ticker.add(decay);
        }
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        window.removeEventListener("scroll", onScroll);
        gsap.ticker.remove(decay);
        scrollTelemetry.velocity = 0;
      };
    }

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      anchors: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      // Scrollable regions inside dialogs and widgets keep their own native scrolling.
      prevent: (node) => node.closest("dialog, [data-lenis-prevent]") !== null,
    });
    scrollTelemetry.lenisActive = true;

    lenis.on("scroll", ScrollTrigger.update);
    lenis.on("scroll", (instance: Lenis) => {
      scrollTelemetry.velocity = normalizeVelocity(instance.velocity);
      scrollTelemetry.progress = instance.progress;
    });

    const raf = (time: number) => {
      lenis.raf(time * 1000);
      if (!lenis.isScrolling && scrollTelemetry.velocity !== 0) {
        scrollTelemetry.velocity *= 0.9;
        if (Math.abs(scrollTelemetry.velocity) < 0.001) scrollTelemetry.velocity = 0;
      }
    };
    gsap.ticker.add(raf);

    // A modal <dialog> must freeze the page behind it; resume when the last one closes.
    const syncDialogs = () => {
      if (document.querySelector("dialog[open]")) lenis.stop();
      else lenis.start();
    };
    const dialogObserver = new MutationObserver(syncDialogs);
    dialogObserver.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
    syncDialogs();

    // Pins and late images change the document height; keep Lenis' limit in step.
    const onRefresh = () => lenis.resize();
    ScrollTrigger.addEventListener("refresh", onRefresh);

    return () => {
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      dialogObserver.disconnect();
      gsap.ticker.remove(raf);
      lenis.destroy();
      scrollTelemetry.lenisActive = false;
      scrollTelemetry.velocity = 0;
    };
  }, []);

  return null;
}
