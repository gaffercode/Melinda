"use client";

import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/easyui";
import { usePortal } from "@/components/layout/PortalProvider";

export function DoctorBookTrigger({
  doctorSlug,
  hospitalSlug,
  label = "Buat Janji Konsultasi",
  className = "siloam-btn-gold inline-flex h-11 items-center justify-center gap-2 px-5 text-[13px]",
}: {
  doctorSlug: string;
  hospitalSlug?: string;
  label?: string;
  className?: string;
}) {
  const { openDoctorBooking } = usePortal();

  return (
    <MagneticButton
      onClick={() => openDoctorBooking(doctorSlug, hospitalSlug)}
      className={className}
    >
      <span>{label}</span>
      <ArrowRight className="h-4 w-4" />
    </MagneticButton>
  );
}
