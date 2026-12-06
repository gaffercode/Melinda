"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  MELINDA_3D_ASSETS,
  type MelindaWebGLHandle,
  mountMelindaDepthShader,
  resolvePortraitRuntimePlan,
} from "@/lib/melinda-3d-shader";

interface Melinda3dPortraitProps {
  active: boolean;
  hovered?: boolean;
  lookTarget?: { x: number; y: number };
  nodSignal?: number;
  className?: string;
  alt?: string;
}

export function Melinda3dPortrait({
  active,
  hovered = false,
  lookTarget,
  nodSignal = 0,
  className,
  alt = "Karakter 3D Melinda",
}: Melinda3dPortraitProps) {
  const pathname = usePathname() ?? "/";
  const hostRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<MelindaWebGLHandle | null>(null);
  const [rendererState, setRendererState] = useState<"fallback" | "webgl">("fallback");

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let canvas: HTMLCanvasElement | null = null;
    let resizeObserver: ResizeObserver | null = null;

    const teardown = () => {
      resizeObserver?.disconnect();
      resizeObserver = null;
      handleRef.current?.dispose();
      handleRef.current = null;
      canvas?.remove();
      canvas = null;
      setRendererState("fallback");
    };

    const boot = () => {
      teardown();

      const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection;
      const plan = resolvePortraitRuntimePlan({
        reducedMotion: mq.matches,
        saveData: connection?.saveData === true,
        webgl: typeof WebGLRenderingContext !== "undefined",
        pathname,
        width: window.innerWidth,
        cores: navigator.hardwareConcurrency || 4,
        devicePixelRatio: window.devicePixelRatio || 1,
      });

      if (plan.mode !== "webgl" || !plan.animate) {
        return;
      }

      // Fresh canvas per mount so WEBGL_lose_context on teardown never leaves a stale element.
      canvas = document.createElement("canvas");
      canvas.setAttribute("aria-hidden", "true");
      canvas.style.position = "absolute";
      canvas.style.inset = "0";
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      canvas.style.display = "block";
      canvas.style.pointerEvents = "none";
      canvas.style.opacity = "0";
      canvas.style.transition = "opacity 220ms ease-out";
      host.append(canvas);

      const currentCanvas = canvas;
      const handle = mountMelindaDepthShader(currentCanvas, {
        dpr: plan.dpr,
        idleFps: plan.idleFps,
        activeFps: plan.activeFps,
        onReady: () => {
          currentCanvas.style.opacity = "1";
          setRendererState("webgl");
        },
        onFallback: () => {
          currentCanvas.style.opacity = "0";
          setRendererState("fallback");
        },
      });

      if (!handle) {
        currentCanvas.remove();
        canvas = null;
        return;
      }

      handleRef.current = handle;
      handle.setPaused(!active || document.hidden);

      if (typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(() => handle.resize());
        resizeObserver.observe(host);
      }
    };

    boot();

    const onMotionChange = () => boot();
    const onVisibility = () => {
      handleRef.current?.setPaused(!active || document.hidden);
    };

    mq.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      mq.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibility);
      teardown();
    };
  }, [pathname, active]);

  useEffect(() => {
    handleRef.current?.setPaused(!active || document.hidden);
  }, [active]);

  useEffect(() => {
    handleRef.current?.setHovered(hovered);
  }, [hovered]);

  useEffect(() => {
    if (!lookTarget) return;
    handleRef.current?.setTargetLook(lookTarget.x, lookTarget.y);
  }, [lookTarget]);

  useEffect(() => {
    if (nodSignal > 0) {
      handleRef.current?.triggerNod();
    }
  }, [nodSignal]);

  return (
    <div
      ref={hostRef}
      className={className}
      data-melinda-3d-portrait
      data-renderer={rendererState}
      data-portrait-active={active ? "true" : "false"}
      style={{ position: "relative" }}
    >
      <img
        src={MELINDA_3D_ASSETS.cutout}
        width={MELINDA_3D_ASSETS.width}
        height={MELINDA_3D_ASSETS.height}
        alt={alt}
        decoding="async"
        draggable={false}
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          objectFit: "contain",
          pointerEvents: "none",
          opacity: rendererState === "webgl" ? 0 : 1,
          transition: "opacity 220ms ease-out",
        }}
      />
    </div>
  );
}
