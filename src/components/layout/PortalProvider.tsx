"use client";

import type React from "react";
import { createContext, useContext, useState } from "react";

export type PortalLocale = "id" | "en";

interface BookingDraft {
  isOpen: boolean;
  mode: "doctor" | "mcu";
  doctorSlug?: string;
  mcuSlug?: string;
  hospitalSlug?: string;
}

interface PortalContextValue {
  locale: PortalLocale;
  setLocale: (loc: PortalLocale) => void;
  booking: BookingDraft;
  openDoctorBooking: (doctorSlug?: string, hospitalSlug?: string) => void;
  openMcuBooking: (mcuSlug?: string, hospitalSlug?: string) => void;
  closeBooking: () => void;
  isLoginOpen: boolean;
  setLoginOpen: (open: boolean) => void;
  isCareModalOpen: boolean;
  setCareModalOpen: (open: boolean) => void;
}

const PortalContext = createContext<PortalContextValue | null>(null);

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<PortalLocale>("id");
  const [booking, setBooking] = useState<BookingDraft>({
    isOpen: false,
    mode: "doctor",
  });
  const [isLoginOpen, setLoginOpen] = useState(false);
  const [isCareModalOpen, setCareModalOpen] = useState(false);

  const openDoctorBooking = (doctorSlug?: string, hospitalSlug?: string) => {
    setBooking({
      isOpen: true,
      mode: "doctor",
      doctorSlug,
      hospitalSlug,
    });
  };

  const openMcuBooking = (mcuSlug?: string, hospitalSlug?: string) => {
    setBooking({
      isOpen: true,
      mode: "mcu",
      mcuSlug,
      hospitalSlug,
    });
  };

  const closeBooking = () => {
    setBooking((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <PortalContext.Provider
      value={{
        locale,
        setLocale,
        booking,
        openDoctorBooking,
        openMcuBooking,
        closeBooking,
        isLoginOpen,
        setLoginOpen,
        isCareModalOpen,
        setCareModalOpen,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error("usePortal must be used inside PortalProvider");
  }
  return ctx;
}
