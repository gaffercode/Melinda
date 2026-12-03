"use client";

import type React from "react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import { CommandMenu, MorphingIcon, ScrollProgressNav } from "@/components/easyui";
import { HOSPITAL_INFO, buildWhatsAppUrl } from "@/data/hospitals";
import { HeaderMegaMenuPanels } from "./header/HeaderMegaMenuPanels";
import { HeaderMobileDrawer } from "./header/HeaderMobileDrawer";
import { type MegaMenuKey, type NavItemKey, resolveActiveRouteKey } from "./header/header-nav-data";
import { useHeaderNavIndicators } from "./header/useHeaderNavIndicators";
import { usePortal } from "./PortalProvider";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function RollLabel({ text }: { text: string }) {
  return (
    <span className="melinda-roll">
      <span className="melinda-roll-in">
        <span>{text}</span>
        <span aria-hidden="true">{text}</span>
      </span>
    </span>
  );
}

export function MelindaWordmark() {
  return (
    <div
      id="logo"
      data-header-wordmark
      className="group flex origin-left items-center gap-2.5 select-none will-change-transform"
    >
      <img
        src="/media/brand/logo-melinda.webp"
        alt="Logo RSIA Melinda DHAI"
        decoding="async"
        className="h-8 w-8 shrink-0 object-contain"
      />
      <span className="text-[18.5px] font-[520] tracking-[-0.022em] text-[#067577] transition-colors duration-200 group-hover:text-[#078d8f] sm:text-[20px]">
        RSIA Melinda DHAI
      </span>
    </div>
  );
}

