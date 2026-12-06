"use client";

import { usePathname } from "next/navigation";
import type React from "react";
import { useEffect, useRef, useState } from "react";
import { clampTiltDegrees, isCalmPortraitRoute } from "@/lib/melinda-3d-shader";
import { Melinda3dPortrait } from "./Melinda3dPortrait";
import styles from "./MelindaLivingLauncher.module.css";

interface MelindaLivingLauncherProps {
  buttonRef: React.RefObject<HTMLButtonElement | null>;
  isOpen: boolean;
  onOpen: () => void;
}

export function MelindaLivingLauncher({
  buttonRef,
  isOpen,
  onOpen,
}: MelindaLivingLauncherProps) {
  const pathname = usePathname() ?? "/";
  const stageRef = useRef<HTMLSpanElement>(null);
  const [hovered, setHovered] = useState(false);
  const [nodSignal, setNodSignal] = useState(0);
  const [lookTarget, setLookTarget] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  const isCalmRoute = isCalmPortraitRoute(pathname);
  const motionEnabled = !isOpen && !reducedMotion && !isCalmRoute;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Global passive pointer gaze tracking + CSS 3D tilt (Vanilla-Tilt style layered depth)
  useEffect(() => {
    if (!motionEnabled) {
      const stage = stageRef.current;
      if (stage) {
        stage.style.setProperty("--tilt-x", "0deg");
        stage.style.setProperty("--tilt-y", "0deg");
        stage.style.setProperty("--glare-x", "50%");
        stage.style.setProperty("--glare-y", "38%");
      }
      setLookTarget({ x: 0, y: 0 });
      return;
    }

    let pendingFrame = 0;
    let lastNx = 0;
    let lastNy = 0;
    let isLocalHover = false;

    const commitTransform = () => {
      pendingFrame = 0;
      setLookTarget({ x: lastNx, y: lastNy });
      const stage = stageRef.current;
      if (!stage) return;
      const tilt = clampTiltDegrees(lastNx, lastNy, isLocalHover ? 9 : 4.2);
      stage.style.setProperty("--tilt-x", `${tilt.rotateX.toFixed(2)}deg`);
      stage.style.setProperty("--tilt-y", `${tilt.rotateY.toFixed(2)}deg`);
      stage.style.setProperty("--glare-x", `${tilt.glareX.toFixed(1)}%`);
      stage.style.setProperty("--glare-y", `${tilt.glareY.toFixed(1)}%`);
    };

    const scheduleCommit = () => {
      if (!pendingFrame) {
        pendingFrame = window.requestAnimationFrame(commitTransform);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const btn = buttonRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.42;
      const dx = event.clientX - cx;
      const dy = event.clientY - cy;
      const dist = Math.hypot(dx, dy);
      isLocalHover = dist < 170;

      // Smooth gaze attenuation across the viewport so Melinda naturally tracks nearby activity
      const radius = Math.max(260, Math.min(window.innerWidth * 0.48, 560));
      lastNx = Math.max(-1, Math.min(1, dx / radius));
      lastNy = Math.max(-1, Math.min(1, dy / radius));
      scheduleCommit();
    };

    const onPointerLeaveWindow = () => {
      isLocalHover = false;
      lastNx = 0;
      lastNy = 0;
      scheduleCommit();
    };

    // Passive mobile gyroscope fallback without OS permission prompt
    const onOrientation = (event: DeviceOrientationEvent) => {
      if (event.gamma === null || event.beta === null) return;
      isLocalHover = false;
      lastNx = Math.max(-1, Math.min(1, event.gamma / 32));
      lastNy = Math.max(-1, Math.min(1, (event.beta - 42) / 32));
      scheduleCommit();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeaveWindow);
    window.addEventListener("deviceorientation", onOrientation, { passive: true });

    return () => {
      if (pendingFrame) window.cancelAnimationFrame(pendingFrame);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeaveWindow);
      window.removeEventListener("deviceorientation", onOrientation);
    };
  }, [motionEnabled, buttonRef]);

  return (
    <div
      className={styles.dock}
      data-open={isOpen ? "true" : "false"}
    >
      <button
        ref={buttonRef}
        type="button"
        data-melinda-chat-launcher
        data-early-tap
        aria-haspopup="dialog"
        aria-controls="melinda-chat"
        aria-expanded={isOpen}
        aria-label="Chat dengan Melinda — Asisten Virtual RSIA Melinda"
        onClick={onOpen}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") {
            setHovered(true);
            setNodSignal((n) => n + 1);
          }
        }}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className={styles.launcherButton}
      >
        <span ref={stageRef} className={styles.stage} aria-hidden="true">
          <span className={styles.ambientHalo} />
          <span className={styles.pedestal}>
            <span className={styles.pedestalGlare} />
          </span>
          <span className={styles.figureLayer}>
            <Melinda3dPortrait
              active={!isOpen}
              hovered={hovered}
              lookTarget={lookTarget}
              nodSignal={nodSignal}
              className={styles.portraitCanvas}
              alt=""
            />
          </span>
          <span className={styles.labelPill}>
            <span className={styles.liveDot} />
            <span className={styles.labelText}>Tanya Melinda</span>
          </span>
        </span>
      </button>
    </div>
  );
}
