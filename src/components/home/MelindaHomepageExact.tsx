"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { SpotlightCard } from "@/components/easyui";
import { HOSPITAL_INFO, buildWhatsAppUrl } from "@/data/hospitals";
import type { MelindaNewsItem } from "@/data/news";
import { HomeHeroMedia } from "@/components/home/HomeHeroMedia";
import { HomeOpeningScreen } from "@/components/home/HomeOpeningScreen";
import { MelindaLocationAndReviews } from "@/components/home/MelindaLocationAndReviews";
import { useHomeHeroMotion } from "@/components/home/useHomeHeroMotion";
import { useHomepageScrollChoreography } from "@/components/home/useHomepageScrollChoreography";
import {
  PRIMARY_BPJS_PARTNER,
  SECONDARY_PARTNER_LOGOS,
} from "@/components/home/PartnerLogos";
import { usePortal } from "@/components/layout/PortalProvider";
import {
  COE_SHOWCASE_SLIDES,
  type HeroTab,
  MELINDA_EDITORIAL_STATEMENTS,
} from "@/components/home/sections/home-data";
import { HeroSearchCard } from "@/components/home/sections/HeroSearchCard";
import { MaternalCalculatorSection } from "@/components/home/sections/MaternalCalculatorSection";
import { HomepageJournalSection } from "@/components/home/sections/HomepageJournalSection";
import { HomepageProfileSection } from "@/components/home/sections/HomepageProfileSection";
import { DirectorWelcomeModal } from "@/components/home/sections/DirectorWelcomeModal";

const HERO_SHORTCUT_TILES = [
  { num: "01", label: "Jadwal Dokter", href: "/cari-dokter" },
  { num: "02", label: "Pusat Unggulan", href: "/pusat-unggulan" },
  { num: "03", label: "Persalinan ERACS", href: "/nest" },
  { num: "04", label: "Hay Melinda", href: "/mcu/paket/hay-melinda-antar-obat" },
  { num: "05", label: "Skrining M-NIPT", href: "/mcu/paket/skrining-genetik-m-nipt-hpv" },
  { num: "06", label: "Kamar VIP–KRIS", href: "/rumah-sakit" },
] as const;

