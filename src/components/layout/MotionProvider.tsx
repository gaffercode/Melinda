"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { normalizeVelocity, shouldSmoothScroll } from "@/lib/motion/policy";
import { scrollTelemetry } from "@/lib/scroll-telemetry";

gsap.registerPlugin(ScrollTrigger);

const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

// Keys that scroll or move focus: native scrolling must take over at once, not after inertia.
const NAV_KEYS = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " ", "Tab"]);

/** Native scroll: measure velocity for the stage, decaying it only while there is some left. */
function startNativeTelemetry(): () => void {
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

/** Lenis smooths the window scroll on gsap.ticker (no second rAF loop) and feeds ScrollTrigger. */
function startLenis(): () => void {
  const lenis = new Lenis({
    autoRaf: false,
    lerp: 0.085,
    smoothWheel: true,
    syncTouch: false,
    // Hash links stay native: Lenis' anchor handler ignores defaultPrevented, so it fought page
    // handlers that own their link (the homepage scroll cue tweens into its pin).
    anchors: false,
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

  // Keyboard and scrollbar scrolling win immediately: settle Lenis where the page is now.
  // stop() + start() drops the inertia and re-reads the scroll position. An immediate scrollTo
  // would also swallow the next native scroll event, so Lenis missed a hash jump and the next
  // wheel notch eased back from the old position.
  const settle = () => {
    if (!lenis.isScrolling) return;
    lenis.stop();
    lenis.start();
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (NAV_KEYS.has(event.key)) settle();
  };
  const onPointerDown = (event: PointerEvent) => {
    // A press beyond the layout width lands on the page scrollbar.
    if (event.clientX >= document.documentElement.clientWidth) settle();
  };
  // Same-page hash links jump natively (anchors: false). Settle first, in the capture phase before
  // any page handler, or the wheel inertia still running pulls the page back from the target.
  // Then re-read the position on the jump's own scroll event: at once for a plain <a href="#…">,
  // later for a next/link that the router scrolls. A click in the frame where Lenis' own easing
  // completes lands while Lenis ignores the next native scroll event, the jump's, so it would keep
  // the old position and ease the next notch back from it. Lenis' scroll listener runs first.
  let disarmResync = () => {};
  const onClickCapture = (event: MouseEvent) => {
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href*='#']") : null;
    if (!link) return;
    const url = new URL(link.href);
    if (!url.hash || url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;
    settle();
    disarmResync();
    const resync = () => {
      disarmResync();
      // A wheel scroll started since is Lenis' own; a modal dialog keeps Lenis stopped.
      if (lenis.isStopped || lenis.isScrolling === "smooth") return;
      lenis.stop();
      lenis.start();
    };
    // A link to where the page already is never scrolls: stop waiting after a while.
    const expiry = window.setTimeout(() => disarmResync(), 2000);
    window.addEventListener("scroll", resync, { passive: true });
    disarmResync = () => {
      window.clearTimeout(expiry);
      window.removeEventListener("scroll", resync);
      disarmResync = () => {};
    };
  };
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("pointerdown", onPointerDown, { passive: true });
  window.addEventListener("click", onClickCapture, { capture: true });

  // A modal <dialog> must freeze the page behind it; resume when the last one closes.
  const syncDialogs = () => {
    if (document.querySelector("dialog[open]")) lenis.stop();
    else lenis.start();
  };
  const dialogObserver = new MutationObserver(syncDialogs);
  dialogObserver.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
  syncDialogs();

  // Pins and late images change the document height; re-measure Lenis' limit without
  // touching its target. lenis.resize() would also reset targetScroll to the current scroll and
  // drop every pending wheel delta: with a ScrollTrigger refresh per lazy image load mid-scroll,
  // that made the scroll stall and surge (measured: ~1,000 px of wheel input lost per page).
  const onRefresh = () => lenis.dimensions.resize();
  ScrollTrigger.addEventListener("refresh", onRefresh);

  return () => {
    ScrollTrigger.removeEventListener("refresh", onRefresh);
    dialogObserver.disconnect();
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("pointerdown", onPointerDown);
    window.removeEventListener("click", onClickCapture, { capture: true });
    disarmResync();
    gsap.ticker.remove(raf);
    lenis.destroy();
    scrollTelemetry.lenisActive = false;
    scrollTelemetry.velocity = 0;
  };
}

/**
 * Site-wide scroll foundation. Lenis runs for fine pointers with motion allowed; touch and
 * reduced-motion visitors keep native scrolling with velocity still measured for the stage.
 * gsap.matchMedia swaps between the two when either preference changes mid-session.
 */
export function MotionProvider() {
  useEffect(() => {
    gsap.ticker.lagSmoothing(0);
    const mm = gsap.matchMedia();
    // gsap runs a matchMedia callback only while one condition matches; `always` keeps it running
    // on a coarse pointer with motion allowed, which matches neither `fine` nor `reduce`.
    mm.add({ always: "all", fine: "(pointer: fine)", reduce: "(prefers-reduced-motion: reduce)" }, (context) => {
      const smooth = shouldSmoothScroll({
        reducedMotion: context.conditions?.reduce === true,
        finePointer: context.conditions?.fine === true,
      });
      return smooth ? startLenis() : startNativeTelemetry();
    });
    return () => mm.revert();
  }, []);

  return null;
}
