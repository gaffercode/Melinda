"use client";

import { useRef } from "react";
import { MorphingIcon } from "./MorphingIcon";

/**
 * EasyUI Expandable Search (adapted from https://easyui.site/components/expandable-search)
 * Editorial search input with a stable width and a focus-preserving clear control.
 */
export function ExpandableSearch({
  value,
  onChange,
  placeholder = "Cari...",
  ariaLabel = "Kolom pencarian",
  className = "",
}: {
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      className={`relative flex items-center rounded-full border border-[#e2e8f0] bg-[#f8fcfc] transition-[border-color,background-color,box-shadow] duration-(--motion-fast) ease-(--motion-ease) hover:border-[#bdd7da] focus-within:border-[#078d8f] focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(7, 141, 143,0.08)] ${className}`}
    >
      <span className="pointer-events-none pl-3.5 text-[var(--text-muted)]">
        <MorphingIcon active={false} from="search" to="search" className="h-3.5 w-3.5" />
      </span>
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="h-10 w-full bg-transparent pr-9 pl-2.5 text-[13.5px] font-[400] text-[#0f172a] placeholder:text-[var(--text-muted)] focus:outline-none"
      />
      {value ? (
        <button
          type="button"
          aria-label="Hapus pencarian"
          onClick={() => {
            onChange("");
            inputRef.current?.focus({ preventScroll: true });
          }}
          className="absolute right-2.5 flex h-6 w-6 items-center justify-center rounded-full text-[var(--text-muted)] transition-colors hover:bg-[#eef7f7] hover:text-[#067577]"
        >
          <MorphingIcon active={true} from="search" to="close" className="h-3.5 w-3.5" />
        </button>
      ) : null}
    </div>
  );
}
