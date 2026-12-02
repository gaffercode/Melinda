"use client";

import { useEffect, useState } from "react";

export const PORTRAIT_WIDTH = 1672;
export const PORTRAIT_HEIGHT = 941;
export const PORTRAIT_FPS = 30;
export const PORTRAIT_DURATION = 141;

/**
 * Exact cubic-bezier(x1, y1, x2, y2) solver matching Remotion's Easing.bezier(0.37, 0, 0.63, 1).
 */
function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const sampleX = (t: number) =>
    ((1 - 3 * x2 + 3 * x1) * t + (3 * x2 - 6 * x1)) * t * t + 3 * x1 * t;
  const sampleY = (t: number) =>
    ((1 - 3 * y2 + 3 * y1) * t + (3 * y2 - 6 * y1)) * t * t + 3 * y1 * t;
  const sampleSlopeX = (t: number) =>
    (3 * (1 - 3 * x2 + 3 * x1) * t + 2 * (3 * x2 - 6 * x1)) * t + 3 * x1;

  return (x: number): number => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i += 1) {
      const err = sampleX(t) - x;
      const slope = sampleSlopeX(t);
      if (Math.abs(err) < 1e-6 || Math.abs(slope) < 1e-6) break;
      t -= err / slope;
    }
    return sampleY(Math.min(1, Math.max(0, t)));
  };
}

const ease = cubicBezier(0.37, 0, 0.63, 1);

function interpolate(
  input: number,
  inputRange: readonly number[],
  outputRange: readonly number[],
  easing?: (t: number) => number,
): number {
  const last = inputRange.length - 1;
  if (input <= inputRange[0]) return outputRange[0];
  if (input >= inputRange[last]) return outputRange[last];

  let seg = 0;
  for (let i = 0; i < last; i += 1) {
    if (input >= inputRange[i] && input <= inputRange[i + 1]) {
      seg = i;
      break;
    }
  }

  const startIn = inputRange[seg];
  const endIn = inputRange[seg + 1];
  const rawProgress = endIn === startIn ? 0 : (input - startIn) / (endIn - startIn);
  const progress = easing ? easing(rawProgress) : rawProgress;
  return outputRange[seg] + (outputRange[seg + 1] - outputRange[seg]) * progress;
}

/**
 * Editable Melinda character portrait motion keyframes (1:1 port of portrait-motion/portrait.jsx).
 * Runs at 30 FPS for 141 frames (~4.7 s) with gentle breathing, greeting lean, nod, and dual blink.
 */
export function computePortraitPose(frame: number) {
  const seconds = frame / PORTRAIT_FPS;
  const breath = Math.sin(Math.PI * Math.min(seconds / 4.6, 1));
  const lean = interpolate(
    seconds,
    [0, 0.32, 1.08, 2.55, 3.34, 4.5],
    [0, 0, 1, 0.78, -0.22, 0],
    ease,
  );
  const nod = interpolate(seconds, [1.25, 1.55, 1.87, 2.08, 2.43], [0, 1, 0, 0.48, 0], ease);
  const x = -24 * lean;
  const y = 37 * nod - 16 * lean - 7 * breath;
  const angle = -5.5 * lean + 2 * nod;
  const scale = 1 + 0.09 * Math.max(lean, 0) + 0.012 * breath;
  const blink = Math.max(
    interpolate(seconds, [0.82, 0.94, 1, 1.12], [0, 1, 1, 0]),
    interpolate(seconds, [2.75, 2.86, 2.92, 3.04], [0, 1, 1, 0]),
  );

  return { x, y, angle, scale, blink };
}

interface MelindaPortraitMotionProps {
  src: string;
  playing: boolean;
  className?: string;
}

export function MelindaPortraitMotion({
  src,
  playing,
  className,
}: MelindaPortraitMotionProps) {
  const [frame, setFrame] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!playing || reducedMotion) {
      setFrame(0);
      return;
    }

    let rafId = 0;
    let startTime: number | null = null;
    const maxFrame = PORTRAIT_DURATION - 1;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsedSeconds = (now - startTime) / 1000;
      const nextFrame = Math.min(maxFrame, Math.floor(elapsedSeconds * PORTRAIT_FPS));
      setFrame(nextFrame);
      if (nextFrame < maxFrame) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    setFrame(0);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [playing, reducedMotion]);

  if (!playing || reducedMotion) return null;

  const { x, y, angle, scale, blink } = computePortraitPose(frame);

  return (
    <div className={className} aria-hidden="true">
      <svg
        viewBox={`0 0 ${PORTRAIT_WIDTH} ${PORTRAIT_HEIGHT}`}
        width="100%"
        height="100%"
        overflow="hidden"
        aria-hidden="true"
        data-portrait-frame={frame}
        data-blink={blink.toFixed(2)}
      >
        <defs>
          <linearGradient id="melinda-lid-left" x2="0" y2="1">
            <stop offset="0" stopColor="#eaa077" />
            <stop offset="1" stopColor="#f6b38b" />
          </linearGradient>
          <linearGradient id="melinda-lid-right" x2="0" y2="1">
            <stop offset="0" stopColor="#efa983" />
            <stop offset="1" stopColor="#f7bb98" />
          </linearGradient>
        </defs>
        <g
          transform={`translate(836 292) translate(${x} ${y}) rotate(${angle}) scale(${scale}) translate(-836 -292)`}
        >
          <image href={src} width={PORTRAIT_WIDTH} height={PORTRAIT_HEIGHT} />
          <g opacity={blink}>
            <path
              d="M747 235 Q762 204 786 209 Q807 209 824 230 Q801 255 768 253 Q752 250 747 235Z"
              fill="url(#melinda-lid-left)"
            />
            <path
              d="M867 229 Q888 201 912 203 Q934 203 947 219 Q932 245 893 247 Q876 247 867 229Z"
              fill="url(#melinda-lid-right)"
            />
            <path
              d="M748 232 Q777 252 822 230 M868 229 Q900 244 946 219"
              fill="none"
              stroke="#643724"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
