"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { consumeOpeningTapClick, OPENING_SESSION_KEY } from "@/lib/opening-screen";
import styles from "./HomeOpeningScreen.module.css";
import { MELINDA_REVEAL_RADIUS, MelindaMarkReveal } from "./MelindaMarkReveal";

gsap.registerPlugin(useGSAP);

const YIELD_EVENTS = ["pointerdown", "keydown", "wheel", "touchstart"] as const;

export function HomeOpeningScreen() {
  const scope = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"waiting" | "playing" | "done">("waiting");

  useEffect(() => {
    let shouldPlay = false;
    try {
      shouldPlay =
        document.documentElement.dataset.opening === "active" &&
        window.location.pathname === "/" &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        sessionStorage.getItem(OPENING_SESSION_KEY) !== "1";
    } catch {
      // Unavailable storage leaves the homepage visible.
    }

    if (shouldPlay) {
      setPhase("playing");
    } else {
      delete document.documentElement.dataset.opening;
    }
  }, []);

  const { contextSafe } = useGSAP(
    () => {
      const overlay = scope.current;
      const logoSlot = logo.current;
      if (!overlay || !logoSlot) return;

      // Record the visit immediately on playback start and take over cleanly from the pre-hydration curtain.
      const markSeen = () => {
        try {
          sessionStorage.setItem(OPENING_SESSION_KEY, "1");
        } catch {
          // Storage may have become unavailable since the bootstrap check ran.
        }
        delete document.documentElement.dataset.opening;
      };
      markSeen();

      const slot = logoSlot.getBoundingClientRect();
      const centerOffsetX = overlay.clientWidth / 2 - (slot.left + slot.width / 2);
      gsap.set(logoSlot, { x: centerOffsetX, scale: 1.42 });

      let yielding = false;
      let detachYieldListeners = () => {};

      const finish = () => setPhase("done");
      const release = () => {
        yielding = true;
        detachYieldListeners();
        markSeen();
        overlay.style.pointerEvents = "none";
      };

      const radius = {
        attr: { r: MELINDA_REVEAL_RADIUS },
        autoRound: false,
        duration: 0.62,
        ease: "power4.out",
      };
      const gleam = '[data-reveal="gleam"]';
      const timeline = gsap.timeline({ onComplete: finish });
      timeline
        .to('[data-reveal="clip-left"]', radius, 0.06)
        .to('[data-reveal="left"]', { opacity: 1, duration: 0.3 }, 0.06)
        .to('[data-reveal="clip-right"]', radius, 0.15)
        .to('[data-reveal="right"]', { opacity: 1, duration: 0.3 }, 0.15)
        .to('[data-reveal="oval"]', { opacity: 1, duration: 0.21 }, 0.48)
        .to('[data-reveal="dot"]', { opacity: 1, duration: 0.19 }, 0.6)
        .to(gleam, { x: 680, duration: 0.53, ease: "sine.inOut" }, 0.74)
        .to(gleam, { opacity: 1, duration: 0.13 }, 0.74)
        .to(gleam, { opacity: 0, duration: 0.13 }, 1.14)
        .to(logoSlot, { x: 0, scale: 1, duration: 0.4, ease: "power3.out" }, 0.94)
        .fromTo(
          '[data-opening="brand-name"], [data-opening="brand-tagline"]',
          { opacity: 0, x: 8 },
          { opacity: 1, x: 0, duration: 0.28, stagger: 0.06, ease: "power2.out" },
          1.32,
        )
        .to('[data-opening="footer"]', { opacity: 1, duration: 0.22 }, 1.46)
        .call(release, [], 1.88)
        .to('[data-opening="lockup"], [data-opening="footer"]', { opacity: 0, duration: 0.18 }, 1.88)
        .to(overlay, { opacity: 0, duration: 0.26, ease: "sine.inOut" }, 1.88);

      const skip = contextSafe((event: Event) => {
        if (yielding) return;
        yielding = true;
        detachYieldListeners();
        timeline.kill();
        if (event.type === "pointerdown" || event.type === "touchstart") {
          consumeOpeningTapClick(event);
          markSeen();
        } else {
          release();
        }
        gsap.to(overlay, { opacity: 0, duration: 0.18, ease: "power1.out", onComplete: finish });
      });

      detachYieldListeners = () => {
        for (const event of YIELD_EVENTS) {
          window.removeEventListener(event, skip, true);
        }
      };

      const restore = (event: PageTransitionEvent) => {
        if (!event.persisted) return;
        timeline.kill();
        gsap.killTweensOf(overlay);
        release();
        overlay.style.opacity = "0";
        finish();
      };

      for (const event of YIELD_EVENTS) {
        window.addEventListener(event, skip, { passive: true, capture: true });
      }
      window.addEventListener("pageshow", restore);
      return () => {
        detachYieldListeners();
        window.removeEventListener("pageshow", restore);
      };
    },
    { scope, dependencies: [phase], revertOnUpdate: true },
  );

  if (phase !== "playing" || typeof document === "undefined") return null;

  return createPortal(
    <div ref={scope} className={styles.overlay} data-home-opening="active" aria-hidden="true">
      <div className={styles.lockup} data-opening="lockup">
        <div ref={logo} className={styles.logo} data-opening="logo">
          <MelindaMarkReveal />
        </div>
        <div className={styles.brand}>
          <p className={styles.brandName} data-opening="brand-name">RSIA Melinda DHAI</p>
          <p className={styles.tagline} data-opening="brand-tagline">Rumah Sakit Ibu dan Anak · Kediri</p>
        </div>
      </div>
      <p className={styles.footer} data-opening="footer">
        melinda.co.id · Ketuk atau tekan Esc untuk lewati
      </p>
    </div>,
    document.body,
  );
}
