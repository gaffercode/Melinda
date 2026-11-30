"use client";

import type React from "react";
import { useRef, useState } from "react";

/**
 * EasyUI Spotlight Card (adapted from https://easyui.site/components/spotlight-card)
 * Ultra-subtle pointer-tracked radial light sheen tuned for quiet-luxury editorial surfaces.
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(14, 124, 134, 0.065)",
  radius = 340,
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  radius?: number;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos((prev) => ({ ...prev, visible: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.visible ? 1 : 0,
          background: `radial-gradient(${radius}px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 75%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
