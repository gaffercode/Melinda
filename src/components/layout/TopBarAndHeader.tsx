"use client";

import type React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, ChevronDown, ChevronRight } from "lucide-react";
import { CommandMenu, MorphingIcon, ScrollProgressNav } from "@/components/easyui";
import { CENTERS_OF_EXCELLENCE } from "@/data/coe";
import { HOSPITAL_INFO, buildWhatsAppUrl } from "@/data/hospitals";
import { usePortal } from "./PortalProvider";

type MegaMenuKey = "layanan" | "coe" | "info";
type NavItemKey = "dokter" | "layanan" | "igd" | "coe" | "kamar" | "info";

const MENU_ORDER: Record<MegaMenuKey, number> = {
  layanan: 0,
  coe: 1,
  info: 2,
};

export function MelindaWordmark() {
  return (
    <div id="logo" className="group flex items-center gap-2.5 select-none">
      <img
        src="/media/brand/logo-melinda.webp"
        alt="Logo RSIA Melinda DHAI"
        className="h-8 w-8 shrink-0 object-contain transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
      />
      <span className="text-[18.5px] font-[520] tracking-[-0.022em] text-[#0b646b] transition-colors duration-200 group-hover:text-[#0e7c86] sm:text-[20px]">
        RSIA Melinda DHAI
      </span>
    </div>
  );
}

