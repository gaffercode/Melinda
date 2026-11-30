"use client";

import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/easyui";
import { usePortal } from "@/components/layout/PortalProvider";

export function McuBookTrigger({
  mcuSlug,
  label = "Reservasi Layanan",
  className = "siloam-btn-gold inline-flex h-11 items-center justify-center gap-2 px-5 text-[13px]",
}: {
  mcuSlug: string;
  label?: string;
  className?: string;
}) {
  const { openMcuBooking } = usePortal();

  return (
    <MagneticButton
      onClick={() => openMcuBooking(mcuSlug)}
      className={className}
    >
      <span>{label}</span>
      <ArrowRight className="h-4 w-4" />
    </MagneticButton>
  );
}
