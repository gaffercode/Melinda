"use client";

import { useEffect, useRef, useState } from "react";

/**
 * EasyUI Animated Number (adapted from https://easyui.site/components/animated-number)
 * Stable first paint; interpolate only when a new value arrives.
 */
export function AnimatedNumber({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  className = "",
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState<number>(value);
  const current = useRef(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || current.current === value) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const duration = Number.parseFloat(getComputedStyle(el).getPropertyValue("--motion-standard"));
    let frame = 0;
    const settle = () => {
      cancelAnimationFrame(frame);
      current.current = value;
      setDisplay(value);
    };
    if (preference.matches || !(duration > 0)) {
      settle();
      return;
    }
    const from = current.current;
    const start = performance.now();
    const tick = (time: number) => {
      const progress = Math.min(1, (time - start) / duration);
      current.current = from + (value - from) * (1 - (1 - progress) ** 3);
      setDisplay(current.current);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    const onPreferenceChange = () => {
      if (preference.matches) settle();
    };
    frame = requestAnimationFrame(tick);
    preference.addEventListener("change", onPreferenceChange);
    return () => {
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", onPreferenceChange);
    };
  }, [value]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
