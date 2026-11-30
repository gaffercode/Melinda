"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CENTERS_OF_EXCELLENCE } from "@/data/coe";
import { DOCTORS } from "@/data/doctors";
import { HOSPITAL_INFO } from "@/data/hospitals";
import { MorphingIcon } from "./MorphingIcon";

interface CommandEntry {
  id: string;
  group: "Akses Cepat" | "Pusat Unggulan" | "Dokter Spesialis";
  title: string;
  subtitle: string;
  href: string;
}

const STATIC_QUICK_ENTRIES: readonly CommandEntry[] = [
  {
    id: "quick-doctors",
    group: "Akses Cepat",
    title: "Jadwal Dokter & Poliklinik",
    subtitle: "Lihat seluruh jadwal 11 dokter RSIA Melinda DHAI",
    href: "/cari-dokter",
  },
  {
    id: "quick-nest",
    group: "Akses Cepat",
    title: "Persalinan Nyaman & SC ERACS",
    subtitle: "Pendampingan kehamilan, persalinan, dan ibu-anak",
    href: "/nest",
  },
  {
    id: "quick-referral",
    group: "Akses Cepat",
    title: "Form Rujukan Cepat 24 Jam",
    subtitle: "Koordinasi rujukan 1 halaman tanpa login",
    href: "/rujukan-cepat",
  },
  {
    id: "quick-rooms",
    group: "Akses Cepat",
    title: "Kamar Rawat Inap & Fasilitas",
    subtitle: "VIP Tulip & Rafflesia, Kelas 1–3 KRIS, NICU",
    href: "/rumah-sakit",
  },
  {
    id: "quick-bpjs",
    group: "Akses Cepat",
    title: "BPJS Kesehatan & Asuransi AdMedika",
    subtitle: "Panduan penjaminan dan verifikasi polis",
    href: "/bpjs",
  },
];

/**
 * EasyUI Command Menu (adapted from https://easyui.site/components/command-menu)
 * Keyboard-first Cmd+K / Ctrl+K quick clinical finder for doctors, COEs, and hospital units.
 */
export function CommandMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const allEntries = useMemo<CommandEntry[]>(() => {
    const coeEntries: CommandEntry[] = CENTERS_OF_EXCELLENCE.map((coe, idx) => ({
      id: `coe-${coe.slug}`,
      group: "Pusat Unggulan",
      title: `${String(idx + 1).padStart(2, "0")} · ${coe.name}`,
      subtitle: coe.tagline,
      href: coe.slug === "ibu-dan-anak" ? "/nest" : `/pusat-unggulan/${coe.slug}`,
    }));

    const doctorEntries: CommandEntry[] = DOCTORS.map((doc) => ({
      id: `doc-${doc.slug}`,
      group: "Dokter Spesialis",
      title: doc.name,
      subtitle: `${doc.specialty} · ${doc.scheduleSummary}`,
      href: `/dokter/${doc.slug}`,
    }));

    return [...STATIC_QUICK_ENTRIES, ...coeEntries, ...doctorEntries];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 11);
    return allEntries
      .filter(
        (entry) =>
          entry.title.toLowerCase().includes(q) ||
          entry.subtitle.toLowerCase().includes(q) ||
          entry.group.toLowerCase().includes(q),
      )
      .slice(0, 12);
  }, [allEntries, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        router.push(filtered[activeIndex].href);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, activeIndex, onClose, router]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pencarian cepat RSIA Melinda DHAI"
      className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-20"
    >
      <button
        type="button"
        aria-label="Tutup pencarian cepat"
        onClick={onClose}
        className="fixed inset-0 bg-[#09292c]/45 backdrop-blur-[2px]"
      />
      <div className="relative z-10 w-full max-w-xl overflow-hidden border border-[#d6e8e9] bg-white shadow-[0_24px_60px_rgba(11,100,107,0.18)]">
        <div className="flex items-center gap-3 border-b border-[#e5f1f2] px-4 py-3.5">
          <MorphingIcon active={false} from="search" to="search" className="h-4 w-4 text-[#0e7c86]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Cari dokter, pusat unggulan, ERACS, kamar rawat inap..."
            className="w-full bg-transparent text-[14px] font-[420] text-[#11393e] placeholder:text-[#94a3b8] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pencarian cepat"
            className="flex h-7 w-7 items-center justify-center border border-[#e5f1f2] text-[#64748b] transition-colors hover:border-[#0e7c86] hover:text-[#0b646b]"
          >
            <MorphingIcon active={true} from="search" to="close" className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-[380px] overflow-y-auto divide-y divide-[#eef5f6]">
          {filtered.length === 0 ? (
            <div className="px-5 py-8 text-center">
              <p className="melinda-body">Tidak ditemukan hasil untuk &ldquo;{query}&rdquo;.</p>
            </div>
          ) : (
            filtered.map((entry, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    router.push(entry.href);
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-4 px-5 py-3 text-left transition-colors ${
                    isSelected ? "bg-[#f4fafa]" : "bg-white hover:bg-[#fafdfd]"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-[480] text-[#11393e]">
                      {entry.title}
                    </p>
                    <p className="mt-0.5 truncate text-[12px] font-[400] text-[#64748b]">
                      {entry.subtitle}
                    </p>
                  </div>
                  <span className="shrink-0 text-[10.5px] font-[500] tracking-[0.08em] text-[#0e7c86] uppercase">
                    {entry.group}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#e5f1f2] bg-[#f8fcfc] px-5 py-2.5 text-[11px] font-[430] text-[#64748b]">
          <span>IGD 24 Jam: {HOSPITAL_INFO.admissionPhone}</span>
          <span>Navigasi ↑↓ · Pilih Enter · Tutup Esc</span>
        </div>
      </div>
    </div>
  );
}
