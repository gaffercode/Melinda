"use client";

import type React from "react";

export type MorphGlyphName =
  | "menu"
  | "close"
  | "plus"
  | "minus"
  | "chevronDown"
  | "chevronUp"
  | "search"
  | "play"
  | "pause";

function MinimalGlyph({ name, className = "h-4 w-4" }: { name: MorphGlyphName; className?: string }) {
  switch (name) {
    case "menu":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
          <path d="M3 5.5H17M3 10H17M3 14.5H12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "close":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
          <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "plus":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
          <path d="M10 4.5V15.5M4.5 10H15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "minus":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
          <path d="M4.5 10H15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "chevronDown":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
          <path d="M5.5 7.75L10 12.25L14.5 7.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "chevronUp":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
          <path d="M5.5 12.25L10 7.75L14.5 12.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "search":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
          <circle cx="9" cy="9" r="5.25" stroke="currentColor" strokeWidth="1.5" />
          <path d="M13 13L16.5 16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "play":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
          <path d="M7 5.2L15 10L7 14.8V5.2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "pause":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
          <path d="M7.25 5.5V14.5M12.75 5.5V14.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

/**
 * EasyUI Morphing Icon (adapted from https://easyui.site/components/morphing-icon)
 * Smoothly cross-morphs between two geometric icon states without layout shift.
 */
export function MorphingIcon({
  active,
  from,
  to,
  fromNode,
  toNode,
  className = "h-4 w-4",
}: {
  active: boolean;
  from?: MorphGlyphName;
  to?: MorphGlyphName;
  fromNode?: React.ReactNode;
  toNode?: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`relative inline-flex items-center justify-center ${className}`} aria-hidden="true">
      <span
        className={`absolute inset-0 inline-flex items-center justify-center transition-[opacity,scale,rotate] duration-(--motion-standard) ease-(--motion-ease) ${
          active ? "scale-75 rotate-45 opacity-0" : "scale-100 rotate-0 opacity-100"
        }`}
      >
        {fromNode ?? (from ? <MinimalGlyph name={from} className={className} /> : null)}
      </span>
      <span
        className={`absolute inset-0 inline-flex items-center justify-center transition-[opacity,scale,rotate] duration-(--motion-standard) ease-(--motion-ease) ${
          active ? "scale-100 rotate-0 opacity-100" : "scale-75 -rotate-45 opacity-0"
        }`}
      >
        {toNode ?? (to ? <MinimalGlyph name={to} className={className} /> : null)}
      </span>
    </span>
  );
}
