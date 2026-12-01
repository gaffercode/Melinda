"use client";

import type React from "react";
import { useCallback, useLayoutEffect, useRef, useState } from "react";

export interface AnimatedTabItem {
  id: string;
  label: string;
  badge?: string | number;
  content?: React.ReactNode;
}

/**
 * EasyUI Animated Tabs (adapted from https://easyui.site/components/animated-tabs)
 * Shared gliding indicator with underline, pill, or Swiss hairline style.
 */
export function AnimatedTabs({
  tabs,
  activeTab,
  defaultTab,
  onChange,
  variant = "underline",
  renderContent = true,
  className = "",
  listClassName = "",
  ariaLabel = "Navigasi kategori",
}: {
  tabs: readonly AnimatedTabItem[];
  activeTab?: string;
  defaultTab?: string;
  onChange?: (id: string) => void;
  variant?: "underline" | "pill" | "swiss";
  renderContent?: boolean;
  className?: string;
  listClassName?: string;
  ariaLabel?: string;
}) {
  const [internalActive, setInternalActive] = useState(defaultTab ?? tabs[0]?.id ?? "");
  const currentId = activeTab ?? internalActive;

  const listRef = useRef<HTMLDivElement | null>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const syncIndicator = useCallback(() => {
    const listEl = listRef.current;
    const activeEl = btnRefs.current[currentId];
    if (!listEl || !activeEl) return;
    const left = activeEl.offsetLeft;
    const width = activeEl.offsetWidth;
    setIndicator((previous) => previous.ready && previous.left === left && previous.width === width
      ? previous
      : { left, width, ready: true });
  }, [currentId]);

  useLayoutEffect(() => {
    syncIndicator();
    const listEl = listRef.current;
    if (!listEl || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => syncIndicator());
    ro.observe(listEl);
    for (const button of Object.values(btnRefs.current)) {
      if (button) ro.observe(button);
    }
    window.addEventListener("resize", syncIndicator);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", syncIndicator);
    };
  }, [syncIndicator]);

  const selectTab = (id: string) => {
    if (activeTab === undefined) setInternalActive(id);
    onChange?.(id);
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const nextIdx =
      e.key === "ArrowRight" ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
    const nextTab = tabs[nextIdx];
    if (nextTab) {
      selectTab(nextTab.id);
      const next = btnRefs.current[nextTab.id];
      const list = listRef.current;
      if (!next || !list) return;
      next.focus({ preventScroll: true });
      const left = next.offsetLeft;
      const right = left + next.offsetWidth;
      if (left < list.scrollLeft) list.scrollLeft = left;
      else if (right > list.scrollLeft + list.clientWidth) list.scrollLeft = right - list.clientWidth;
    }
  };

  const activeContent = tabs.find((t) => t.id === currentId)?.content;

  return (
    <div className={className}>
      <div
        ref={listRef}
        role="tablist"
        aria-label={ariaLabel}
        data-indicator-ready={indicator.ready}
        className={`motion-tab-track relative flex flex-nowrap items-center overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          variant === "underline"
            ? "gap-x-5 border-b border-[#e5f1f2]"
            : variant === "swiss"
              ? "gap-0 border-y border-[#dbe9eb]"
              : "inline-flex gap-1 rounded-full border border-[#dcebed] bg-[#f4fafa] p-1"
        } ${listClassName}`}
      >
        {indicator.ready ? (
          variant === "underline" ? (
            <span
              aria-hidden="true"
              style={{
                transform: `translate3d(${indicator.left}px, 0, 0)`,
                width: `${indicator.width}px`,
              }}
              className="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-[#0b646b] transition-[transform,width] duration-(--motion-standard) ease-(--motion-shift-ease)"
            />
          ) : variant === "swiss" ? (
            <span
              aria-hidden="true"
              style={{
                transform: `translate3d(${indicator.left}px, 0, 0)`,
                width: `${indicator.width}px`,
              }}
              className="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-[#ee6225] transition-[transform,width] duration-(--motion-standard) ease-(--motion-shift-ease)"
            />
          ) : (
            <span
              aria-hidden="true"
              style={{
                transform: `translate3d(${indicator.left}px, 0, 0)`,
                width: `${indicator.width}px`,
              }}
              className="pointer-events-none absolute inset-y-1 left-0 rounded-full bg-[#0b646b] transition-[transform,width] duration-(--motion-standard) ease-(--motion-shift-ease)"
            />
          )
        ) : null}

        {tabs.map((tab, idx) => {
          const isSelected = tab.id === currentId;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                btnRefs.current[tab.id] = el;
              }}
              type="button"
              role="tab"
              data-pill={variant === "pill" ? "" : undefined}
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectTab(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={
                variant === "underline"
                  ? `relative z-10 shrink-0 pb-3 text-[13px] whitespace-nowrap transition-colors ${
                      isSelected
                        ? "font-[520] text-[#0b646b]"
                        : "font-[420] text-[#64748b] hover:text-[#0b646b]"
                    }`
                  : variant === "swiss"
                    ? `relative z-10 shrink-0 border-r border-[#dbe9eb] px-4 py-2.5 text-[12.5px] whitespace-nowrap transition-colors last:border-r-0 ${
                        isSelected
                          ? "bg-[#f4fafa] font-[520] text-[#0b646b]"
                          : "font-[420] text-[#64748b] hover:bg-[#fafdfd] hover:text-[#0b646b]"
                      }`
                    : `relative z-10 shrink-0 rounded-full px-3.5 py-1.5 text-[12.5px] whitespace-nowrap transition-colors ${
                        isSelected
                          ? "font-[500] text-white"
                          : "font-[420] text-[#525c73] hover:text-[#0b646b]"
                      }`
              }
            >
              <span>{tab.label}</span>
              {tab.badge !== undefined ? (
                <span
                  className={`ml-1.5 text-[11px] tabular-nums ${
                    variant === "pill" && isSelected ? "text-white/75" : "text-[var(--text-muted)]"
                  }`}
                >
                  {tab.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {renderContent && activeContent ? (
        <div role="tabpanel" className="mt-5">
          {activeContent}
        </div>
      ) : null}
    </div>
  );
}
