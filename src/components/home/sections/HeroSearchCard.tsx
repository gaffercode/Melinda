"use client";

import type React from "react";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { AnimatedTabs } from "@/components/easyui";
import { DOCTORS } from "@/data/doctors";
import { HOSPITAL_INFO } from "@/data/hospitals";
import { MCU_PACKAGES } from "@/data/mcu";
import { type HeroTab, SMART_PLACEHOLDERS } from "@/components/home/sections/home-data";

export function HeroSearchCard({ initialTab = "all" }: { initialTab?: HeroTab }) {
  const router = useRouter();
  const [selectedTab, setSelectedTab] = useState<HeroTab>(initialTab);
  const [searchQuery, setSearchQuery] = useState("");
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [geoEnabled, setGeoEnabled] = useState(false);
  const [smartDropdownOpen, setSmartDropdownOpen] = useState(false);

  useEffect(() => {
    const tab = new URLSearchParams(window.location.search).get("tab");
    if (tab === "doctor") {
      setSelectedTab("doctor");
    } else if (tab === "service" || tab === "location") {
      setSelectedTab("service");
    }
  }, []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0;
    const sync = () => {
      window.clearInterval(timer);
      if (!motion.matches) {
        timer = window.setInterval(() => {
          setPlaceholderIdx((prev) => (prev + 1) % SMART_PLACEHOLDERS.length);
        }, 4500);
      }
    };
    sync();
    motion.addEventListener("change", sync);
    return () => {
      window.clearInterval(timer);
      motion.removeEventListener("change", sync);
    };
  }, []);

  const smartResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return {
        doctors: DOCTORS.slice(0, 3),
        services: MCU_PACKAGES.slice(0, 2),
      };
    }
    return {
      doctors: DOCTORS.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.specialty.toLowerCase().includes(q) ||
          d.subSpecialty.toLowerCase().includes(q),
      ).slice(0, 4),
      services: MCU_PACKAGES.filter(
        (s) => s.title.toLowerCase().includes(q) || s.category.toLowerCase().includes(q),
      ).slice(0, 3),
    };
  }, [searchQuery]);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSmartDropdownOpen(false);
    const q = searchQuery.trim();
    if (selectedTab === "service") {
      router.push(q ? `/mcu?q=${encodeURIComponent(q)}` : "/mcu");
      return;
    }
    router.push(q ? `/cari-dokter?q=${encodeURIComponent(q)}` : "/cari-dokter");
  };

  return (
    <div className="lg:col-span-6">
      <div className="relative flex h-full max-w-[510px] flex-col justify-between rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-[0_8px_28px_rgba(15,23,42,0.08)] sm:p-6">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[3px] rounded-t-xl bg-gradient-to-r from-[#067577] via-[#078d8f] to-[#f97316]"
        />
        <div className="flex flex-wrap items-center gap-3">
          <span className="melinda-caption font-[460]">Temukan</span>
          <AnimatedTabs
            variant="pill"
            renderContent={false}
            ariaLabel="Filter pencarian beranda"
            activeTab={selectedTab}
            onChange={(id) => setSelectedTab(id as HeroTab)}
            tabs={[
              { id: "all", label: "Semua" },
              { id: "doctor", label: "Dokter" },
              { id: "service", label: "Layanan" },
            ]}
          />
        </div>

        <form onSubmit={handleHeroSearchSubmit} className="mt-4">
          <div className="relative">
            <input
              id="inputSearchDesktop"
              type="text"
              value={searchQuery}
              onFocus={() => setSmartDropdownOpen(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSmartDropdownOpen(true);
              }}
              placeholder={
                selectedTab === "doctor"
                  ? "Cari nama dokter OBGYN, Anak, Penyakit Dalam..."
                  : selectedTab === "service"
                    ? "Cari layanan ERACS, USG 4D, M-NIPT, Hay Melinda..."
                    : SMART_PLACEHOLDERS[placeholderIdx]
              }
              aria-label="Cari dokter, poliklinik, atau layanan RSIA Melinda DHAI"
              className="h-12 w-full rounded-lg border border-[#e3e8f0] bg-[#f7fafb] px-4 pr-20 text-base text-[#0f172a] placeholder:text-[#7c808e] focus:border-[#078d8f] focus:bg-white focus:outline-none sm:text-[14px]"
            />
            <button
              type="submit"
              className="absolute top-1.5 right-1.5 h-9 rounded-md bg-[var(--text-accent)] px-4 text-[12.5px] font-[540] text-white shadow-[0_2px_8px_rgba(206,62,11,0.28)] transition hover:bg-[var(--accent-hover)]"
            >
              Cari
            </button>
          </div>
        </form>

        <div className="mt-3.5 flex items-center gap-2 text-[12.5px]">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#f97316]" aria-hidden="true" />
          {geoEnabled ? (
            <a
              href={HOSPITAL_INFO.mapsQueryUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="font-[500] text-[var(--text-accent)] hover:underline"
            >
              Jl. Balowerti II No. 59, Kota Kediri — Buka Google Maps
            </a>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setGeoEnabled(true)}
                className="font-[500] text-[#067577] hover:underline"
              >
                Jl. Balowerti II No. 59, Kota Kediri
              </button>
              <span className="text-[#64748b]">· IGD Buka 24 Jam</span>
            </>
          )}
        </div>

        {smartDropdownOpen ? (
          <div className="absolute right-0 left-0 z-30 mt-3 rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#e5f1f2] pb-2">
              <span className="melinda-eyebrow">Rekomendasi Cepat</span>
              <button
                type="button"
                aria-label="Tutup rekomendasi"
                onClick={() => setSmartDropdownOpen(false)}
                className="text-[12px] font-[500] text-[#64748b] hover:text-[#067577]"
              >
                Tutup
              </button>
            </div>
            <ul className="mt-2 divide-y divide-[#f3f5fa] text-[12.5px]">
              {selectedTab !== "service" &&
                smartResults.doctors.map((doc) => (
                  <li key={doc.slug}>
                    <Link
                      href={`/dokter/${doc.slug}`}
                      onClick={() => setSmartDropdownOpen(false)}
                      className="flex items-center justify-between py-2.5 hover:text-[#067577]"
                    >
                      <div>
                        <p className="font-[500] text-[#0f172a]">{doc.name}</p>
                        <p className="melinda-meta">
                          {doc.specialty} · {doc.scheduleSummary}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 shrink-0 text-[#067577]" />
                    </Link>
                  </li>
                ))}
              {selectedTab !== "doctor" &&
                smartResults.services.map((srv) => (
                  <li key={srv.slug}>
                    <Link
                      href={`/mcu/paket/${srv.slug}`}
                      onClick={() => setSmartDropdownOpen(false)}
                      className="flex items-center justify-between py-2 hover:text-[#067577]"
                    >
                      <span className="font-[500] text-[#0f172a]">{srv.title}</span>
                      <span className="ml-2 shrink-0 text-[11px] text-[#067577]">
                        {srv.category}
                      </span>
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  );
}