export function MelindaHomepageExact({
  initialTab = "all",
  news: newsItems,
}: {
  initialTab?: HeroTab;
  news: readonly MelindaNewsItem[];
}) {
  const { openDoctorBooking } = usePortal();
  const homeRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  useHomeHeroMotion(heroRef);

  const [storyModalOpen, setStoryModalOpen] = useState(false);

  const { scrollToCoeSlide, stepCoeSlide, animateArticleCards } = useHomepageScrollChoreography({
    scope: homeRef,
    coeCount: COE_SHOWCASE_SLIDES.length,
  });

  return (
    <div ref={homeRef} id="Home">
      <HomeOpeningScreen />
      {/* =====================================================================
          SECTION 1–2: BELOOUSSOFF OPENING PINNED STAGE (#heroStage)
          Desktop: inpatient room photo + Three.js GLSL shader stay FIXED while
          hero foreground lifts away and #counter-bar rises at 78% -> 100% over it.
          Mobile & reduced-motion: clean normal vertical flow with zero pin.
         ===================================================================== */}
      <div id="heroStage" data-hero-stage data-stage-chapter="hero" className="relative bg-white">
        {/* SECTION 1: HERO (#homepage) */}
        <section
          ref={heroRef}
          id="homepage"
          className="relative flex flex-col justify-end overflow-hidden bg-white lg:min-h-[clamp(680px,calc(94svh-var(--site-header-height,104px)),880px)]"
        >
          <HomeHeroMedia />

          <div
            data-hero-foreground
            className="siloam-container relative z-10 pt-[clamp(298px,43svh,368px)] pb-7 sm:pt-12 sm:pb-9 lg:pt-12 lg:pb-12"
          >
          <div className="max-w-3xl" data-hero-reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#f97316]/35 bg-white/92 px-3.5 py-1 text-[12px] font-[540] tracking-[0.07em] text-[#067577] uppercase shadow-[0_2px_10px_rgba(15,23,42,0.1)] backdrop-blur-xs">
              <span className="h-2 w-2 rounded-full bg-[#ff5a1f]" />
              <span>RSIA Melinda DHAI Kediri</span>
            </p>
            <h1 className="melinda-h1 mt-3 text-[clamp(1.5rem,2.15vw,2.15rem)] text-[#067577] sm:text-white sm:drop-shadow-[0_2px_18px_rgba(15,23,42,0.28)]">
              Kami merawat ibu, anak dan keluarga
              <br />
              dengan hangat dan standar klinis yang tinggi.
            </h1>
            <p className="melinda-body mt-2 max-w-sm text-[#0f172a] sm:text-white sm:drop-shadow-[0_2px_16px_rgba(15,23,42,0.42)]">
              Periksa kehamilan, rencanakan persalinan, atau cari dokter anak. Cek jadwal dan konfirmasi kunjungan sebelum datang.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3" data-hero-reveal>
            <nav aria-label="Akses cepat rumah sakit" className="flex flex-wrap gap-2">
              <Link className="patient-hero-link patient-hero-link-accent" href="/cari-dokter" data-magnetic>
                <span className="melinda-roll">
                  <span className="melinda-roll-in">
                    <span>Cari dokter</span>
                    <span aria-hidden="true">Cari dokter</span>
                  </span>
                </span>
              </Link>
              <Link className="patient-hero-link" href="/pusat-unggulan" data-magnetic>
                <span className="melinda-roll">
                  <span className="melinda-roll-in">
                    <span>Layanan</span>
                    <span aria-hidden="true">Layanan</span>
                  </span>
                </span>
              </Link>
              <Link className="patient-hero-link" href="/hubungi-kami">
                <span className="melinda-roll">
                  <span className="melinda-roll-in">
                    <span>Kontak &amp; IGD</span>
                    <span aria-hidden="true">Kontak &amp; IGD</span>
                  </span>
                </span>
              </Link>
            </nav>
            <div data-hero-scroll-cue>
              <a
                href="#counter-bar"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#dce8e9] bg-white/88 px-4 py-2 text-[12px] font-[500] text-[#067577] shadow-[0_2px_10px_rgba(15,23,42,0.06)] backdrop-blur-xs transition hover:border-[#078d8f] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#067577]"
              >
                <span>Gulir ke layanan</span>
                <ChevronDown
                  className="h-3.5 w-3.5 text-[#f97316] motion-safe:animate-bounce"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Aligned 2-Column Hero Cards Row */}
          <div className="mt-5 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-stretch" data-hero-reveal>
            {/* Left Column: White Search Box with EasyUI AnimatedTabs */}
            <HeroSearchCard initialTab={initialTab} />

            {/* Right Institutional Commitment Card (Verbatim Director Greeting) */}
            <div className="hidden lg:col-span-6 lg:flex lg:justify-end">
              <div className="relative flex h-full w-full max-w-[490px] flex-col justify-between rounded-xl border border-[#e2e8f0] bg-white/95 p-5 shadow-[0_8px_28px_rgba(15,23,42,0.08)] backdrop-blur-xs sm:p-6">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] rounded-t-xl bg-gradient-to-r from-[#ce3e0b] via-[#f97316] to-[#ff7229]"
                />
                <div>
                  <p className="melinda-eyebrow text-[var(--text-accent)]">Sambutan Direktur Utama</p>
                  <p className="melinda-h3 mt-1.5 text-[#067577]">
                    {HOSPITAL_INFO.director.welcomeGreeting}
                  </p>
                  <p className="melinda-body mt-2">
                    {HOSPITAL_INFO.director.quote}
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
                  <p className="text-[12px] font-[520] text-[#067577]">
                    — {HOSPITAL_INFO.director.name}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStoryModalOpen(true)}
                    className="inline-flex items-center gap-1 text-[12px] font-[540] text-[var(--text-accent)] hover:text-[var(--accent-hover)] hover:underline"
                  >
                    <span>Baca selengkapnya</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 6 ARCHITECTURAL SHORTCUT TILES (Inside cinematic hero with generous breathing room) */}
          <div data-hero-reveal className="mt-6 grid grid-cols-2 border-t border-l border-[#dce8e9] bg-white/96 shadow-[0_8px_24px_rgba(15,23,42,0.10)] backdrop-blur-xs sm:grid-cols-3 lg:grid-cols-6">
            {HERO_SHORTCUT_TILES.map((tile) => (
              <Link
                key={tile.label}
                href={tile.href}
                className="group relative flex flex-col justify-between gap-2.5 border-r border-b border-[#dce8e9] px-4 py-3.5 transition-colors hover:bg-[#f7fafb]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2.5px] bg-[#f97316]/35 transition-colors duration-200 group-hover:bg-[#f97316]"
                />
                <div className="flex items-center justify-between">
                  <span className="text-[10.5px] font-[560] tabular-nums tracking-[0.12em] text-[var(--text-accent)]">
                    {tile.num}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#ea580c]/75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--text-accent)]" />
                </div>
                <span className="text-[13px] font-[480] leading-tight text-[#0f172a] group-hover:text-[#067577]">
                  {tile.label}
                </span>
              </Link>
            ))}
          </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 2: PARTNER KAMI & OPENING STATEMENT (#counter-bar)
            Desktop pinned stage: Belooussoff rising curtain sheet (78% -> 100%).
           ===================================================================== */}
        <section
          id="counter-bar"
          data-stage-chapter="trust"
          data-stage-sheet
          className="relative z-20 border-b border-[#e2e8f0] bg-white py-7 sm:py-8"
        >
          <div
            data-stage-bg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-white will-change-transform"
          />
          <div
            data-stage-content
            className="siloam-container relative z-10 flex h-full flex-col justify-center will-change-transform"
          >
            <div data-stage-editorial className="mb-5 hidden">
              <div className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f97316]" />
                <p className="melinda-eyebrow text-[#067577]">
                  RSIA Melinda DHAI Kediri · Sejak 2001
                </p>
              </div>
              <h2 className="melinda-h2 mt-2 max-w-3xl text-[#0f172a]">
                <span className="melinda-mask">
                  <span>Kami merawat ibu, anak dan keluarga</span>
                </span>
                <span className="melinda-mask">
                  <span>dengan hangat dan standar klinis yang tinggi.</span>
                </span>
              </h2>
              <div
                data-stage-stats
                className="mt-4 grid grid-cols-2 gap-4 border-y border-[#e2e8f0] py-3 sm:grid-cols-4"
              >
                <div>
                  <p className="text-[22px] font-[420] tabular-nums tracking-tight text-[#067577]">
                    2001
                  </p>
                  <p className="melinda-caption mt-0.5">Melayani Kota Kediri</p>
                </div>
                <div>
                  <p className="text-[22px] font-[420] tabular-nums tracking-tight text-[#067577]">
                    11
                  </p>
                  <p className="melinda-caption mt-0.5">Dokter &amp; Tenaga Medis Aktif</p>
                </div>
                <div>
                  <p className="text-[22px] font-[420] tabular-nums tracking-tight text-[#067577]">
                    24 Jam
                  </p>
                  <p className="melinda-caption mt-0.5">IGD Maternal &amp; NICU</p>
                </div>
                <div>
                  <p className="text-[22px] font-[420] tracking-tight text-[#067577]">
                    Terakreditasi
                  </p>
                  <p className="melinda-caption mt-0.5">LARS</p>
                </div>
              </div>
            </div>

            <div data-home-partner-head className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f97316]" />
                <span className="melinda-eyebrow text-[#067577]">
                  Partner Penjaminan &amp; Asuransi
                </span>
              </div>

              <Link
                href="/bpjs"
                className="inline-flex items-center gap-1.5 text-[12px] font-[520] text-[var(--text-accent)] transition hover:text-[#c94a14]"
              >
                <span>{HOSPITAL_INFO.privateInsurerCount} Asuransi Swasta &amp; Korporasi</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Featured Primary Partner: BPJS Kesehatan */}
            <Link
              data-home-partner-logo
              href="/bpjs"
              title="Mitra Utama Kami — BPJS Kesehatan"
              aria-label="Mitra Utama Kami BPJS Kesehatan"
              className="group mt-3.5 flex flex-col items-start justify-between gap-3 border border-[#cce4e5] bg-[#f7fafb] px-4 py-3.5 transition-colors duration-150 hover:border-[#078d8f] hover:bg-[#eff8f8] sm:flex-row sm:items-center sm:px-6 sm:py-4"
            >
              <div>
                <p className="text-[10.5px] font-[560] tracking-[0.12em] text-[#067577] uppercase">
                  Mitra Utama Kami
                </p>
                <p className="mt-0.5 text-[16px] font-[520] tracking-[-0.015em] text-[#0f172a] sm:text-[18px]">
                  BPJS Kesehatan
                </p>
                <p className="mt-0.5 text-[12px] text-[#525c73]">
                  Melayani peserta JKN · Rawat jalan rujukan, persalinan, IGD 24 jam &amp; kamar standar KRIS
                </p>
              </div>
              <img
                src={PRIMARY_BPJS_PARTNER.src}
                alt={PRIMARY_BPJS_PARTNER.name}
                width={200}
                height={44}
                loading="lazy"
                decoding="async"
                className="h-[34px] w-auto shrink-0 object-contain transition-transform duration-200 group-hover:scale-[1.03] sm:h-[44px]"
              />
            </Link>

            {/* 24 Major Insurance, TPA, Lab, PMI & Banking Partners (Symmetric 6x4 Matrix) */}
            <div className="grid grid-cols-2 border-l border-[#e2e8f0] sm:grid-cols-3 md:grid-cols-6">
              {SECONDARY_PARTNER_LOGOS.map(({ slug, name, src, homeClass }) => (
                <Link
                  key={slug}
                  data-home-partner-logo
                  href="/bpjs"
                  title={name}
                  aria-label={`Mitra Penjaminan ${name}`}
                  className="group flex h-[46px] items-center justify-center border-r border-b border-[#e2e8f0] bg-white px-2.5 py-2 transition-colors duration-150 hover:bg-[#f7fafb] sm:h-[48px]"
                >
                  <img
                    src={src}
                    alt={name}
                    width={140}
                    height={36}
                    loading="lazy"
                    decoding="async"
                    className={`${homeClass} h-auto w-auto object-contain transition-transform duration-200 group-hover:scale-[1.04]`}
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* =====================================================================
          SECTION 3: PUSAT UNGGULAN — CONTINUOUS HORIZONTAL GPU SHOWCASE (#siloamCoes)
          Belooussoff #collection pattern: all 6 plates mounted in one GPU track,
          scrubbed with focal grow + internal image counter-parallax (0 React re-renders).
         ===================================================================== */}
      <div className="bg-white">
      <section id="siloamCoes" data-stage-chapter="track" className="overflow-hidden border-b border-[#e2e8f0] bg-white py-10 lg:py-9">
        <div className="siloam-container">
          <div
            data-coe-rule
            aria-hidden="true"
            className="h-[2px] w-full origin-left bg-gradient-to-r from-[#067577] via-[#078d8f] to-[#f97316]"
          />

          <div className="mt-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <div className="flex items-center gap-3">
                <p className="melinda-eyebrow text-[var(--text-accent)]">01 — 06 · Pusat Unggulan</p>
                <span
                  data-coe-counter
                  className="rounded-full bg-[#fff7ed] px-2 py-0.5 text-[11px] font-[560] tabular-nums tracking-[0.08em] text-[var(--text-accent)] ring-1 ring-[#f97316]/25"
                >
                  01 / 06
                </span>
              </div>
              <h2 className="melinda-h2 mt-1.5">
                <span className="melinda-mask">
                  <span>Pusat Layanan Ibu, Anak &amp; Keluarga</span>
                </span>
              </h2>
              <p className="melinda-body mt-2">
                Pilih unit untuk melihat cakupan layanan, pemeriksaan yang tersedia, dan jadwal tim yang bertugas.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:items-end">
              {/* Zero-rerender index rail synced directly via DOM data-active */}
              <div className="flex flex-wrap gap-1.5">
                {COE_SHOWCASE_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.index}
                    type="button"
                    data-coe-nav-btn
                    data-active={idx === 0 ? "true" : "false"}
                    onClick={() => scrollToCoeSlide(idx)}
                    className="inline-flex items-center gap-1.5 border border-[#e2e8f0] bg-white px-2.5 py-1.5 text-[11.5px] font-[450] text-[#525c73] transition-colors hover:border-[#078d8f] hover:text-[#067577] data-[active=true]:border-[#067577] data-[active=true]:bg-[#067577] data-[active=true]:font-[520] data-[active=true]:text-white"
                  >
                    <span className="tabular-nums text-[10px]">{slide.index}</span>
                    <span>{slide.eyebrow}</span>
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center border border-[#e2e8f0]">
                  <button
                    type="button"
                    aria-label="Sebelumnya"
                    onClick={() => stepCoeSlide(-1)}
                    className="flex h-8.5 w-8.5 items-center justify-center border-r border-[#e2e8f0] text-[#067577] transition hover:bg-[#f4fafa]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Berikutnya"
                    onClick={() => stepCoeSlide(1)}
                    className="flex h-8.5 w-8.5 items-center justify-center text-[#067577] transition hover:bg-[#f4fafa]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <Link
                  href="/pusat-unggulan"
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-[520] text-[#067577] transition hover:text-[var(--text-accent)]"
                >
                  <span className="melinda-roll">
                    <span className="melinda-roll-in">
                      <span>Lihat Semua Unit</span>
                      <span aria-hidden="true">Lihat Semua Unit</span>
                    </span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--text-accent)]" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-4 h-[2px] w-full overflow-hidden bg-[#eaf2f3]">
            <div
              data-coe-progress
              className="h-full origin-left will-change-transform"
              style={{
                transform: "scaleX(0)",
                background: "linear-gradient(90deg, #067577 0%, #078d8f 55%, #f97316 100%)",
              }}
            />
          </div>
        </div>

        {/* Continuous 6-Plate Horizontal GPU Track */}
        <div
          data-coe-viewport
          className="mt-6 overflow-x-auto pb-2 lg:overflow-hidden lg:pb-0"
        >
          <div
            data-coe-track
            className="flex gap-5 px-4 will-change-transform sm:px-6 lg:px-[max(3.75rem,calc((100vw-1600px)/2+3.75rem))]"
          >
            {COE_SHOWCASE_SLIDES.map((card) => (
              <Link
                key={card.index}
                data-coe-tile
                href={card.href}
                className="group relative flex w-[82vw] shrink-0 flex-col justify-between border border-[#e2e8f0] bg-white transition-colors hover:border-[#9fd3d6] hover:bg-[#fafdfd] sm:w-[46vw] lg:w-[clamp(340px,30vw,440px)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-[2.5px] bg-[#f97316]/40 transition-colors duration-200 group-hover:bg-[#f97316]"
                />
                <div>
                  <div className="flex items-center justify-between border-b border-[#e2e8f0] px-4 py-2.5 text-[11px]">
                    <span className="font-[560] tabular-nums tracking-[0.12em] text-[var(--text-accent)]">
                      {card.index}
                    </span>
                    <span className="font-[440] text-[#64748b]">{card.eyebrow}</span>
                  </div>
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#e2e8f0] bg-[#eef7f7]">
                    <img
                      data-coe-img
                      src={card.image}
                      alt={card.title}
                      width={1200}
                      height={750}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: card.objectPosition }}
                      className="h-full w-[112%] max-w-none -ml-[6%] object-cover will-change-transform"
                    />
                  </div>
                  <div className="p-4 sm:p-5">
                    <h3 className="melinda-h3 transition-colors group-hover:text-[#067577]">
                      {card.title}
                    </h3>
                    <p className="melinda-caption mt-2 line-clamp-3">{card.desc}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-[#eef5f6] px-4 py-3 text-[12px] font-[500] text-[#067577] group-hover:text-[var(--text-accent)] sm:px-5">
                  <span className="melinda-roll">
                    <span className="melinda-roll-in">
                      <span>Pelajari layanan</span>
                      <span aria-hidden="true">Pelajari layanan</span>
                    </span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      </div>

      {/* =====================================================================
          SHARED #melindaDarkzone — Zero-Paint GPU Alpha Veil Morph (#f7fafb -> #0f172a)
          Wraps Section 4 (#siloamServices) + Section 5 (#patientStories) with zero seam.
         ===================================================================== */}
      <div id="melindaDarkzone" data-darkzone data-stage-chapter="darkzone" data-stage-window className="relative bg-transparent">
        <div
          data-darkzone-veil
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[#0f172a] opacity-0 will-change-[opacity]"
        />
      {/* =====================================================================
          SECTION 4: EDITORIAL 4 STATEMENTS (#siloamServices)
         ===================================================================== */}
      <section id="siloamServices" className="relative z-10 border-b border-[#e2e8f0] bg-white py-16 sm:py-20">
        <div className="siloam-container grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:sticky lg:top-[calc(var(--site-header-height,104px)+28px)] lg:col-span-4 lg:pr-4">
            <p className="melinda-eyebrow text-[var(--text-accent)]">Layanan Medis Terpadu</p>
            <h2 className="melinda-h2 mt-2">
              <span className="melinda-mask">
                <span>Panduan Memilih Layanan</span>
              </span>
            </h2>
            <p className="melinda-body mt-3">
              Temukan langkah berikutnya untuk rencana persalinan, pemeriksaan anak, medical check-up, atau kunjungan dengan jaminan kesehatan.
            </p>
            <Link
              href="/mcu"
              className="mt-6 inline-flex items-center gap-2 text-[12.5px] font-[520] text-[#067577] transition hover:text-[var(--text-accent)]"
            >
              <span className="melinda-roll">
                <span className="melinda-roll-in">
                  <span>Lihat Katalog Program</span>
                  <span aria-hidden="true">Lihat Katalog Program</span>
                </span>
              </span>
              <ArrowRight className="h-4 w-4 text-[var(--text-accent)]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {MELINDA_EDITORIAL_STATEMENTS.map((item) => (
              <Link
                key={item.num}
                data-service-item
                href={item.href}
                className="group relative flex flex-col justify-between pt-5 transition"
              >
                <span
                  data-service-rule
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left bg-[#d5e5e6] transition-colors group-hover:bg-[#f97316]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-[2px] w-10 bg-[#f97316] transition-all duration-200 group-hover:w-20"
                />
                <div>
                  <span className="text-[11px] font-[540] tabular-nums tracking-[0.12em] text-[var(--text-accent)]">
                    {item.num}
                  </span>
                  <h3 className="melinda-h3 mt-2 transition group-hover:text-[#067577]">
                    {item.title}
                  </h3>
                  <p className="melinda-body mt-2">{item.statement}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-[500] text-[#067577] group-hover:text-[var(--text-accent)]">
                  <span>{item.linkLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--text-accent)]" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: SAMBUTAN DIREKTUR UTAMA (#patientStories — Verbatim Documentary Stage)
         ===================================================================== */}
      <section
        id="patientStories"
        data-stage-chapter="stories"
        className="relative z-10 flex min-h-[540px] w-full items-center overflow-hidden bg-transparent lg:min-h-[min(740px,calc(100svh-var(--site-header-height,104px)))]"
      >
        <img
          data-director-photo
          src={HOSPITAL_INFO.director.deskPhoto}
          alt={`Aktivitas Pelayanan ${HOSPITAL_INFO.director.name} di RSIA Melinda DHAI Kediri`}
          width={1254}
          height={1254}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: "50% 30%" }}
          className="absolute inset-y-0 right-0 z-0 h-full w-full object-cover brightness-[0.95] contrast-[1.03] saturate-[1.04] will-change-transform lg:w-[60%]"
        />
        <div
          className="pointer-events-none absolute inset-0 z-[2]"
          style={{
            background:
              "linear-gradient(90deg, #0f172a 0%, #0f172a 39%, rgba(15,23,42,0.88) 49%, rgba(15,23,42,0.34) 68%, rgba(15,23,42,0.14) 100%), linear-gradient(180deg, rgba(15,23,42,0.28) 0%, rgba(15,23,42,0.06) 45%, rgba(15,23,42,0.34) 100%)",
          }}
        />
        {/* Behind-portrait drifting editorial watermark (Belooussoff #main-hand sandwich) */}
        <div
          data-director-watermark
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-[3] hidden -translate-y-1/2 select-none overflow-hidden text-center text-[clamp(4.5rem,10vw,9.5rem)] font-[600] tracking-[0.08em] whitespace-nowrap text-white/[0.045] uppercase will-change-transform lg:block"
        >
          MELINDA · 2001
        </div>

        <div className="siloam-container relative z-10 flex items-center py-14">
          <div className="max-w-lg text-white">
            <p data-director-reveal className="melinda-eyebrow text-[#fb923c]">Sambutan Direktur Utama</p>
            <h2 className="melinda-h2 mt-2 text-white">
              <span className="melinda-mask">
                <span>{HOSPITAL_INFO.director.welcomeGreeting}</span>
              </span>
            </h2>

            <Link
              data-director-reveal
              href="/tentang-kami#sambutan"
              className="group mt-4 flex items-center gap-3"
            >
              <img
                src={HOSPITAL_INFO.director.photo}
                alt={HOSPITAL_INFO.director.name}
                width={44}
                height={44}
                loading="lazy"
                decoding="async"
                className="h-11 w-11 shrink-0 rounded-full border border-white/40 object-cover object-top"
              />
              <div>
                <p className="text-[13.5px] font-[520] text-white group-hover:underline">
                  {HOSPITAL_INFO.director.name}
                </p>
                <p className="text-[11.5px] text-white/75">
                  {HOSPITAL_INFO.director.role} ({HOSPITAL_INFO.director.tenure})
                </p>
              </div>
            </Link>

            <p data-director-reveal className="melinda-body mt-4 text-white/90">
              {HOSPITAL_INFO.director.quote}
            </p>
            <p data-director-reveal className="melinda-body mt-2.5 text-white/85">
              {HOSPITAL_INFO.director.welcomeClosing}
            </p>

            <div
              data-director-reveal
              className="mt-5 flex flex-col items-start gap-2.5 text-[13px] font-[500] text-white"
            >
              <button
                type="button"
                onClick={() => setStoryModalOpen(true)}
                className="inline-flex items-center gap-2 hover:text-[#fb923c]"
              >
                <span className="melinda-roll">
                  <span className="melinda-roll-in">
                    <span>Baca Sambutan Lengkap</span>
                    <span aria-hidden="true">Baca Sambutan Lengkap</span>
                  </span>
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                href="/tentang-kami#sambutan"
                className="inline-flex items-center gap-2 hover:text-[#fb923c]"
              >
                <span className="melinda-roll">
                  <span className="melinda-roll-in">
                    <span>Lihat Sambutan &amp; Komitmen Kami</span>
                    <span aria-hidden="true">Lihat Sambutan &amp; Komitmen Kami</span>
                  </span>
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Crisp white horizontal wipe curtain handing off cleanly to #makeAppointment */}
        <div
          data-melinda-wipe
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 hidden bg-white will-change-transform lg:block"
          style={{ transform: "translateX(102%)" }}
        />
      </section>
      </div>

      {/* =====================================================================
          SECTION 6: PENDAFTARAN POLIKLINIK (#makeAppointment)
         ===================================================================== */}
      <section id="makeAppointment" data-stage-chapter="calm" data-stage-window className="bg-transparent py-16">
        <div className="siloam-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="melinda-eyebrow text-[var(--text-accent)]">Pendaftaran &amp; Konfirmasi</p>
            <h2 className="melinda-h2 mt-2">
              <span className="melinda-mask">
                <span>Cara Daftar Kunjungan Poliklinik</span>
              </span>
            </h2>
            <p className="melinda-body mt-2.5">
              Pilih dokter dan tanggal kunjungan melalui pendaftaran online. Hubungi petugas melalui WhatsApp untuk memastikan jadwal atau menanyakan jaminan.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
            <a
              data-appointment-card
              href={buildWhatsAppUrl(
                "Halo Admission RSIA Melinda DHAI Kediri, saya ingin konfirmasi jadwal dokter dan pendaftaran poliklinik.",
              )}
              target="_blank"
              rel="noreferrer noopener"
              className="group relative h-[320px] overflow-hidden rounded-xl bg-[#067577]"
            >
              <img
                data-appointment-photo
                src="/media/facilities/resepsionis.webp"
                alt="Konfirmasi WhatsApp Admission RSIA Melinda DHAI"
                width={1000}
                height={750}
                loading="lazy"
                decoding="async"
                className="absolute inset-x-0 -top-[12%] h-[112%] w-full object-cover will-change-transform"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(10,10,11,0.05) 35%, rgba(10,10,11,0.86) 100%)",
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="mb-2 inline-block rounded bg-[var(--text-accent)] px-2.5 py-0.5 text-[10.5px] font-[540] tracking-wide text-white uppercase">
                  Respons Cepat
                </span>
                <h3 className="melinda-h3 text-white">
                  WhatsApp Admission ({HOSPITAL_INFO.whatsappDisplay})
                </h3>
                <span className="mt-2 inline-flex items-center gap-2 text-[12.5px] font-[500] text-white/90 group-hover:text-[#fb923c]">
                  <span className="melinda-roll">
                    <span className="melinda-roll-in">
                      <span>Konfirmasi Jadwal &amp; Asuransi</span>
                      <span aria-hidden="true">Konfirmasi Jadwal &amp; Asuransi</span>
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </a>

            <button
              data-appointment-card
              type="button"
              onClick={() => openDoctorBooking()}
              className="group relative h-[320px] overflow-hidden rounded-xl bg-[#067577] text-left"
            >
              <img
                data-appointment-photo
                src="/media/facilities/hospital-galeri-2.webp"
                alt=""
                width={1000}
                height={750}
                loading="lazy"
                decoding="async"
                className="absolute inset-x-0 -top-[12%] h-[112%] w-full object-cover will-change-transform"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(10,10,11,0.05) 35%, rgba(6,117,119,0.9) 100%)",
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="mb-2 inline-block rounded bg-[var(--text-accent)] px-2.5 py-0.5 text-[10.5px] font-[540] tracking-wide text-white uppercase">
                  Booking Online
                </span>
                <h3 className="melinda-h3 text-white">Pendaftaran Poliklinik Online</h3>
                <span className="mt-2 inline-flex items-center gap-2 text-[12.5px] font-[500] text-white/90 group-hover:text-[#fb923c]">
                  <span className="melinda-roll">
                    <span className="melinda-roll-in">
                      <span>Pilih Dokter &amp; Tanggal Kunjungan</span>
                      <span aria-hidden="true">Pilih Dokter &amp; Tanggal Kunjungan</span>
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6A: BERITA MELINDA (#promoHomepage + EasyUI SpotlightCard)
         ===================================================================== */}
      <section id="promoHomepage" className="border-t border-[#e7eff0] bg-white py-16">
        <div className="siloam-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="melinda-eyebrow text-[var(--text-accent)]">Kabar Rumah Sakit</p>
              <h2 className="melinda-h2 mt-1.5">
                <span className="melinda-mask">
                  <span>Berita Melinda</span>
                </span>
              </h2>
            </div>
            <Link
              href="/berita"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-[520] text-[#067577] hover:text-[var(--text-accent)]"
            >
              <span>Lihat Semua Berita</span>
              <ArrowRight className="h-4 w-4 text-[var(--text-accent)]" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newsItems.map((news) => (
              <div key={news.slug} data-news-card className="h-full">
                <SpotlightCard className="h-full rounded-xl border border-[#e5f1f2] bg-white transition hover:border-[#b9dfe2]">
                  <article className="group flex h-full flex-col justify-between">
                  <div>
                    <Link
                      href={`/berita/${news.slug}`}
                      className="relative block h-44 w-full overflow-hidden bg-[#078d8f]"
                    >
                      <img
                        src={news.image}
                        alt={news.title}
                        width={1200}
                        height={675}
                        loading="lazy"
                        decoding="async"
                        style={{
                          objectPosition: news.objectPosition ?? (news.imageFit ? "center" : "50% 35%"),
                          objectFit: news.imageFit,
                          backgroundColor: news.imageFit ? "white" : undefined,
                        }}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute top-3 left-3 rounded bg-[var(--text-accent)] px-2.5 py-0.5 text-[10.5px] font-[520] text-white">
                        {news.badge}
                      </span>
                    </Link>

                    <div className="p-4">
                      <p className="melinda-meta">
                        {news.publishedDate} · {news.readMinutes} menit baca
                      </p>
                      <Link href={`/berita/${news.slug}`}>
                        <h3 className="mt-1.5 line-clamp-2 text-[15px] font-[480] leading-[1.36] text-[#0f172a] transition group-hover:text-[#067577]">
                          {news.title}
                        </h3>
                      </Link>
                      <p className="melinda-caption mt-2 line-clamp-3">{news.excerpt}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-[#eef5f5] px-4 py-3">
                    <Link
                      href={`/berita/${news.slug}`}
                      className="inline-flex items-center gap-1.5 text-[12px] font-[520] text-[#067577] hover:text-[var(--text-accent)]"
                    >
                      <span>Baca Berita</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--text-accent)]" />
                    </Link>
                    {news.slug === "program-rujukan-cepat-satu-halaman-melinda" ? (
                      <Link
                        href="/rujukan-cepat"
                        className="rounded bg-[#fff7ed] px-2.5 py-1 text-[11px] font-[520] text-[var(--text-accent)] transition hover:bg-[#f97316] hover:text-[#fdf8f0]"
                      >
                        Form Rujukan
                      </Link>
                    ) : null}
                  </div>
                  </article>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="accreditation-network"
        data-stage-chapter="footer"
        data-stage-window
        aria-labelledby="accreditation-network-title"
        className="border-t border-[var(--swiss-line)] bg-transparent py-8 sm:py-10"
      >
        <div className="siloam-container text-center">
          <h2 id="accreditation-network-title" className="melinda-caption font-semibold">
            Akreditasi dan Mitra RSIA Melinda
          </h2>
          <ul className="mx-auto mt-5 grid max-w-[24rem] grid-cols-2 gap-x-6 gap-y-4 md:max-w-[66rem] md:grid-cols-4 md:gap-x-8 md:gap-y-6">
            <li data-accred-item className="flex h-24 min-w-0 items-center justify-center sm:h-28">
              <a
                href="https://kemkes.go.id/"
                target="_blank"
                rel="noreferrer noopener"
                title="Situs resmi Kementerian Kesehatan RI (tab baru)"
                className="flex items-center justify-center transition-opacity duration-(--motion-fast) ease-(--motion-ease) hover:opacity-80"
              >
                <img
                  src="/media/brand/kemenkes-ri.svg"
                  alt="Kementerian Kesehatan Republik Indonesia"
                  width={760}
                  height={567}
                  loading="lazy"
                  decoding="async"
                  className="h-[4.25rem] w-auto max-w-full sm:h-[4.75rem] lg:h-[5.25rem]"
                />
              </a>
            </li>
            <li data-accred-item className="flex h-24 min-w-0 flex-col items-center justify-center gap-1 sm:h-28">
              <a
                href="https://dhp.or.id/"
                target="_blank"
                rel="noreferrer noopener"
                title="Situs resmi LARS DHP (tab baru)"
                className="flex flex-col items-center justify-center gap-1 transition-opacity duration-(--motion-fast) ease-(--motion-ease) hover:opacity-80"
              >
                <img
                  src="/media/brand/lars-emblem.png"
                  alt="LARS DHP"
                  width={348}
                  height={304}
                  loading="lazy"
                  decoding="async"
                  className="h-[4.25rem] w-auto shrink-0 sm:h-20 lg:h-[5.25rem]"
                />
                <span
                  aria-hidden="true"
                  className="text-sm leading-4 font-bold text-[var(--text-title)]"
                >
                  LARS DHP
                </span>
              </a>
            </li>
            <li data-accred-item className="flex h-24 min-w-0 items-center justify-center sm:h-28">
              <a
                href="https://bpjs-kesehatan.go.id/"
                target="_blank"
                rel="noreferrer noopener"
                title="Situs resmi BPJS Kesehatan (tab baru)"
                className="flex items-center justify-center transition-opacity duration-(--motion-fast) ease-(--motion-ease) hover:opacity-80"
              >
                <img
                  src="/media/brand/bpjs-kesehatan.svg"
                  alt="BPJS Kesehatan"
                  width={195}
                  height={30}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-36 max-w-full lg:w-44"
                />
              </a>
            </li>
            <li data-accred-item className="flex h-24 min-w-0 items-center justify-center sm:h-28">
              <a
                href="https://satusehat.kemkes.go.id/"
                target="_blank"
                rel="noreferrer noopener"
                title="Situs resmi SATUSEHAT (tab baru)"
                className="flex items-center justify-center transition-opacity duration-(--motion-fast) ease-(--motion-ease) hover:opacity-80"
              >
                <img
                  src="/media/brand/satusehat.png"
                  alt="SATUSEHAT"
                  width={326}
                  height={73}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-36 max-w-full lg:w-44"
                />
              </a>
            </li>
            <li data-accred-item className="flex h-24 min-w-0 items-center justify-center sm:h-28">
              <a
                href="https://persijatim.id/"
                target="_blank"
                rel="noreferrer noopener"
                title="Situs resmi PERSI Jawa Timur (tab baru)"
                className="flex items-center justify-center transition-opacity duration-(--motion-fast) ease-(--motion-ease) hover:opacity-80"
              >
                <img
                  src="/media/brand/persi-jawa-timur.webp"
                  alt="PERSI Jawa Timur"
                  width={96}
                  height={96}
                  loading="lazy"
                  decoding="async"
                  className="h-[4.5rem] w-auto sm:h-20 lg:h-[5.25rem]"
                />
              </a>
            </li>
            <li data-accred-item className="flex h-24 min-w-0 items-center justify-center sm:h-28">
              <a
                href="https://arssi.or.id/"
                target="_blank"
                rel="noreferrer noopener"
                title="Situs resmi ARSSI (tab baru)"
                className="flex items-center justify-center transition-opacity duration-(--motion-fast) ease-(--motion-ease) hover:opacity-80"
              >
                <img
                  src="/media/brand/arssi.webp"
                  alt="ARSSI — Asosiasi Rumah Sakit Swasta Indonesia"
                  width={420}
                  height={401}
                  loading="lazy"
                  decoding="async"
                  className="h-[4.5rem] w-auto sm:h-20 lg:h-[5.25rem]"
                />
              </a>
            </li>
            <li data-accred-item className="flex h-24 min-w-0 items-center justify-center sm:h-28">
              <a
                href="https://apsai.or.id/"
                target="_blank"
                rel="noreferrer noopener"
                title="Situs resmi Asosiasi Perusahaan Sahabat Anak Indonesia (tab baru)"
                className="flex items-center justify-center transition-opacity duration-(--motion-fast) ease-(--motion-ease) hover:opacity-80"
              >
                <img
                  src="/media/brand/sahabat-anak-indonesia.webp"
                  alt="Asosiasi Perusahaan Sahabat Anak Indonesia"
                  width={640}
                  height={163}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-40 max-w-full sm:w-44 lg:w-48"
                />
              </a>
            </li>
            <li data-accred-item className="flex h-24 min-w-0 items-center justify-center sm:h-28">
              <a
                href="https://www.medify.id/"
                target="_blank"
                rel="noreferrer noopener"
                title="Situs resmi Medify (tab baru)"
                className="flex items-center justify-center transition-opacity duration-(--motion-fast) ease-(--motion-ease) hover:opacity-80"
              >
                <img
                  src="/media/brand/medify.png"
                  alt="Medify"
                  width={1417}
                  height={305}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-36 max-w-full lg:w-44"
                />
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6B: LOKASI PETA GREY & GOOGLE REVIEWS (#melindaLocationReviews)
         ===================================================================== */}
      <MelindaLocationAndReviews />

      {/* =====================================================================
          SECTION 7: KALKULATOR KEHAMILAN (#healthCalculator — Melinda Red-Orange)
         ===================================================================== */}
      <MaternalCalculatorSection />

      {/* =====================================================================
          SECTION 8: BLOG EDUKASI (#articleHomepage + EasyUI AnimatedTabs & SpotlightCard)
         ===================================================================== */}
      <HomepageJournalSection animateArticleCards={animateArticleCards} />

      {/* =====================================================================
          SECTION 9: PROFIL SINGKAT INSTITUSI (Homepage-only closing summary)
         ===================================================================== */}
      <HomepageProfileSection />

      {/* MODAL: DIRECTOR MESSAGE (VERBATIM) */}
      <DirectorWelcomeModal open={storyModalOpen} onClose={() => setStoryModalOpen(false)} />
    </div>
  );
}
