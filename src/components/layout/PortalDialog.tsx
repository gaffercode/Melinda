"use client";

import { useLayoutEffect, useRef, type ReactNode, type RefObject } from "react";

export function PortalDialog({
  open,
  titleId,
  label,
  onClose,
  wide,
  placement = "center",
  initialFocus,
  dismissOnBackdrop = false,
  children,
}: {
  open: boolean;
  titleId?: string;
  label?: string;
  onClose: () => void;
  wide?: boolean;
  placement?: "center" | "start";
  initialFocus?: RefObject<HTMLElement | null>;
  dismissOnBackdrop?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog || dialog.open === open) return;
    if (open) {
      triggerRef.current = document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
      dialog.showModal();
      initialFocus?.current?.focus({ preventScroll: true });
      return;
    }
    dialog.close();
    const trigger = triggerRef.current;
    if (trigger?.isConnected && !trigger.closest("[inert]") && document.activeElement !== trigger) {
      trigger.focus({ preventScroll: true });
    }
  }, [open, initialFocus]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-label={label}
      aria-hidden={!open}
      className={`portal-dialog ${wide ? "portal-dialog-wide" : ""} ${placement === "start" ? "portal-dialog-start" : ""}`}
      onClick={(event) => {
        if (dismissOnBackdrop && event.currentTarget === event.target) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(
          "a[href], button:not(:disabled), input:not(:disabled):not([type=hidden]), select:not(:disabled), textarea:not(:disabled), [tabindex='0']",
        )).filter((element) => element.getClientRects().length > 0);
        const first = controls[0];
        const last = controls.at(-1);
        const boundary = event.shiftKey ? first : last;
        if (boundary === document.activeElement) {
          event.preventDefault();
          (event.shiftKey ? last : first)?.focus();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      {children}
    </dialog>
  );
}
