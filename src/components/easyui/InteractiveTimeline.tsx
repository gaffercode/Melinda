"use client";

import { useState } from "react";

export interface TimelineEntry {
  id: string;
  marker: string;
  title: string;
  description: string;
  meta?: string;
}

/**
 * EasyUI Interactive Timeline (adapted from https://easyui.site/components/interactive-timeline)
 * Orthogonal Swiss-ruled timeline rail with keyboard and click stage focus.
 */
export function InteractiveTimeline({
  items,
  variant = "vertical",
  className = "",
}: {
  items: readonly TimelineEntry[];
  variant?: "vertical" | "swiss-grid";
  className?: string;
}) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  if (variant === "swiss-grid") {
    return (
      <div
        className={`grid grid-cols-1 border-t border-l border-[#dbe9eb] md:grid-cols-2 lg:grid-cols-4 ${className}`}
      >
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isActive}
              onFocus={() => setActiveId(item.id)}
              onClick={() => setActiveId(item.id)}
              className={`group relative border-r border-b border-[#dbe9eb] p-6 text-left transition-colors ${
                isActive ? "bg-[#f6fbfb]" : "bg-white hover:bg-[#fafdfd]"
              }`}
            >
              <span
                aria-hidden="true"
                data-stage-rail
                className={`absolute inset-x-0 top-0 h-[2px] origin-left transition-opacity duration-(--motion-standard) ${
                  isActive ? "bg-[#ee6225] opacity-100" : "bg-[#0e7c86] opacity-0 group-hover:opacity-40"
                }`}
              />
              <div className="flex items-center justify-between gap-2">
                <span
                  data-stage-marker
                  className={`text-[11px] font-[520] tabular-nums tracking-[0.12em] uppercase ${
                    isActive ? "text-[var(--text-accent)]" : "text-[#0e7c86]"
                  }`}
                >
                  {item.marker}
                </span>
                {item.meta ? (
                  <span className="text-[11px] font-[420] text-[var(--text-muted)]">{item.meta}</span>
                ) : null}
              </div>
              <h3 className="melinda-h3 mt-3">{item.title}</h3>
              <p className="melinda-body mt-2">{item.description}</p>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`border-t border-[#dbe9eb] ${className}`}>
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={isActive}
            onFocus={() => setActiveId(item.id)}
            onClick={() => setActiveId(item.id)}
            className={`group grid w-full grid-cols-1 gap-3 border-b border-[#dbe9eb] py-5 text-left transition-colors sm:grid-cols-12 sm:items-baseline ${
              isActive ? "bg-[#f7fbfb]" : "bg-white hover:bg-[#fafdfd]"
            }`}
          >
            <div className="flex items-center gap-3 px-2 sm:col-span-3 sm:px-3">
              <span
                className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
                  isActive ? "bg-[#ee6225]" : "bg-[#cbd9dd] group-hover:bg-[#0e7c86]"
                }`}
              />
              <span className="text-[12px] font-[520] tabular-nums tracking-[0.06em] text-[#0b646b]">
                {item.marker}
              </span>
            </div>
            <div className="px-2 sm:col-span-9 sm:border-l sm:border-[#e7f1f2] sm:pl-6">
              <h3 className="melinda-h3">{item.title}</h3>
              <p className="melinda-body mt-1.5">{item.description}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
