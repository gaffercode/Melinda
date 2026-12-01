import Link from "next/link";

export interface EasyBreadcrumbItem {
  label: string;
  href?: string;
}

/**
 * EasyUI Breadcrumb (adapted from https://easyui.site/components/breadcrumb)
 * Minimalist editorial slash-separated navigation breadcrumb without generic icon noise.
 */
export function Breadcrumb({
  items,
  className = "",
}: {
  items: readonly EasyBreadcrumbItem[];
  className?: string;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex flex-wrap items-center gap-2 text-[12px] font-[420] text-[var(--text-muted)] ${className}`}
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-2">
            {idx > 0 ? (
              <span aria-hidden="true" className="text-[#c5d6df]">
                /
              </span>
            ) : null}
            {item.href && !isLast ? (
              <Link href={item.href} className="transition-colors hover:text-[#0b646b]">
                {item.label}
              </Link>
            ) : (
              <span className="line-clamp-1 font-[480] text-[#0b646b]">{item.label}</span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
