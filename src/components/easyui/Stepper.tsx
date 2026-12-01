export interface StepperItem {
  step: string;
  title: string;
  description: string;
}

/**
 * EasyUI Stepper (adapted from https://easyui.site/components/stepper)
 * Crisp numbered 3-step architectural workflow rail.
 */
export function Stepper({
  steps,
  activeStep = 0,
  className = "",
}: {
  steps: readonly StepperItem[];
  activeStep?: number;
  className?: string;
}) {
  return (
    <ol
      className={`grid grid-cols-1 border-t border-l border-[#e2e8f0] sm:grid-cols-3 ${className}`}
    >
      {steps.map((item, idx) => {
        const isCurrent = idx === activeStep;
        return (
          <li
            key={item.step}
            className={`relative border-r border-b border-[#e2e8f0] px-4 py-3.5 transition-colors ${
              isCurrent ? "bg-[#f6fbfb]" : "bg-white"
            }`}
          >
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 h-[2px] ${
                isCurrent ? "bg-[#f97316]" : "bg-transparent"
              }`}
            />
            <div className="flex items-baseline gap-2">
              <span className="text-[11px] font-[540] tabular-nums tracking-[0.08em] text-[var(--text-accent)]">
                {item.step}
              </span>
              <span className="text-[13px] font-[480] text-[#0f172a]">{item.title}</span>
            </div>
            <p className="mt-1 text-[12px] font-[400] leading-[1.52] text-[#64748b]">
              {item.description}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