export function TopBarAndHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, setLocale, setLoginOpen, setCareModalOpen } = usePortal();

  const [openMenu, setOpenMenu] = useState<MegaMenuKey | null>(null);
  const [renderedMenu, setRenderedMenu] = useState<MegaMenuKey | null>(null);
  const [slideDir, setSlideDir] = useState<"neutral" | "left" | "right">("neutral");
  const [hoveredNav, setHoveredNav] = useState<NavItemKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [navSearch, setNavSearch] = useState("");
  const [showPromoStrip, setShowPromoStrip] = useState(true);

  const [isScrolled, setIsScrolled] = useState(false);

  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const navItemRefs = useRef<Partial<Record<NavItemKey, HTMLElement | null>>>({});
  const wasPillVisibleRef = useRef(false);
  const [pillState, setPillState] = useState<{
    left: number;
    width: number;
    visible: boolean;
    animateGlide: boolean;
  }>({
    left: 0,
    width: 0,
    visible: false,
    animateGlide: false,
  });
  const [beamState, setBeamState] = useState<{
    left: number;
    width: number;
    visible: boolean;
    animateGlide: boolean;
  }>({
    left: 0,
    width: 0,
    visible: false,
    animateGlide: false,
  });
  const wasBeamVisibleRef = useRef(false);

  const panelInnerRef = useRef<HTMLDivElement | null>(null);
  const [panelHeight, setPanelHeight] = useState<number>(0);
  const closeTimerRef = useRef<number | null>(null);
  const unmountTimerRef = useRef<number | null>(null);

  const isEn = locale === "en";
  const waAdmissionUrl = buildWhatsAppUrl(
    "Halo Admission RSIA Melinda DHAI Kediri, saya ingin menanyakan jadwal dokter dan informasi layanan.",
  );

  const activeRouteKey: NavItemKey | null =
    pathname.startsWith("/cari-dokter") ||
    pathname.startsWith("/jadwal-dokter") ||
    pathname.startsWith("/dokter")
      ? "dokter"
      : pathname.startsWith("/mcu")
        ? "layanan"
        : pathname.startsWith("/pusat-unggulan") || pathname === "/nest"
          ? "coe"
          : pathname.startsWith("/rumah-sakit")
            ? "kamar"
            : pathname.startsWith("/tentang-kami") ||
                pathname.startsWith("/berita") ||
                pathname.startsWith("/informasi-siloam") ||
                pathname.startsWith("/bpjs") ||
                pathname.startsWith("/rujukan-cepat") ||
                pathname.startsWith("/hubungi-kami") ||
                pathname.startsWith("/faqs")
              ? "info"
              : null;

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeMegaMenuNow = useCallback(() => {
    clearCloseTimer();
    setOpenMenu(null);
    setHoveredNav(null);
  }, [clearCloseTimer]);

  const scheduleCloseMenu = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
      setHoveredNav(null);
    }, 120);
  }, [clearCloseTimer]);

  const activateMegaMenu = useCallback(
    (nextKey: MegaMenuKey) => {
      clearCloseTimer();
      if (unmountTimerRef.current !== null) {
        window.clearTimeout(unmountTimerRef.current);
        unmountTimerRef.current = null;
      }
      setHoveredNav(nextKey);
      setRenderedMenu(nextKey);
      setOpenMenu((prev) => {
        if (!prev) {
          setSlideDir("neutral");
        } else if (prev !== nextKey) {
          setSlideDir(MENU_ORDER[nextKey] > MENU_ORDER[prev] ? "right" : "left");
        }
        return nextKey;
      });
    },
    [clearCloseTimer],
  );

  const handleDirectNavHover = useCallback(
    (key: NavItemKey) => {
      clearCloseTimer();
      setHoveredNav(key);
      setOpenMenu(null);
    },
    [clearCloseTimer],
  );

  useEffect(() => {
    if (openMenu) {
      setRenderedMenu(openMenu);
      return;
    }
    unmountTimerRef.current = window.setTimeout(() => {
      setRenderedMenu(null);
    }, 230);
    return () => {
      if (unmountTimerRef.current !== null) {
        window.clearTimeout(unmountTimerRef.current);
      }
    };
  }, [openMenu]);

  const syncNavIndicators = useCallback(() => {
    const pillTargetKey = hoveredNav ?? openMenu;
    if (pillTargetKey) {
      const el = navItemRefs.current[pillTargetKey];
      if (el) {
        const shouldGlide = wasPillVisibleRef.current;
        wasPillVisibleRef.current = true;
        setPillState({
          left: Math.round(el.offsetLeft),
          width: Math.round(el.offsetWidth),
          visible: true,
          animateGlide: shouldGlide,
        });
      }
    } else {
      wasPillVisibleRef.current = false;
      setPillState((prev) => ({ ...prev, visible: false }));
    }

    const beamTargetKey = hoveredNav ?? openMenu ?? activeRouteKey;
    if (beamTargetKey) {
      const el = navItemRefs.current[beamTargetKey];
      if (el) {
        const pad = 14;
        const shouldGlide = wasBeamVisibleRef.current;
        wasBeamVisibleRef.current = true;
        setBeamState({
          left: Math.round(el.offsetLeft + pad),
          width: Math.max(18, Math.round(el.offsetWidth - pad * 2)),
          visible: true,
          animateGlide: shouldGlide,
        });
      }
    } else {
      wasBeamVisibleRef.current = false;
      setBeamState((prev) => ({ ...prev, visible: false }));
    }
  }, [hoveredNav, openMenu, activeRouteKey]);

  useEffect(() => {
    syncNavIndicators();
    window.addEventListener("resize", syncNavIndicators);
    return () => window.removeEventListener("resize", syncNavIndicators);
  }, [syncNavIndicators]);

  useEffect(() => {
    const el = panelInnerRef.current;
    if (!renderedMenu || !el) return;
    setPanelHeight(el.offsetHeight);
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => {
      if (panelInnerRef.current) {
        setPanelHeight(panelInnerRef.current.offsetHeight);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [renderedMenu]);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        setIsScrolled((prev) => (prev ? y > 8 : y > 20));
        rafId = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMegaMenuNow();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        closeMegaMenuNow();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeMegaMenuNow]);

  const handleNavSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!navSearch.trim()) {
      setCommandOpen(true);
      return;
    }
    router.push(`/cari-dokter?q=${encodeURIComponent(navSearch.trim())}`);
    setNavSearch("");
  };

  const panelEnterClass =
    slideDir === "right"
      ? "melinda-nav-panel-enter-right"
      : slideDir === "left"
        ? "melinda-nav-panel-enter-left"
        : "melinda-nav-panel-enter-neutral";

  const navItemBaseClass =
    "relative z-10 inline-flex h-full items-center px-3.5 whitespace-nowrap text-[13.5px] font-[420] tracking-[0.012em] transition-colors duration-200 xl:px-4";

  return (
    <>
      <header
        id="navbar"
        className="sticky top-0 z-50 w-full"
        onMouseLeave={scheduleCloseMenu}
        onMouseEnter={clearCloseTimer}
      >
        {/* 1. TOP INSTITUTIONAL UTILITY BAR (Fixed 40px height, zero decorative generic icons) */}
        <div className="bg-[#0b646b] text-white">
          <nav
            aria-label="Top Navigation"
            className="siloam-container flex h-10 items-center justify-between text-[12.5px] tracking-[0.01em]"
          >
            <div className="hidden items-center gap-7 md:flex">
              <Link
                href="/"
                className={`transition-colors duration-200 ${
                  pathname !== "/tentang-kami" && !pathname.startsWith("/informasi-siloam")
                    ? "font-[500] text-white"
                    : "font-[380] text-white/80 hover:text-white"
                }`}
              >
                {isEn ? "Patients & Visitors" : "Pasien & Pengunjung"}
              </Link>
              <Link
                href="/tentang-kami"
                className={`transition-colors duration-200 ${
                  pathname.startsWith("/tentang-kami")
                    ? "font-[500] text-white"
                    : "font-[380] text-white/80 hover:text-white"
                }`}
              >
                {isEn ? "About & Leadership" : "Profil & Manajemen"}
              </Link>
              <Link
                href="/informasi-siloam/artikel"
                className={`transition-colors duration-200 ${
                  pathname.startsWith("/informasi-siloam")
                    ? "font-[500] text-white"
                    : "font-[380] text-white/80 hover:text-white"
                }`}
              >
                {isEn ? "Maternal Healthpedia" : "Edukasi Kesehatan"}
              </Link>
            </div>

            <div className="flex w-full items-center justify-between gap-2 md:w-auto md:justify-end md:gap-5">
              <a
                href={waAdmissionUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 whitespace-nowrap text-[12px] font-[460] text-white/95 transition hover:text-white"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#25D366]" aria-hidden="true" />
                <span>
                  WhatsApp <span className="hidden sm:inline">{HOSPITAL_INFO.whatsappDisplay}</span>
                </span>
              </a>

              <a
                href={HOSPITAL_INFO.admissionTelHref}
                className="inline-flex items-center gap-2 whitespace-nowrap text-[12px] font-[460] text-white/95 transition hover:text-white"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#ff5c5d]" aria-hidden="true" />
                <span>
                  {isEn ? (
                    <>
                      <span className="hidden sm:inline">24h Emergency </span>
                      {HOSPITAL_INFO.admissionPhone}
                    </>
                  ) : (
                    <>
                      IGD <span className="hidden sm:inline">24 Jam </span>
                      {HOSPITAL_INFO.admissionPhone}
                    </>
                  )}
                </span>
              </a>

              <span className="hidden h-3.5 w-px bg-white/25 sm:inline-block" />

              <a
                href={HOSPITAL_INFO.staffPortalUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="hidden items-center gap-1.5 text-[12px] font-[460] text-white/90 transition hover:text-white sm:inline-flex"
              >
                {HOSPITAL_INFO.staffPortalLabel}
              </a>

              <button
                type="button"
                onClick={() => setLoginOpen(true)}
                className="hidden items-center gap-1.5 text-[12px] font-[480] text-[#ffb088] transition hover:text-white sm:inline-flex"
              >
                <span>{isEn ? "Online Admission" : "Daftar Online"}</span>
              </button>

              <button
                type="button"
                onClick={() => setLocale(locale === "id" ? "en" : "id")}
                className="inline-flex items-center gap-1 text-[12px] font-[460] text-white/90 transition hover:text-white"
                title="Ubah Bahasa"
              >
                <span>{locale.toUpperCase()}</span>
                <ChevronDown className="h-3 w-3 text-white/75" strokeWidth={1.6} />
              </button>
            </div>
          </nav>
        </div>

        {/* 2. TOP PROMO RIBBON BANNER */}
        {showPromoStrip ? (
          <div className="bg-gradient-to-r from-[#084e54] via-[#0e7c86] to-[#084e54] text-white">
            <div className="siloam-container flex min-h-[46px] items-center justify-between gap-4 py-1.5">
              <Link
                href="/nest"
                className="flex flex-1 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs sm:text-[13px]"
              >
                <span className="font-serif text-[15px] italic font-medium tracking-[0.01em] text-[#ffb088] sm:text-base">
                  Persalinan Nyaman SC ERACS
                </span>
                <span className="font-[390] tracking-[0.008em] text-white/95">
                  &amp; Saturday Clinic OBGYN di Jl. Balowerti II No. 59 Kota Kediri
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-[500] text-[#0b646b]">
                  <span>WA Admission {HOSPITAL_INFO.whatsappDisplay}</span>
                  <span className="rounded-full bg-[#ee6225] px-1.5 py-0.2 text-[9.5px] font-[600] tracking-wider text-white">
                    LARS
                  </span>
                </span>
              </Link>
              <button
                type="button"
                aria-label="Tutup banner informasi"
                onClick={() => setShowPromoStrip(false)}
                className="rounded p-1 text-white/75 transition hover:bg-white/10 hover:text-white"
              >
                <MorphingIcon active={true} from="menu" to="close" className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ) : null}

        {/* 3. MAIN LUMINOUS / GLASSMORPHIC NAVBAR (Constant 63px height) */}
        <div
          className={`relative border-b transition-[background-color,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isScrolled || openMenu
              ? "border-[#e1ecee] bg-white/95 shadow-[0_10px_28px_-14px_rgba(11,100,107,0.12)] backdrop-blur-md"
              : "border-[#edf1f3] bg-white"
          }`}
        >
          <nav
            aria-label="Main Menu"
            className="siloam-container flex h-[63px] items-center justify-between gap-4"
          >
            <Link href="/" className="shrink-0" onClick={closeMegaMenuNow}>
              <MelindaWordmark />
            </Link>

            {/* 6 Main Navigation Items — Constant font-[420] */}
            <div
              ref={navContainerRef}
              onMouseLeave={() => {
                if (!openMenu) setHoveredNav(null);
              }}
              className="relative hidden h-full items-center lg:flex"
            >
              <span
                aria-hidden="true"
                style={{
                  width: `${pillState.width}px`,
                  transform: `translate3d(${pillState.left}px, -50%, 0)`,
                  opacity: pillState.visible ? 1 : 0,
                  transition: pillState.animateGlide
                    ? "transform 250ms cubic-bezier(0.22, 1, 0.36, 1), width 250ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease"
                    : "opacity 160ms ease",
                }}
                className="pointer-events-none absolute top-1/2 left-0 h-8.5 rounded-full bg-[#f1f8f8]"
              />

              <span
                aria-hidden="true"
                style={{
                  width: `${beamState.width}px`,
                  transform: `translate3d(${beamState.left}px, 0, 0)`,
                  opacity: beamState.visible ? 1 : 0,
                  transition: beamState.animateGlide
                    ? "transform 250ms cubic-bezier(0.22, 1, 0.36, 1), width 250ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease"
                    : "opacity 160ms ease",
                }}
                className="pointer-events-none absolute bottom-0 left-0 h-[1.75px] rounded-full bg-gradient-to-r from-[#0e7c86] via-[#ee6225] to-[#ff9b6a]"
              />

              <Link
                ref={(el) => {
                  navItemRefs.current.dokter = el;
                }}
                href="/cari-dokter"
                onMouseEnter={() => handleDirectNavHover("dokter")}
                className={`${navItemBaseClass} ${
                  activeRouteKey === "dokter" || hoveredNav === "dokter"
                    ? "text-[#0b646b]"
                    : "text-[#58647a]"
                }`}
              >
                {isEn ? "Find a Doctor" : "Jadwal Dokter"}
              </Link>

              <button
                ref={(el) => {
                  navItemRefs.current.layanan = el;
                }}
                type="button"
                aria-expanded={openMenu === "layanan"}
                onMouseEnter={() => activateMegaMenu("layanan")}
                onClick={() =>
                  openMenu === "layanan" ? closeMegaMenuNow() : activateMegaMenu("layanan")
                }
                className={`${navItemBaseClass} gap-1.5 ${
                  openMenu === "layanan" || activeRouteKey === "layanan" || hoveredNav === "layanan"
                    ? "text-[#0b646b]"
                    : "text-[#58647a]"
                }`}
              >
                <span>{isEn ? "Health Services" : "Layanan Kesehatan"}</span>
                <ChevronDown
                  strokeWidth={1.6}
                  className={`h-3.5 w-3.5 shrink-0 text-[#ee6225]/85 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    openMenu === "layanan" ? "rotate-180 text-[#ee6225]" : ""
                  }`}
                />
              </button>

              <button
                ref={(el) => {
                  navItemRefs.current.igd = el;
                }}
                type="button"
                onMouseEnter={() => handleDirectNavHover("igd")}
                onClick={() => setCareModalOpen(true)}
                className={`${navItemBaseClass} ${
                  hoveredNav === "igd" ? "text-[#0b646b]" : "text-[#58647a]"
                }`}
              >
                {isEn ? "Admission & Emergency" : "Konsultasi & IGD"}
              </button>

              <button
                ref={(el) => {
                  navItemRefs.current.coe = el;
                }}
                type="button"
                aria-expanded={openMenu === "coe"}
                onMouseEnter={() => activateMegaMenu("coe")}
                onClick={() => (openMenu === "coe" ? closeMegaMenuNow() : activateMegaMenu("coe"))}
                className={`${navItemBaseClass} gap-1.5 ${
                  openMenu === "coe" || activeRouteKey === "coe" || hoveredNav === "coe"
                    ? "text-[#0b646b]"
                    : "text-[#58647a]"
                }`}
              >
                <span>{isEn ? "Centers of Excellence" : "Pusat Unggulan"}</span>
                <ChevronDown
                  strokeWidth={1.6}
                  className={`h-3.5 w-3.5 shrink-0 text-[#ee6225]/85 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    openMenu === "coe" ? "rotate-180 text-[#ee6225]" : ""
                  }`}
                />
              </button>

              <Link
                ref={(el) => {
                  navItemRefs.current.kamar = el;
                }}
                href="/rumah-sakit"
                onMouseEnter={() => handleDirectNavHover("kamar")}
                className={`${navItemBaseClass} ${
                  activeRouteKey === "kamar" || hoveredNav === "kamar"
                    ? "text-[#0b646b]"
                    : "text-[#58647a]"
                }`}
              >
                {isEn ? "Rooms & Facilities" : "Kamar & Fasilitas"}
              </Link>

              <button
                ref={(el) => {
                  navItemRefs.current.info = el;
                }}
                type="button"
                aria-expanded={openMenu === "info"}
                onMouseEnter={() => activateMegaMenu("info")}
                onClick={() =>
                  openMenu === "info" ? closeMegaMenuNow() : activateMegaMenu("info")
                }
                className={`${navItemBaseClass} gap-1.5 ${
                  openMenu === "info" || activeRouteKey === "info" || hoveredNav === "info"
                    ? "text-[#0b646b]"
                    : "text-[#58647a]"
                }`}
              >
                <span>{isEn ? "Information" : "Informasi"}</span>
                <ChevronDown
                  strokeWidth={1.6}
                  className={`h-3.5 w-3.5 shrink-0 text-[#ee6225]/85 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    openMenu === "info" ? "rotate-180 text-[#ee6225]" : ""
                  }`}
                />
              </button>
            </div>

            {/* Right Spotlight Search + EasyUI CommandMenu (Ctrl+K) + MorphingIcon Mobile Toggle */}
            <div className="flex items-center gap-2">
              <form
                onSubmit={handleNavSearch}
                className="group hidden h-9 w-48 items-center rounded-full border border-[#e5edef] bg-[#f8fbfb] px-3.5 transition-[width,background-color,border-color,box-shadow] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] focus-within:w-56 focus-within:border-[#0e7c86] focus-within:bg-white focus-within:shadow-[0_4px_16px_rgba(14,124,134,0.10)] hover:border-[#cfe3e5] hover:bg-white md:flex xl:w-52 xl:focus-within:w-60"
              >
                <input
                  id="inputSearchNavbar"
                  type="text"
                  value={navSearch}
                  onChange={(e) => setNavSearch(e.target.value)}
                  placeholder={isEn ? "Search RSIA Melinda" : "Cari di RSIA Melinda"}
                  aria-label="Cari di RSIA Melinda"
                  className="w-full bg-transparent text-[12.5px] font-[400] tracking-[0.006em] text-[#4a556b] placeholder:font-[380] placeholder:text-[#8b95a7] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setCommandOpen(true)}
                  aria-label="Buka pencarian cepat (Ctrl+K)"
                  className="ml-1 shrink-0 rounded border border-[#dcebed] bg-white px-1.5 py-0.5 text-[10px] font-[500] text-[#7c94ad] transition hover:border-[#0e7c86] hover:text-[#0b646b]"
                >
                  ⌘K
                </button>
              </form>

              <button
                type="button"
                aria-label={mobileOpen ? "Tutup Menu" : "Buka Menu"}
                onClick={() => setMobileOpen(!mobileOpen)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#d6e8e9] text-[#0b646b] transition hover:bg-[#eef7f7] lg:hidden"
              >
                <MorphingIcon active={mobileOpen} from="menu" to="close" className="h-5 w-5" />
              </button>
            </div>
          </nav>

          {/* EasyUI ScrollProgressNav — 120fps Reading Hairline */}
          <ScrollProgressNav className="absolute right-0 bottom-0 left-0" />

          {/* 4. OUT-OF-FLOW FLOATING MEGA-MENU OVERLAY */}
          <div
            aria-hidden={!openMenu}
            style={{
              height: panelHeight > 0 ? `${panelHeight}px` : undefined,
            }}
            className={`absolute top-full right-0 left-0 z-50 hidden overflow-hidden border-b border-[#e2eef0] bg-white/98 shadow-[0_22px_48px_-16px_rgba(15,23,42,0.12)] backdrop-blur-xl transition-[height,opacity,transform] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] lg:block ${
              openMenu
                ? "pointer-events-auto translate-y-0 opacity-100"
                : "pointer-events-none -translate-y-1.5 opacity-0"
            }`}
          >
            <div ref={panelInnerRef}>
              {renderedMenu === "layanan" ? (
                <div key="panel-layanan" className={panelEnterClass}>
                  <div className="siloam-container grid grid-cols-12 gap-8 py-7">
                    <div className="col-span-3 border-r border-[#edf3f4] pr-6">
                      <p className="melinda-eyebrow mb-3 border-b border-[#f0f5f6] pb-2 text-[#8a97aa]">
                        Layanan Medis Utama
                      </p>
                      <ul className="space-y-1 text-[13.5px]">
                        {[
                          { label: "Persalinan Nyaman & SC ERACS", href: "/nest" },
                          {
                            label: "OBGYN & USG 4D",
                            href: "/mcu/paket/usg-4d-dan-fetomaternal",
                          },
                          {
                            label: "NICU 24 Jam & Kesehatan Anak",
                            href: "/pusat-unggulan/anak-perinatologi",
                          },
                          {
                            label: "Poli Spesialis Penyakit Dalam",
                            href: "/pusat-unggulan/penyakit-dalam",
                          },
                          {
                            label: "Klinik Konseling Laktasi",
                            href: "/pusat-unggulan/laktasi-nutrisi",
                          },
                        ].map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={closeMegaMenuNow}
                              className="group flex items-center justify-between px-2 py-1.5 font-[420] text-[#3d485c] transition hover:bg-[#f4fafa] hover:text-[#0b646b]"
                            >
                              <span>{item.label}</span>
                              <ArrowRight
                                strokeWidth={1.6}
                                className="h-3.5 w-3.5 -translate-x-1 text-[#ee6225] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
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
                        {[
                          { label: "Semua Layanan & Paket", href: "/mcu" },
                          {
                            label: "PrimeCare MCU (Sp.PD)",
                            href: "/mcu/paket/mcu-primecare-penyakit-dalam",
                          },
                          {
                            label: "Antar Obat Hay Melinda",
                            href: "/mcu/paket/hay-melinda-antar-obat",
                          },
                          {
                            label: "Skrining M-NIPT & HPV DNA",
                            href: "/mcu/paket/skrining-genetik-m-nipt-hpv",
                          },
                          {
                            label: "Baby Newborn Photography",
                            href: "/mcu/paket/baby-newborn-photography",
                          },
                          {
                            label: "Nutrisi Ibu Rasayana",
                            href: "/mcu/paket/program-nutrisi-rasayana",
                          },
                          {
                            label: "Saturday Clinic OBGYN",
                            href: "/mcu/paket/saturday-clinic-poli-obgyn-sabtu",
                          },
                          {
                            label: "Imunisasi Anak & Ibu Hamil",
                            href: "/mcu/paket/vaksinasi-anak-idai-dan-ibu-hamil",
                          },
                          {
                            label: "Lab, EKG & Radiologi 24 Jam",
                            href: "/mcu/paket/laboratorium-pk-dan-radiologi-24-jam",
                          },
                          {
                            label: "Melinda Voyage Outreach",
                            href: "/mcu/paket/melinda-voyage-outreach",
                          },
                        ].map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={closeMegaMenuNow}
                            className="px-2 py-1.5 text-[13px] font-[400] text-[#525e73] transition hover:bg-[#f4fafa] hover:text-[#0b646b]"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-4 flex flex-col justify-between bg-gradient-to-br from-[#0b646b] via-[#0c6c74] to-[#0e7c86] p-6 text-white">
                      <div>
                        <span className="melinda-eyebrow text-[#ffb088]">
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
                        className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-[12px] font-[500] text-[#0b646b] transition hover:bg-[#fff3ec] hover:text-[#d95218]"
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
                <div key="panel-coe" className={panelEnterClass}>
                  <div className="siloam-container py-7">
                    <div className="grid grid-cols-12 border-t border-l border-[#dbe9eb]">
                      <div className="col-span-3 flex flex-col justify-between border-r border-b border-[#dbe9eb] bg-[#0b646b] p-6 text-white">
                        <div>
                          <p className="melinda-eyebrow text-[#ffb088]">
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
                          className="mt-5 inline-flex w-full items-center justify-between border border-white/30 px-4 py-2 text-[12px] font-[500] text-white transition hover:border-white hover:bg-white hover:text-[#0b646b]"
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
                            className="group relative flex flex-col justify-between border-r border-b border-[#dbe9eb] bg-white p-4 transition-colors duration-200 hover:bg-[#f6fbfb]"
                          >
                            <span
                              aria-hidden="true"
                              className="absolute inset-x-0 top-0 h-[2px] bg-[#ee6225] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                            />
                            <div>
                              <span className="text-[10.5px] font-[540] tabular-nums tracking-[0.12em] text-[#0e7c86] transition-colors group-hover:text-[#ee6225]">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <p className="mt-1.5 text-[13.5px] font-[480] leading-[1.32] text-[#11393e] transition-colors group-hover:text-[#0b646b]">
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
                <div key="panel-info" className={panelEnterClass}>
                  <div className="siloam-container grid grid-cols-4 gap-7 py-7">
                    <div>
                      <p className="melinda-eyebrow mb-3 border-b border-[#f0f5f6] pb-2 text-[#8a97aa]">
                        Fasilitas &amp; Rawat Inap
                      </p>
                      <ul className="space-y-1">
                        {[
                          { label: "Profil RS & Kamar VIP – KRIS", href: "/rumah-sakit" },
                          { label: "Layanan Persalinan & Ibu-Anak", href: "/nest" },
                          { label: "Mitra AdMedika & BPJS Kesehatan", href: "/bpjs" },
                        ].map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={closeMegaMenuNow}
                              className="block px-2 py-1.5 text-[13.25px] font-[410] text-[#4b566b] transition hover:bg-[#f4fafa] hover:text-[#0b646b]"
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
                            className="flex items-center gap-2 px-2 py-1.5 text-[13.25px] font-[460] text-[#d95218] transition hover:bg-[#fff5ef]"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-[#ee6225]" />
                            <span>Berita Melinda Terbaru</span>
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/informasi-siloam/artikel"
                            onClick={closeMegaMenuNow}
                            className="block px-2 py-1.5 text-[13.25px] font-[410] text-[#4b566b] transition hover:bg-[#f4fafa] hover:text-[#0b646b]"
                          >
                            Blog Edukasi Ibu &amp; Anak
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/cerita-pasien"
                            onClick={closeMegaMenuNow}
                            className="block px-2 py-1.5 text-[13.25px] font-[410] text-[#4b566b] transition hover:bg-[#f4fafa] hover:text-[#0b646b]"
                          >
                            Sambutan Direktur &amp; Kisah Keluarga
                          </Link>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <p className="melinda-eyebrow mb-3 border-b border-[#f0f5f6] pb-2 text-[#8a97aa]">
                        Profil Institusi
                      </p>
                      <ul className="space-y-1">
                        <li>
                          <Link
                            href="/tentang-kami"
                            onClick={closeMegaMenuNow}
                            className="block px-2 py-1.5 text-[13.25px] font-[410] text-[#4b566b] transition hover:bg-[#f4fafa] hover:text-[#0b646b]"
                          >
                            Sejarah &amp; Manajemen RSIA Melinda
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/mysiloam"
                            onClick={closeMegaMenuNow}
                            className="block px-2 py-1.5 text-[13.25px] font-[410] text-[#4b566b] transition hover:bg-[#f4fafa] hover:text-[#0b646b]"
                          >
                            Pendaftaran Online &amp; Hay Melinda
                          </Link>
                        </li>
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
                            className="flex items-center gap-2 px-2 py-1.5 text-[13.25px] font-[460] text-[#0b646b] transition hover:bg-[#f0f9f9]"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-[#0e7c86]" />
                            <span>Rujukan Cepat 1 Halaman</span>
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/hubungi-kami"
                            onClick={closeMegaMenuNow}
                            className="block px-2 py-1.5 text-[13.25px] font-[410] text-[#4b566b] transition hover:bg-[#f4fafa] hover:text-[#0b646b]"
                          >
                            Hubungi Kami ({HOSPITAL_INFO.admissionPhone})
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/faqs"
                            onClick={closeMegaMenuNow}
                            className="block px-2 py-1.5 text-[13.25px] font-[410] text-[#4b566b] transition hover:bg-[#f4fafa] hover:text-[#0b646b]"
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
        </div>

        {/* MOBILE DRAWER */}
        <div
          className={`absolute top-full right-0 left-0 z-50 border-b border-[#d6e8e9] bg-white px-4 py-4 shadow-lg transition-[opacity,transform] duration-200 lg:hidden ${
            mobileOpen
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-2 opacity-0"
          }`}
        >
          <form
            onSubmit={handleNavSearch}
            className="mb-3 flex h-10 items-center rounded-xl border border-[#d6e8e9] bg-[#f4f7f9] px-3"
          >
            <input
              type="text"
              value={navSearch}
              onChange={(e) => setNavSearch(e.target.value)}
              placeholder="Cari dokter atau layanan RSIA Melinda..."
              aria-label="Cari dokter atau layanan RSIA Melinda"
              className="w-full bg-transparent text-sm focus:outline-none"
            />
            <button type="submit" aria-label="Cari" className="text-[#ee6225]">
              <MorphingIcon active={false} from="search" to="search" className="h-4 w-4" />
            </button>
          </form>
          <div className="divide-y divide-[#f1f3f8]">
            {[
              { label: "Pasien & Pengunjung (Beranda)", href: "/" },
              { label: "Jadwal & Cari Dokter", href: "/cari-dokter" },
              { label: "Layanan Kesehatan & Program", href: "/mcu" },
              { label: "Pusat Layanan Unggulan", href: "/pusat-unggulan" },
              { label: "Persalinan Nyaman & Ibu-Anak", href: "/nest" },
              { label: "Profil RS & Kamar VIP – KRIS", href: "/rumah-sakit" },
              { label: "Artikel Kesehatan Ibu & Anak", href: "/informasi-siloam/artikel" },
              { label: "Sambutan Direktur & Kisah Keluarga", href: "/cerita-pasien" },
              { label: "Asuransi AdMedika & BPJS", href: "/bpjs" },
              { label: "Sejarah & Manajemen Kami", href: "/tentang-kami" },
              { label: "Hubungi Kami & FAQ", href: "/hubungi-kami" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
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
              onClick={() => setMobileOpen(false)}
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
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#0b646b] text-xs font-[500] text-white"
          >
            <span>WhatsApp Admission ({HOSPITAL_INFO.whatsappDisplay})</span>
          </a>
        </div>
      </header>

      {/* EasyUI Command Menu (Ctrl+K / Cmd+K) */}
      <CommandMenu open={commandOpen} onClose={() => setCommandOpen(false)} />

      {/* Subtle Ambient Backdrop Dimmer */}
      <div
        aria-hidden="true"
        onClick={closeMegaMenuNow}
        className={`fixed inset-0 z-40 hidden bg-slate-950/10 transition-opacity duration-200 lg:block ${
          openMenu ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
    </>
  );
}
