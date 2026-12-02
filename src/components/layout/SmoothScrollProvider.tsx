"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollTelemetry } from "@/lib/scroll-telemetry";

gsap.registerPlugin(ScrollTrigger);

function hasScrollableAncestor(target: EventTarget | null, deltaY: number): boolean {
  let node = target instanceof HTMLElement ? target : null;
  while (node && node !== document.body && node !== document.documentElement) {
    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    if (
      (overflowY === "auto" || overflowY === "scroll") &&
      node.scrollHeight > node.clientHeight + 2
    ) {
      const atTop = node.scrollTop <= 0 && deltaY < 0;
      const atBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 1 && deltaY > 0;
      if (!atTop && !atBottom) return true;
    }
    node = node.parentElement;
  }
  return false;
}

/**
 * Silky 60–120fps inertial wheel smoothing synced directly to `gsap.ticker`
 * (`lagSmoothing(0)`) so Windows discrete mouse-wheel notches glide seamlessly
 * through pinned GSAP ScrollTriggers without fighting native scrollbars,
 * keyboard navigation, `<dialog open>`, or touch devices.
 */
export function SmoothScrollProvider() {
  useEffect(() => {
    const allowMotion = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!allowMotion || !finePointer) return;

    let currentY = window.scrollY || 0;
    let targetY = currentY;
    let active = false;
    let lastWrittenY = currentY;

    gsap.ticker.lagSmoothing(0);

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const syncFromNative = () => {
      const y = window.scrollY || 0;
      if (Math.abs(y - lastWrittenY) > 2) {
        active = false;
        currentY = y;
        targetY = y;
        lastWrittenY = y;
      }
    };

    const onWheel = (event: WheelEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey) return;
      if (document.querySelector("dialog[open]")) return;
      if (hasScrollableAncestor(event.target, event.deltaY)) return;

      const scale =
        event.deltaMode === 1 ? 32 : event.deltaMode === 2 ? window.innerHeight : 1;
      const delta = event.deltaY * scale;
      if (!Number.isFinite(delta) || Math.abs(delta) < 0.01) return;

      event.preventDefault();
      if (!active) {
        currentY = window.scrollY || 0;
        targetY = currentY;
      }
      targetY = Math.min(maxScroll(), Math.max(0, targetY + delta));
      active = true;
    };

    const stopInertia = () => {
      active = false;
      currentY = window.scrollY || 0;
      targetY = currentY;
      lastWrittenY = currentY;
    };

    const tick = (_time: number, deltaMs: number) => {
      const dt = Math.min(0.05, Math.max(0.001, deltaMs / 1000));
      const max = maxScroll();

      if (active) {
        targetY = Math.min(max, Math.max(0, targetY));
        const diff = targetY - currentY;
        if (Math.abs(diff) < 0.35) {
          currentY = targetY;
          active = false;
        } else {
          // Frame-rate-independent exponential damping (silky at 60/120/144Hz).
          const alpha = 1 - Math.exp(-9.5 * dt);
          currentY += diff * alpha;
        }
        lastWrittenY = currentY;
        window.scrollTo(0, currentY);
        ScrollTrigger.update();

        const rawVel = Math.max(-1, Math.min(1, diff / 420));
        scrollTelemetry.velocity += (rawVel - scrollTelemetry.velocity) * 0.25;
      } else {
        scrollTelemetry.velocity *= Math.exp(-8 * dt);
        if (Math.abs(scrollTelemetry.velocity) < 0.001) scrollTelemetry.velocity = 0;
      }

      const liveY = window.scrollY || 0;
      scrollTelemetry.progress = max > 0 ? Math.min(1, Math.max(0, liveY / max)) : 0;
    };

    gsap.ticker.add(tick);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", syncFromNative, { passive: true });
    window.addEventListener("mousedown", stopInertia, { passive: true });
    window.addEventListener("keydown", stopInertia, { passive: true });
    window.addEventListener("touchstart", stopInertia, { passive: true });

    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", syncFromNative);
      window.removeEventListener("mousedown", stopInertia);
      window.removeEventListener("keydown", stopInertia);
      window.removeEventListener("touchstart", stopInertia);
      scrollTelemetry.velocity = 0;
    };
  }, []);

  return null;
}
