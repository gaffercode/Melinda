"use client";

import { useEffect, useRef, useState } from "react";
import { type MelindaOrbController, mountMelindaOrbWebGL } from "@/lib/melinda-orb-shader";
import styles from "./MelindaChatWidget.module.css";

interface MelindaOrbProps {
  active: boolean;
  pointer: { x: number; y: number };
}

export function MelindaOrb({ active, pointer }: MelindaOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const controllerRef = useRef<MelindaOrbController | null>(null);
  const [rendererMode, setRendererMode] = useState<"webgl" | "fallback">("fallback");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const isNarrow = window.innerWidth < 600;
    const dpr = isNarrow ? 1 : Math.min(2, window.devicePixelRatio || 1);

    const controller = mountMelindaOrbWebGL(canvas, { reducedMotion, dpr });
    if (!controller) {
      setRendererMode("fallback");
      return;
    }

    controllerRef.current = controller;
    setRendererMode("webgl");

    return () => {
      controller.dispose();
      controllerRef.current = null;
    };
  }, [active]);

  useEffect(() => {
    controllerRef.current?.setPointer(pointer.x, pointer.y);
  }, [pointer.x, pointer.y]);

  useEffect(() => {
    controllerRef.current?.setActive(active);
  }, [active]);

  return (
    <div
      className={styles.orbStage}
      data-orb-renderer={rendererMode}
      aria-hidden="true"
    >
      <span className={styles.orbFallback} />
      <canvas ref={canvasRef} className={styles.orbCanvas} />
    </div>
  );
}
