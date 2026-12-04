"use client";

import type React from "react";
import Link from "next/link";

/**
 * EasyUI Magnetic Button (adapted from https://easyui.site/components/magnetic-button)
 * Action with subtle press feedback.
 */
export function MagneticButton({
  children,
  href,
  external = false,
  onClick,
  type = "button",
  className = "",
  ariaLabel,
  disabled = false,
}: {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
}) {
  return (
    <div className="motion-magnetic inline-flex" data-magnetic>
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
