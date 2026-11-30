"use client";

import { useState } from "react";
import { MorphingIcon } from "./MorphingIcon";

/**
 * EasyUI Expandable Search (adapted from https://easyui.site/components/expandable-search)
 * Clean expanding editorial search input with smooth focus width transition and quick clear.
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
  const [focused, setFocused] = useState(false);

  return (
    <div
      className={`relative flex items-center rounded-full border transition-all duration-250 ease-out ${
        focused
          ? "border-[#0e7c86] bg-white shadow-[0_0_0_3px_rgba(14,124,134,0.08)]"
          : "border-[#dbe9eb] bg-[#f8fcfc] hover:border-[#bdd7da]"
      } ${className}`}
    >
      <span className="pointer-events-none pl-3.5 text-[#7c94ad]">
        <MorphingIcon active={false} from="search" to="search" className="h-3.5 w-3.5" />
      </span>
      <input
        type="search"
        value={value}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="h-10 w-full bg-transparent pr-9 pl-2.5 text-[13.5px] font-[400] text-[#11393e] placeholder:text-[#94a3b8] focus:outline-none"
      />
      {value ? (
        <button
          type="button"
          aria-label="Hapus pencarian"
          onClick={() => onChange("")}
          className="absolute right-2.5 flex h-6 w-6 items-center justify-center rounded-full text-[#7c94ad] transition-colors hover:bg-[#eef7f7] hover:text-[#0b646b]"
        >
          <MorphingIcon active={true} from="search" to="close" className="h-3.5 w-3.5" />
        </button>
      ) : null}
    </div>
  );
}
