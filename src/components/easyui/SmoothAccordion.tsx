"use client";

import { useState } from "react";
import { MorphingIcon } from "./MorphingIcon";

export interface SmoothAccordionItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

/**
 * EasyUI Smooth Accordion (adapted from https://easyui.site/components/smooth-accordion)
 * Fluid CSS grid-row expansion with zero layout jank and Swiss editorial lines.
 */
export function SmoothAccordion({
  items,
  defaultOpenId,
  allowMultiple = false,
  showIndex = true,
  className = "",
}: {
  items: readonly SmoothAccordionItem[];
  defaultOpenId?: string;
  allowMultiple?: boolean;
  showIndex?: boolean;
  className?: string;
}) {
  const [openIds, setOpenIds] = useState<string[]>(
    defaultOpenId ? [defaultOpenId] : items[0]?.id ? [items[0].id] : [],
  );

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const exists = prev.includes(id);
      if (allowMultiple) {
        return exists ? prev.filter((x) => x !== id) : [...prev, id];
      }
      return exists ? [] : [id];
    });
  };

  return (
    <div className={`divide-y divide-[#e2e8f0] border-y border-[#e2e8f0] ${className}`}>
      {items.map((item, idx) => {
        const isOpen = openIds.includes(item.id);
        const indexLabel = String(idx + 1).padStart(2, "0");

        return (
          <div key={item.id} className="group">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`accordion-panel-${item.id}`}
              id={`accordion-trigger-${item.id}`}
              onClick={() => toggle(item.id)}
              className="flex w-full items-start justify-between gap-4 py-5 text-left transition-colors hover:bg-[#fafdfd]"
            >
              <div className="flex items-baseline gap-4">
                {showIndex ? (
                  <span className="shrink-0 text-[11px] font-[500] tabular-nums tracking-[0.08em] text-[var(--text-muted)]">
                    {indexLabel}
                  </span>
                ) : null}
                <div>
                  {item.category ? (
                    <span className="mb-1 block text-[10.5px] font-[500] tracking-[0.09em] text-[#067577] uppercase">
                      {item.category}
                    </span>
                  ) : null}
                  <span
                    className={`block text-[15px] leading-[1.45] transition-colors ${
                      isOpen
                        ? "font-[500] text-[#067577]"
                        : "font-[460] text-[#0f172a] group-hover:text-[#067577]"
                    }`}
                  >
                    {item.question}
                  </span>
                </div>
              </div>

              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isOpen
                    ? "border-[#078d8f] bg-[#067577] text-white"
                    : "border-[#e2e8f0] bg-white text-[#64748b] group-hover:border-[#078d8f] group-hover:text-[#067577]"
                }`}
              >
                <MorphingIcon active={isOpen} from="plus" to="minus" className="h-3.5 w-3.5" />
              </span>
            </button>

            <section
              id={`accordion-panel-${item.id}`}
              aria-labelledby={`accordion-trigger-${item.id}`}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-(--motion-panel) ease-(--motion-shift-ease) ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <div className={`${showIndex ? "pl-8 sm:pl-9" : ""} pr-10 pb-5`}>
                  <p className="melinda-body">{item.answer}</p>
                </div>
              </div>
            </section>
          </div>
        );
      })}
    </div>
  );
}
