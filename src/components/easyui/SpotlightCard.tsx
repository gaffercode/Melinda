import type React from "react";

/**
 * EasyUI Spotlight Card (adapted from https://easyui.site/components/spotlight-card)
 * Static card surface for browsing hospital content.
 */
export function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