export function TopBarAndHeader() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const router = useRouter();
  const { locale, setLocale, setLoginOpen, setCareModalOpen } = usePortal();

  const [openMenu, setOpenMenu] = useState<MegaMenuKey | null>(null);
  const [renderedMenu, setRenderedMenu] = useState<MegaMenuKey | null>(null);
  const [hoveredNav, setHoveredNav] = useState<NavItemKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [navSearch, setNavSearch] = useState("");
  const [showPromoStrip, setShowPromoStrip] = useState(true);

  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const megaPanelRef = useRef<HTMLDivElement>(null);
  const megaInnerRef = useRef<HTMLDivElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isEn = locale === "en";
  const waAdmissionUrl = buildWhatsAppUrl(
    "Halo Admission RSIA Melinda DHAI Kediri, saya ingin menanyakan jadwal dokter dan informasi layanan.",
  );

  const activeRouteKey = resolveActiveRouteKey(pathname);

  const { navContainerRef, navItemRefs, pillState, beamState } = useHeaderNavIndicators({
    hoveredNav,
    openMenu,
    activeRouteKey,
  });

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

  const closeMobileDrawer = useCallback(() => {
    setMobileOpen(false);
  }, []);

  const scheduleCloseMenu = useCallback(() => {
    clearCloseTimer();
    if (megaPanelRef.current?.contains(document.activeElement)) return;
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
      setHoveredNav(null);
    }, 120);
  }, [clearCloseTimer]);

  const activateMegaMenu = useCallback(
    (nextKey: MegaMenuKey) => {
      clearCloseTimer();
      setHoveredNav(nextKey);
      setRenderedMenu(nextKey);
      setOpenMenu(nextKey);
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

  useEffect(() => clearCloseTimer, [clearCloseTimer]);

  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const root = document.documentElement;
    const update = () => {
      root.style.setProperty("--site-header-height", `${header.offsetHeight}px`);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--site-header-height");
    };
  }, []);

  useGSAP(
    () => {
      const header = headerRef.current;
      if (!header) return;

      const wordmark = header.querySelector<HTMLElement>("[data-header-wordmark]");
      const allowMotion = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

      const applyScrolled = (scrolled: boolean, immediate = false) => {
        setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
        if (!wordmark) return;
        if (!allowMotion || immediate) {
          gsap.set(wordmark, { scale: scrolled && allowMotion ? 0.98 : 1, force3D: true });
          return;
        }
        gsap.to(wordmark, {
          scale: scrolled ? 0.98 : 1,
          duration: 0.36,
          ease: "power2.out",
          force3D: true,
          overwrite: "auto",
        });
      };

      applyScrolled((window.scrollY || 0) > 48, true);

      ScrollTrigger.create({
        start: 48,
        end: "max",
        onEnter: () => applyScrolled(true),
        onLeaveBack: () => applyScrolled(false),
      });
    },
    { scope: headerRef },
  );

  useLayoutEffect(() => {
    const panel = megaPanelRef.current;
    const inner = megaInnerRef.current;
    if (!panel || !inner) return;
    const allowMotion = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

    if (openMenu) {
      const nextHeight = inner.scrollHeight;
      if (!allowMotion) {
        gsap.set(panel, { height: nextHeight, opacity: 1, y: 0 });
        return;
      }
      gsap.to(panel, {
        height: nextHeight,
        opacity: 1,
        y: 0,
        duration: 0.34,
        ease: "power3.out",
        overwrite: "auto",
      });
    } else {
      if (!allowMotion) {
        gsap.set(panel, { height: 0, opacity: 0, y: 0 });
        return;
      }
      gsap.to(panel, {
        height: 0,
        opacity: 0,
        y: -4,
        duration: 0.24,
        ease: "power2.inOut",
        overwrite: "auto",
      });
    }
  }, [openMenu]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;
      if (e.key === "Escape" && !document.querySelector("dialog[open]")) {
        if (mobileOpen) {
          setMobileOpen(false);
          mobileTriggerRef.current?.focus({ preventScroll: true });
        }
        if (openMenu && megaPanelRef.current?.contains(document.activeElement)) {
          navItemRefs.current[openMenu]?.focus({ preventScroll: true });
        }
        closeMegaMenuNow();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        closeMegaMenuNow();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeMegaMenuNow, mobileOpen, navItemRefs, openMenu]);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    closeMegaMenuNow();
    setMobileOpen(false);
    setCommandOpen(false);
  }, [pathname, closeMegaMenuNow]);

  const handleNavSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!navSearch.trim()) {
      setCommandOpen(true);
      return;
    }
    router.push(`/cari-dokter?q=${encodeURIComponent(navSearch.trim())}`);
    setNavSearch("");
  };

  const navItemBaseClass =
    "relative z-10 inline-flex h-full items-center px-3 whitespace-nowrap text-[13.5px] font-[420] tracking-[0.012em] transition-colors duration-200";

  return (
    <>
      {/* 1. TOP PROMO RIBBON BANNER (Scrolls out naturally above sticky header — zero layout jump) */}
      {showPromoStrip ? (
        <div
          data-promo-strip
          className="border-b-2 border-[#f97316]/85 bg-gradient-to-r from-[#055f61] via-[#067577] to-[#055f61] text-white"
        >
          <div className="siloam-container flex min-h-[46px] items-center justify-between gap-4 py-1.5">
            <Link
              href="/nest"
              className="flex flex-1 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs sm:text-[13px]"
            >
              <span className="font-serif text-[15px] italic font-medium tracking-[0.01em] text-[var(--text-accent-on-dark)] sm:text-base">
                Persalinan Nyaman SC ERACS
              </span>
              <span className="font-[390] tracking-[0.008em] text-white/95">
                di Jl. Balowerti II No. 59 Kota Kediri
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-[500] text-[#067577]">
                <span>WA Admission {HOSPITAL_INFO.whatsappDisplay}</span>
                <span className="rounded-full bg-[var(--text-accent)] px-1.5 py-0.2 text-[9.5px] font-[600] tracking-wider text-white">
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

      <header
        ref={headerRef}
        id="navbar"
        data-scrolled={isScrolled ? "true" : "false"}
        className="sticky top-0 z-50 w-full will-change-transform [transform:translate3d(0,0,0)]"
        onMouseLeave={scheduleCloseMenu}
        onMouseEnter={clearCloseTimer}
      >
        {/* 2. TOP INSTITUTIONAL UTILITY BAR (Fixed 40px height, zero decorative generic icons) */}
        <div className="bg-[#067577] text-white">
          <nav
            aria-label="Top Navigation"
            className="siloam-container flex h-10 items-center justify-between text-[12.5px] tracking-[0.01em]"
          >
            <div className="hidden items-center gap-7 lg:flex">
              <Link
                href="/"
                className={`transition-colors duration-200 ${
                  pathname !== "/tentang-kami" && !pathname.startsWith("/jurnal-kesehatan")
                    ? "font-[500] text-white"
                    : "font-[400] text-white/95 hover:text-white"
                }`}
              >
                {isEn ? "Patients & Visitors" : "Pasien & Pengunjung"}
              </Link>
              <Link
                href="/tentang-kami"
                className={`transition-colors duration-200 ${
                  pathname.startsWith("/tentang-kami")
                    ? "font-[500] text-white"
                    : "font-[400] text-white/95 hover:text-white"
                }`}
              >
                {isEn ? "About & Leadership" : "Profil & Manajemen"}
              </Link>
              <Link
                href="/berita"
                className={`transition-colors duration-200 ${
                  pathname.startsWith("/berita") || pathname.startsWith("/jurnal-kesehatan")
                    ? "font-[500] text-white"
                    : "font-[400] text-white/95 hover:text-white"
                }`}
              >
                {isEn ? "News & Health Education" : "Berita & Edukasi"}
              </Link>
            </div>

            <div className="flex w-full items-center justify-between gap-2 lg:w-auto lg:justify-end lg:gap-5">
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
                className="hidden items-center gap-1.5 rounded-full bg-[var(--text-accent)] px-3 py-1 text-[11.5px] font-[540] text-white shadow-[0_1px_6px_rgba(206,62,11,0.35)] transition hover:bg-[var(--brand-red-orange)] sm:inline-flex"
              >
                <span>{isEn ? "Online Admission" : "Daftar Online"}</span>
              </button>

              <button
                type="button"
                onClick={() => setLocale(locale === "id" ? "en" : "id")}
                className="inline-flex items-center gap-1 text-[12px] font-[460] text-white/95 transition hover:text-white"
                title="Ubah Bahasa"
                aria-label={isEn ? "EN - Switch language to Indonesian" : "ID - Ubah bahasa ke Bahasa Inggris"}
              >
                <span>{locale.toUpperCase()}</span>
                <ChevronDown className="h-3 w-3 text-white/75" strokeWidth={1.6} />
              </button>
            </div>
          </nav>
        </div>

        {/* 3. MAIN LUMINOUS NAVBAR (Constant 63px height, solid white — zero per-frame backdrop-blur GPU readback) */}
        <div
          className={`relative border-b bg-white transition-[box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            isScrolled || openMenu
              ? "border-[#d8e7e9] shadow-[0_10px_28px_-14px_rgba(7,141,143,0.18)]"
              : "border-[#edf1f3]"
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
              className="relative hidden h-full items-center xl:flex"
            >
              <span
                aria-hidden="true"
                style={{
                  width: `${pillState.width}px`,
                  transform: `translate3d(${pillState.left}px, -50%, 0)`,
                  opacity: pillState.visible ? 1 : 0,
                  transition: pillState.animateGlide
                    ? "transform var(--motion-standard) var(--motion-shift-ease), width var(--motion-standard) var(--motion-shift-ease), opacity var(--motion-fast) var(--motion-ease)"
                    : "opacity var(--motion-fast) var(--motion-ease)",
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
                    ? "transform var(--motion-standard) var(--motion-shift-ease), width var(--motion-standard) var(--motion-shift-ease), opacity var(--motion-fast) var(--motion-ease)"
                    : "opacity var(--motion-fast) var(--motion-ease)",
                }}
                className="pointer-events-none absolute bottom-0 left-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#078d8f] via-[#f97316] to-[#ff5a1f]"
              />

              <Link
                ref={(el) => {
                  navItemRefs.current.dokter = el;
                }}
                href="/cari-dokter"
                onMouseEnter={() => handleDirectNavHover("dokter")}
                className={`${navItemBaseClass} ${
                  activeRouteKey === "dokter" || hoveredNav === "dokter"
                    ? "text-[#067577]"
                    : "text-[#58647a]"
                }`}
              >
                <RollLabel text={isEn ? "Find a Doctor" : "Jadwal Dokter"} />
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
                    ? "text-[#067577]"
                    : "text-[#58647a]"
                }`}
              >
                <RollLabel text={isEn ? "Health Services" : "Layanan Kesehatan"} />
                <ChevronDown
                  strokeWidth={1.6}
                  className={`h-3.5 w-3.5 shrink-0 text-[var(--text-accent)]/85 transition-transform duration-(--motion-standard) ease-(--motion-shift-ease) ${
                    openMenu === "layanan" ? "rotate-180 text-[var(--text-accent)]" : ""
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
                  hoveredNav === "igd" ? "text-[#067577]" : "text-[#58647a]"
                }`}
              >
                <RollLabel text={isEn ? "Admission & Emergency" : "Konsultasi & IGD"} />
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
                    ? "text-[#067577]"
                    : "text-[#58647a]"
                }`}
              >
                <RollLabel text={isEn ? "Centers of Excellence" : "Pusat Unggulan"} />
                <ChevronDown
                  strokeWidth={1.6}
                  className={`h-3.5 w-3.5 shrink-0 text-[var(--text-accent)]/85 transition-transform duration-(--motion-standard) ease-(--motion-shift-ease) ${
                    openMenu === "coe" ? "rotate-180 text-[var(--text-accent)]" : ""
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
                    ? "text-[#067577]"
                    : "text-[#58647a]"
                }`}
              >
                <RollLabel text={isEn ? "Rooms & Facilities" : "Kamar & Fasilitas"} />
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
                    ? "text-[#067577]"
                    : "text-[#58647a]"
                }`}
              >
                <RollLabel text={isEn ? "Information" : "Informasi"} />
                <ChevronDown
                  strokeWidth={1.6}
                  className={`h-3.5 w-3.5 shrink-0 text-[var(--text-accent)]/85 transition-transform duration-(--motion-standard) ease-(--motion-shift-ease) ${
                    openMenu === "info" ? "rotate-180 text-[var(--text-accent)]" : ""
                  }`}
                />
              </button>
            </div>

            {/* Right Spotlight Search + EasyUI CommandMenu (Ctrl+K) + MorphingIcon Mobile Toggle */}
            {/* From xl the pill takes what the nav leaves (36–208 px): text field + ⌘K from 11rem,
                text field only from 8rem (so the placeholder is not cut), a search ⌘K chip below. */}
            <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
              <form
                onSubmit={handleNavSearch}
                className="melinda-field-shell group @container hidden h-9 w-48 items-center justify-center rounded-full border border-[#e2e8f0] bg-[#f7fafb] hover:border-[#cfe3e5] hover:bg-white md:flex xl:w-auto xl:min-w-9 xl:max-w-52 xl:flex-1"
              >
                <input
                  id="inputSearchNavbar"
                  type="text"
                  value={navSearch}
                  onChange={(e) => setNavSearch(e.target.value)}
                  placeholder={isEn ? "Search RSIA Melinda" : "Cari di RSIA Melinda"}
                  aria-label="Cari di RSIA Melinda"
                  className="w-full bg-transparent text-[12.5px] font-[400] tracking-[0.006em] text-[#4a556b] placeholder:font-[380] placeholder:text-[#8b95a7] focus:outline-none min-w-0 text-ellipsis px-2.5 @min-[11rem]:pr-0 @min-[11rem]:pl-3.5 @max-[8rem]:hidden"
                />
                <button
                  type="button"
                  onClick={() => setCommandOpen(true)}
                  aria-label="Buka pencarian cepat (Ctrl+K)"
                  className="mr-3.5 ml-1 hidden shrink-0 items-center gap-1 rounded border border-[#dcebed] bg-white px-1.5 py-0.5 text-[10px] font-[500] text-[var(--text-muted)] transition hover:border-[#078d8f] hover:text-[#067577] @min-[11rem]:inline-flex @max-[8rem]:mx-0 @max-[8rem]:inline-flex @max-[8rem]:h-full @max-[8rem]:w-full @max-[8rem]:justify-center @max-[8rem]:rounded-full @max-[8rem]:border-0 @max-[8rem]:bg-transparent"
                >
                  <span className="hidden @max-[8rem]:inline-flex">
                    <MorphingIcon active={false} from="search" to="search" className="h-3 w-3" />
                  </span>
                  ⌘K
                </button>
              </form>

              <button
                type="button"
                ref={mobileTriggerRef}
                aria-label={mobileOpen ? "Tutup Menu" : "Buka Menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#e2e8f0] text-[#067577] transition hover:bg-[#eef7f7] xl:hidden"
              >
                <MorphingIcon active={mobileOpen} from="menu" to="close" className="h-5 w-5" />
              </button>
            </div>
          </nav>

          {/* EasyUI ScrollProgressNav — 120fps Reading Hairline */}
          {!pathname.startsWith("/jurnal-kesehatan/") ? (
            <ScrollProgressNav className="absolute right-0 bottom-0 left-0" />
          ) : null}

          {/* 4. OUT-OF-FLOW FLOATING MEGA-MENU OVERLAY (GSAP height-morphed, zero 1-frame snap) */}
          <HeaderMegaMenuPanels
            openMenu={openMenu}
            renderedMenu={renderedMenu}
            isEn={isEn}
            megaPanelRef={megaPanelRef}
            megaInnerRef={megaInnerRef}
            closeMegaMenuNow={closeMegaMenuNow}
          />
        </div>

        {/* MOBILE DRAWER */}
        <HeaderMobileDrawer
          mobileOpen={mobileOpen}
          navSearch={navSearch}
          waAdmissionUrl={waAdmissionUrl}
          onNavSearchChange={setNavSearch}
          onSearchSubmit={handleNavSearch}
          onClose={closeMobileDrawer}
        />
      </header>

      {/* EasyUI Command Menu (Ctrl+K / Cmd+K) */}
      <CommandMenu open={commandOpen} onClose={() => setCommandOpen(false)} />

      {/* Subtle Ambient Backdrop Dimmer */}
      <div
        aria-hidden="true"
        onClick={closeMegaMenuNow}
        className={`fixed inset-0 z-40 hidden bg-slate-950/10 transition-opacity duration-(--motion-panel) xl:block ${
          openMenu ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
    </>
  );
}
