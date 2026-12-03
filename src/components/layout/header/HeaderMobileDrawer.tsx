"use client";

import type React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { MorphingIcon } from "@/components/easyui";
import { HOSPITAL_INFO } from "@/data/hospitals";
import { MOBILE_DRAWER_LINKS } from "./header-nav-data";

interface HeaderMobileDrawerProps {
  mobileOpen: boolean;
  navSearch: string;
  waAdmissionUrl: string;
  onNavSearchChange: (value: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
}

export function HeaderMobileDrawer({
  mobileOpen,
  navSearch,
  waAdmissionUrl,
  onNavSearchChange,
  onSearchSubmit,
  onClose,
}: HeaderMobileDrawerProps) {
  return (
    <div
      id="mobile-navigation"
      inert={!mobileOpen}
      data-open={mobileOpen}
      className="motion-nav-panel absolute top-full right-0 left-0 z-50 max-h-[65dvh] overflow-auto border-b border-[#e2e8f0] bg-white px-4 py-4 shadow-lg xl:hidden"
    >
      <form
        onSubmit={onSearchSubmit}
        className="melinda-field-shell mb-3 flex h-10 items-center rounded-xl border border-[#e2e8f0] bg-[#f4f7f9] px-3"
      >
        <input
          type="text"
          value={navSearch}
          onChange={(e) => onNavSearchChange(e.target.value)}
          placeholder="Cari dokter atau layanan RSIA Melinda..."
          aria-label="Cari dokter atau layanan RSIA Melinda"
          className="w-full bg-transparent text-base focus:outline-none sm:text-sm"
        />
        <button type="submit" aria-label="Cari" className="text-[var(--text-accent)]">
          <MorphingIcon active={false} from="search" to="search" className="h-4 w-4" />
        </button>
      </form>
      <div className="divide-y divide-[#f1f3f8]">
        {MOBILE_DRAWER_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="flex items-center justify-between py-2.5 text-[13.5px] font-[430] text-[#4f5970]"
          >
            <span>{item.label}</span>
            <ChevronRight className="h-4 w-4 text-[#808392]" strokeWidth={1.6} />
          </Link>
        ))}
        <a
          href={HOSPITAL_INFO.staffPortalUrl}
          target="_blank"
          rel="noreferrer noopener"
          onClick={onClose}
          className="flex items-center justify-between py-2.5 text-[13.5px] font-[430] text-[#4f5970]"
        >
          <span>{HOSPITAL_INFO.staffPortalLabel}</span>
          <ChevronRight className="h-4 w-4 text-[#808392]" strokeWidth={1.6} />
        </a>
      </div>
      <a
        href={waAdmissionUrl}
        target="_blank"
        rel="noreferrer noopener"
        onClick={onClose}
        className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#067577] text-xs font-[500] text-white"
      >
        <span>WhatsApp Admission ({HOSPITAL_INFO.whatsappDisplay})</span>
      </a>
    </div>
  );
}
