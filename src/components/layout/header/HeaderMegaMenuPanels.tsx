"use client";

import type { RefObject } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CENTERS_OF_EXCELLENCE } from "@/data/coe";
import { HOSPITAL_INFO } from "@/data/hospitals";
import {
  INFO_FACILITY_LINKS,
  INFO_INSTITUTION_LINKS,
  LAYANAN_PRIMARY_LINKS,
  LAYANAN_PROGRAM_LINKS,
  type MegaMenuKey,
} from "./header-nav-data";

interface HeaderMegaMenuPanelsProps {
  openMenu: MegaMenuKey | null;
  renderedMenu: MegaMenuKey | null;
  isEn: boolean;
  megaPanelRef: RefObject<HTMLDivElement | null>;
  megaInnerRef: RefObject<HTMLDivElement | null>;
  closeMegaMenuNow: () => void;
}

export function HeaderMegaMenuPanels({
  openMenu,
  renderedMenu,
  isEn,
  megaPanelRef,
  megaInnerRef,
  closeMegaMenuNow,
}: HeaderMegaMenuPanelsProps) {
  return (
    <div
      ref={megaPanelRef}
      data-open={Boolean(openMenu)}
      aria-hidden={!openMenu}
      inert={!openMenu}
      style={{ height: 0, opacity: 0 }}
      className="motion-nav-mega absolute top-full right-0 left-0 z-50 hidden overflow-hidden border-b border-[#e2eef0] bg-white shadow-[0_22px_48px_-16px_rgba(15,23,42,0.12)] xl:block"
    >
      <div ref={megaInnerRef}>
        {renderedMenu === "layanan" ? (
          <div key="panel-layanan" className="melinda-mega-content">
            <div className="siloam-container grid grid-cols-12 gap-8 py-7">
              <div className="col-span-3 border-r border-[#edf3f4] pr-6">
                <p className="melinda-eyebrow mb-3 border-b border-[#f0f5f6] pb-2 text-[#8a97aa]">
                  Layanan Medis Utama
                </p>
                <ul className="space-y-1 text-[13.5px]">
                  {LAYANAN_PRIMARY_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMegaMenuNow}
                        className="group flex items-center justify-between px-2 py-1.5 font-[420] text-[#3d485c] transition hover:bg-[#f4fafa] hover:text-[#067577]"
                      >
                        <span>{item.label}</span>
                        <ArrowRight
                          strokeWidth={1.6}
                          className="h-3.5 w-3.5 text-[var(--text-accent)] opacity-0 transition-opacity group-hover:opacity-100"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-5">
                <p className="melinda-eyebrow mb-3 border-b border-[#f0f5f6] pb-2 text-[#8a97aa]">
                  Program &amp; Penunjang
                </p>
                <div className="grid grid-cols-2 gap-x-5 gap-y-1">
                  {LAYANAN_PROGRAM_LINKS.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={closeMegaMenuNow}
                      className="px-2 py-1.5 text-[13px] font-[400] text-[#525e73] transition hover:bg-[#f4fafa] hover:text-[#067577]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="col-span-4 flex flex-col justify-between bg-gradient-to-br from-[#067577] via-[#055f61] to-[#067577] p-6 text-white">
                <div>
                  <span className="melinda-eyebrow text-[var(--text-accent-on-dark)]">
                    Terakreditasi LARS
                  </span>
                  <h4 className="melinda-h3 mt-2 text-white">
                    Layanan Ibu, Anak &amp; Keluarga
                  </h4>
                  <p className="mt-2 text-[12.5px] font-[390] leading-[1.6] text-white/85">
                    Temukan paket persalinan ERACS, tes M-NIPT, imunisasi anak, hingga antar obat Hay Melinda.
                  </p>
                </div>
                <Link
                  href="/mcu"
                  onClick={closeMegaMenuNow}
                  className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-[12px] font-[500] text-[#067577] transition hover:bg-[#fff7ed] hover:text-[var(--text-accent)]"
                >
                  <span>Lihat Semua Layanan</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} />
                </Link>
              </div>
            </div>
          </div>
        ) : null}

        {/* PUSAT UNGGULAN MEGA-MENU — SWISS STYLE GRID LINES & ZERO GENERIC ICONS */}
        {renderedMenu === "coe" ? (
          <div key="panel-coe" className="melinda-mega-content">
            <div className="siloam-container py-7">
              <div className="grid grid-cols-12 border-t border-l border-[#e2e8f0]">
                <div className="col-span-3 flex flex-col justify-between border-r border-b border-[#e2e8f0] bg-[#067577] p-6 text-white">
                  <div>
                    <p className="melinda-eyebrow text-[var(--text-accent-on-dark)]">
                      01 — 08 · Pusat Unggulan
                    </p>
                    <h4 className="melinda-h3 mt-2 text-white">
                      Pusat Layanan Ibu, Anak &amp; Keluarga
                    </h4>
                    <p className="mt-2.5 text-[12.5px] font-[380] leading-[1.6] text-white/85">
                      Mulai dari persalinan ERACS, poli kandungan &amp; anak, penyakit dalam, laktasi, hingga anestesi.
                    </p>
                  </div>
                  <Link
                    href="/pusat-unggulan"
                    onClick={closeMegaMenuNow}
                    className="mt-5 inline-flex w-full items-center justify-between border border-white/30 px-4 py-2 text-[12px] font-[500] text-white transition hover:border-white hover:bg-white hover:text-[#067577]"
                  >
                    <span>Semua Pusat Unggulan</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} />
                  </Link>
                </div>

                <div className="col-span-9 grid grid-cols-4">
                  {CENTERS_OF_EXCELLENCE.map((coe, idx) => (
                    <Link
                      key={coe.slug}
                      href={
                        coe.slug === "ibu-dan-anak" ? "/nest" : `/pusat-unggulan/${coe.slug}`
                      }
                      onClick={closeMegaMenuNow}
                      className="group relative flex flex-col justify-between border-r border-b border-[#e2e8f0] bg-white p-4 transition-colors duration-200 hover:bg-[#f6fbfb]"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-[2px] bg-[#f97316] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      />
                      <div>
                        <span className="text-[10.5px] font-[540] tabular-nums tracking-[0.12em] text-[#067577] transition-colors group-hover:text-[var(--text-accent)]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <p className="mt-1.5 text-[13.5px] font-[480] leading-[1.32] text-[#0f172a] transition-colors group-hover:text-[#067577]">
                          {isEn ? coe.nameEn : coe.shortName}
                        </p>
                        <p className="mt-1.5 line-clamp-2 text-[11.5px] font-[400] leading-[1.52] text-[#64748b]">
                          {coe.summary}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {renderedMenu === "info" ? (
          <div key="panel-info" className="melinda-mega-content">
            <div className="siloam-container grid grid-cols-4 gap-7 py-7">
              <div>
                <p className="melinda-eyebrow mb-3 border-b border-[#f0f5f6] pb-2 text-[#8a97aa]">
                  Fasilitas &amp; Rawat Inap
                </p>
                <ul className="space-y-1">
                  {INFO_FACILITY_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMegaMenuNow}
                        className="block px-2 py-1.5 text-[13.25px] font-[410] text-[#4b566b] transition hover:bg-[#f4fafa] hover:text-[#067577]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="melinda-eyebrow mb-3 border-b border-[#f0f5f6] pb-2 text-[#8a97aa]">
                  Berita &amp; Edukasi
                </p>
                <ul className="space-y-1">
                  <li>
                    <Link
                      href="/berita"
                      onClick={closeMegaMenuNow}
                      className="flex items-center gap-2 px-2 py-1.5 text-[13.25px] font-[460] text-[var(--text-accent)] transition hover:bg-[#fff5ef]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#f97316]" />
                      <span>Berita Melinda &amp; Jurnal Kesehatan</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/tentang-kami#sambutan"
                      onClick={closeMegaMenuNow}
                      className="block px-2 py-1.5 text-[13.25px] font-[410] text-[#4b566b] transition hover:bg-[#f4fafa] hover:text-[#067577]"
                    >
                      Sambutan Direktur Utama
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="melinda-eyebrow mb-3 border-b border-[#f0f5f6] pb-2 text-[#8a97aa]">
                  Profil Institusi
                </p>
                <ul className="space-y-1">
                  {INFO_INSTITUTION_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMegaMenuNow}
                        className="block px-2 py-1.5 text-[13.25px] font-[410] text-[#4b566b] transition hover:bg-[#f4fafa] hover:text-[#067577]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="melinda-eyebrow mb-3 border-b border-[#f0f5f6] pb-2 text-[#8a97aa]">
                  Bantuan &amp; Rujukan
                </p>
                <ul className="space-y-1">
                  <li>
                    <Link
                      href="/rujukan-cepat"
                      onClick={closeMegaMenuNow}
                      className="flex items-center gap-2 px-2 py-1.5 text-[13.25px] font-[460] text-[#067577] transition hover:bg-[#f0f9f9]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#078d8f]" />
                      <span>Rujukan Cepat 1 Halaman</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/hubungi-kami"
                      onClick={closeMegaMenuNow}
                      className="block px-2 py-1.5 text-[13.25px] font-[410] text-[#4b566b] transition hover:bg-[#f4fafa] hover:text-[#067577]"
                    >
                      Hubungi Kami ({HOSPITAL_INFO.admissionPhone})
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/faqs"
                      onClick={closeMegaMenuNow}
                      className="block px-2 py-1.5 text-[13.25px] font-[410] text-[#4b566b] transition hover:bg-[#f4fafa] hover:text-[#067577]"
                    >
                      Pertanyaan Umum (FAQ)
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
