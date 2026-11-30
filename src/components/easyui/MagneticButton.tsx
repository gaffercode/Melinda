"use client";

import type React from "react";
import { useRef, useState } from "react";
import Link from "next/link";

/**
 * EasyUI Magnetic Button (adapted from https://easyui.site/components/magnetic-button)
 * Restrained 2.5px micro-proximity magnetic pull with smooth settle for editorial CTAs.
 */
export function MagneticButton({
  children,
  href,
  external = false,
  onClick,
  type = "button",
  strength = 0.14,
  maxOffset = 3,
  className = "",
  ariaLabel,
  disabled = false,
}: {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  type?: "button" | "submit" | "reset";
  strength?: number;
  maxOffset?: number;
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const relY = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({
      x: Math.max(-maxOffset, Math.min(maxOffset, relX)),
      y: Math.max(-maxOffset, Math.min(maxOffset, relY)),
    });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const wrapperStyle: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition: offset.x === 0 && offset.y === 0 ? "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)" : "transform 80ms ease-out",
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      style={wrapperStyle}
      className="inline-flex will-change-transform"
    >
      {href ? (
        external ? (
          <a
            href={href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={ariaLabel}
            onClick={onClick}
            className={className}
          >
            {children}
          </a>
        ) : (
          <Link href={href} aria-label={ariaLabel} onClick={onClick} className={className}>
            {children}
          </Link>
        )
      ) : (
        <button
          type={type}
          disabled={disabled}
          aria-label={ariaLabel}
          onClick={onClick}
          className={className}
        >
          {children}
        </button>
      )}
    </div>
  );
}
