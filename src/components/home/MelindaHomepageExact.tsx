"use client";

import type React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import {
  AnimatedTabs,
  MagneticButton,
  MorphingIcon,
  SpotlightCard,
} from "@/components/easyui";
import { DOCTORS } from "@/data/doctors";
import { HOSPITAL_INFO, buildWhatsAppUrl } from "@/data/hospitals";
import { MCU_PACKAGES } from "@/data/mcu";
import { ARTICLE_CATEGORIES, HEALTH_ARTICLES } from "@/data/articles";
import type { MelindaNewsItem } from "@/data/news";
import { DirectorAmbientCanvas } from "@/components/home/DirectorAmbientCanvas";
import { HomeHeroMedia } from "@/components/home/HomeHeroMedia";
import { MelindaLocationAndReviews } from "@/components/home/MelindaLocationAndReviews";
import { useHomeHeroMotion } from "@/components/home/useHomeHeroMotion";
import { useHomepageScrollChoreography } from "@/components/home/useHomepageScrollChoreography";
import {
  PRIMARY_BPJS_PARTNER,
  SECONDARY_PARTNER_LOGOS,
} from "@/components/home/PartnerLogos";
import { BlogBanner } from "@/components/layout/BlogBanner";
import { usePortal } from "@/components/layout/PortalProvider";
import { PortalDialog } from "@/components/layout/PortalDialog";

type HeroTab = "all" | "doctor" | "service";

const SMART_PLACEHOLDERS = [
  "Kebidanan & Kandungan (OBGYN)",
  "dr. Dibya Arfianda, Sp.OG",
  "Persalinan Nyaman SC ERACS",
  "Skrining Kromosom M-NIPT",
  "Tumbuh Kembang & Imunisasi Anak",
];

// Swiss-numbered 01–06 Pusat Unggulan (Persalinan & ERACS sampai Anestesi & KIC)
const COE_SHOWCASE_SLIDES = [
  {
    index: "01",
    eyebrow: "Persalinan & ERACS",
    title: "Persalinan Normal & Sesar ERACS",
    desc: "Diskusikan pilihan persalinan dengan dokter kandungan. Kamar bersalin RSIA Melinda buka 24 jam.",
    image: "/media/facilities/coe-persalinan-konsultasi.webp",
    objectPosition: "55% 46%",
    href: "/nest",
  },
  {
    index: "02",
    eyebrow: "OBGYN & USG 4D",
    title: "Kebidanan, Kandungan & USG 4D",
    desc: "Cek jadwal Poli Kandungan untuk kontrol kehamilan, USG, program hamil, dan konsultasi kontrasepsi.",
    image: "/media/facilities/coe-obgyn-usg4d.webp",
    objectPosition: "22% 45%",
    href: "/pusat-unggulan/obgyn-fetomaternal",
  },
  {
    index: "03",
    eyebrow: "Anak & NICU",
    title: "Kesehatan Anak, Tumbuh Kembang & NICU",
    desc: "Kunjungi Poli Anak untuk imunisasi atau pemantauan tumbuh kembang. Kenali juga layanan bayi baru lahir dan NICU.",
    image: "/media/facilities/coe-anak-perinatologi.webp",
    objectPosition: "48% 45%",
    href: "/pusat-unggulan/anak-perinatologi",
  },
  {
    index: "04",
    eyebrow: "Penyakit Dalam & MCU",
    title: "Spesialis Penyakit Dalam & PrimeCare MCU",
    desc: "Konsultasikan kesehatan dewasa atau lihat pemeriksaan dalam paket PrimeCare MCU.",
    image: "/media/facilities/coe-mcu-penyakit-dalam-v2.webp",
    objectPosition: "50% 18%",
    href: "/pusat-unggulan/penyakit-dalam",
  },
  {
    index: "05",
    eyebrow: "Laktasi & Dapur Sehat Jawa",
    title: "Konseling Menyusui & Dapur Sehat Jawa",
    desc: "Tanyakan bantuan untuk posisi menyusui, pelekatan bayi, dan pengelolaan ASI perah.",
    image: "/media/facilities/coe-konseling-laktasi.webp",
    objectPosition: "50% 24%",
    href: "/pusat-unggulan/laktasi-nutrisi",
  },
  {
    index: "06",
    eyebrow: "Anestesi & KIC",
    title: "Anestesi ERACS & Perawatan Intensif",
    desc: "Kenali peran dokter anestesi sebelum operasi, selama tindakan, dan dalam pengendalian nyeri setelah operasi.",
    image: "/media/facilities/coe-anestesi-perawatan.webp",
    objectPosition: "50% 42%",
    href: "/pusat-unggulan/anestesi-perioperatif",
  },
] as const;

const MELINDA_EDITORIAL_STATEMENTS = [
  {
    num: "01",
    title: "Kontrol Kehamilan & Persalinan SC ERACS",
    statement:
      "Mulai dari kontrol di Poli Kandungan dan bicarakan rencana persalinan dengan dokter. Lihat pilihan kamar untuk pemulihan.",
    linkLabel: "Layanan Persalinan & OBGYN",
    href: "/nest",
  },
  {
    num: "02",
    title: "Ruang NICU 24 Jam, Poli Anak & Laktasi",
    statement:
      "Lihat layanan perawatan bayi baru lahir, konsultasi menyusui, imunisasi, dan pemantauan tumbuh kembang anak.",
    linkLabel: "Kesehatan Anak & Laktasi",
    href: "/pusat-unggulan/anak-perinatologi",
  },
  {
    num: "03",
    title: "PrimeCare MCU & Penyakit Dalam",
    statement:
      "Lihat pemeriksaan yang tercakup dalam paket dan persiapan yang bisa dikonfirmasi sebelum berkunjung.",
    linkLabel: "PrimeCare MCU Sp.PD",
    href: "/mcu/paket/mcu-primecare-penyakit-dalam",
  },
  {
    num: "04",
    title: "BPJS Kesehatan & Asuransi",
    statement:
      "Ketahui alur rujukan JKN dan tanyakan manfaat polis asuransi sebelum datang ke rumah sakit.",
    linkLabel: "Lihat Panduan BPJS & Asuransi",
    href: "/bpjs",
  },
] as const;

const ARTICLE_FILTER_PILLS = ["Semua", ...ARTICLE_CATEGORIES];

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
  const router = useRouter();
  const { locale, setLoginOpen, openDoctorBooking } = usePortal();
  const homeRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  useHomeHeroMotion(heroRef);

  const [selectedTab, setSelectedTab] = useState<HeroTab>(initialTab);
  const [searchQuery, setSearchQuery] = useState("");
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [geoEnabled, setGeoEnabled] = useState(false);
  const [smartDropdownOpen, setSmartDropdownOpen] = useState(false);

  const [storyModalOpen, setStoryModalOpen] = useState(false);
  const [calcModalOpen, setCalcModalOpen] = useState(false);

  const { scrollToCoeSlide, stepCoeSlide, animateArticleCards } = useHomepageScrollChoreography({
    scope: homeRef,
    coeCount: COE_SHOWCASE_SLIDES.length,
  });

  // Educational Maternal-Child Calculator State (Non-Diagnostic per R3 boundary)
  const [maternalStage, setMaternalStage] = useState<"Hamil" | "PromilNifas" | "">("");
  const [warningSymptom, setWarningSymptom] = useState<"N" | "Y" | "">("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [gestationWindow, setGestationWindow] = useState("");
  const [systolicBp, setSystolicBp] = useState("");
  const [calcResult, setCalcResult] = useState<{
    badge: "Edukasi Rutin" | "Anjuran Konsultasi Poli" | "Segera Evaluasi Medis / IGD";
    bmi: string;
    milestoneNote: string;
    actionNote: string;
  } | null>(null);

  const [activeArticlePill, setActiveArticlePill] = useState<string>("Semua");

  const handleArticlePillChange = (pill: string) => {
    setActiveArticlePill(pill);
    window.requestAnimationFrame(() => animateArticleCards());
  };

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0;
    const sync = () => {
      window.clearInterval(timer);
      if (!motion.matches) timer = window.setInterval(() => {
        setPlaceholderIdx((prev) => (prev + 1) % SMART_PLACEHOLDERS.length);
      }, 4500);
    };
    sync();
    motion.addEventListener("change", sync);
    return () => {
      window.clearInterval(timer);
      motion.removeEventListener("change", sync);
    };
  }, []);

  const filteredArticles = useMemo(() => {
    if (activeArticlePill === "Semua") return HEALTH_ARTICLES.slice(0, 3);
    return HEALTH_ARTICLES.filter((article) => article.category === activeArticlePill).slice(0, 3);
  }, [activeArticlePill]);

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

  const isCalcFormComplete =
    maternalStage !== "" &&
    warningSymptom !== "" &&
    weight.trim() !== "" &&
    height.trim() !== "" &&
    gestationWindow !== "" &&
    systolicBp !== "";

  const handleCalculateMaternalScreening = () => {
    if (!isCalcFormComplete) return;
    const w = Number(weight) || 60;
    const h = (Number(height) || 160) / 100;
    const bmiVal = w / (h * h);

    const hasHighBp = systolicBp === "140-159" || systolicBp === ">=160";
    const needsUrgentEval = warningSymptom === "Y" || systolicBp === ">=160";

    const milestoneMap: Record<string, string> = {
      promil:
        "Pra-Hamil: Mulai konsumsi asam folat harian, cek kesehatan dasar, dan konsultasi rencana hamil bersama dokter kandungan.",
      t1: "Trimester 1 (1–13 Minggu): Lanjutkan asam folat, USG awal kehamilan, dan opsi tes darah M-NIPT mulai minggu ke-10.",
      t2: "Trimester 2 (14–27 Minggu): Waktu ideal untuk USG 4D, cek kadar Hb, dan pemeriksaan gula darah kehamilan.",
      t3_tdap:
        "Trimester 3 Awal (28–36 Minggu): Waktu yang tepat untuk vaksin Tdap ibu hamil (27–36 minggu) dan memantau gerak bayi setiap hari.",
      t3_term:
        "Trimester 3 Akhir (37–40+ Minggu): Siapkan tas bersalin, Buku KIA, dan diskusikan pilihan persalinan normal atau SC ERACS.",
      nifas:
        "Masa Nifas & Menyusui: Jaga asupan protein untuk pemulihan luka, jadwalkan kontrol nifas, konseling laktasi, dan imunisasi dasar bayi.",
    };

    const badge = needsUrgentEval
      ? "Segera Evaluasi Medis / IGD"
      : hasHighBp || bmiVal >= 30 || bmiVal < 18.5
        ? "Anjuran Konsultasi Poli"
        : "Edukasi Rutin";

    const actionNote = needsUrgentEval
      ? "Ada tanda waspada atau tekanan darah tinggi yang perlu segera diperiksa. Hubungi atau datang langsung ke IGD 24 Jam RSIA Melinda DHAI (0354-691016)."
      : hasHighBp
        ? "Tekanan darah perlu dipantau lebih dekat bersama dokter kandungan atau dokter penyakit dalam pada jadwal kontrol terdekat."
        : "Parameter dasar terlihat baik untuk panduan harian. Tetap lanjutkan kontrol kehamilan rutin minimal 6 kali bersama dokter.";

    setCalcResult({
      badge,
      bmi: bmiVal.toFixed(1),
      milestoneNote: milestoneMap[gestationWindow] ?? milestoneMap.t2,
      actionNote,
    });
    setCalcModalOpen(true);
  };

  return (
    <div ref={homeRef} id="Home">
      {/* =====================================================================
          SECTION 1–2: BELOOUSSOFF OPENING PINNED STAGE (#heroStage)
          Desktop: inpatient room photo + Three.js GLSL shader stay FIXED while
          hero foreground lifts away and #counter-bar rises at 78% -> 100% over it.
          Mobile & reduced-motion: clean normal vertical flow with zero pin.
         ===================================================================== */}
      <div id="heroStage" data-hero-stage className="relative bg-white">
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
              <Link className="patient-hero-link patient-hero-link-accent" href="/cari-dokter">
                <span className="melinda-roll">
                  <span className="melinda-roll-in">
                    <span>Cari dokter</span>
                    <span aria-hidden="true">Cari dokter</span>
                  </span>
                </span>
              </Link>
              <Link className="patient-hero-link" href="/pusat-unggulan">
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
                <span>{locale === "en" ? "Scroll to services" : "Gulir ke layanan"}</span>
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
                  <p className="melinda-caption mt-0.5">Dokter Spesialis Aktif</p>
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
                <span>+159 Asuransi Swasta &amp; Korporasi Lainnya</span>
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
      <section id="siloamCoes" className="overflow-hidden border-b border-[#e2e8f0] bg-white py-10 lg:py-9">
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

      {/* =====================================================================
          SHARED #melindaDarkzone — Zero-Paint GPU Alpha Veil Morph (#f7fafb -> #0f172a)
          Wraps Section 4 (#siloamServices) + Section 5 (#patientStories) with zero seam.
         ===================================================================== */}
      <div id="melindaDarkzone" data-darkzone className="relative bg-[#f7fafb]">
        <div
          data-darkzone-veil
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[#0f172a] opacity-0 will-change-[opacity]"
        />
      {/* =====================================================================
          SECTION 4: EDITORIAL 4 STATEMENTS (#siloamServices)
         ===================================================================== */}
      <section id="siloamServices" className="relative z-10 bg-transparent py-16 sm:py-20">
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
        className="relative z-10 flex min-h-[540px] w-full items-center overflow-hidden bg-transparent lg:min-h-[min(740px,calc(100svh-var(--site-header-height,104px)))]"
      >
        <DirectorAmbientCanvas />
        <img
          data-director-photo
          src={HOSPITAL_INFO.director.deskPhoto}
          alt={`Aktivitas Pelayanan ${HOSPITAL_INFO.director.name} di RSIA Melinda DHAI Kediri`}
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
      <section id="makeAppointment" className="bg-white py-16">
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
        aria-labelledby="accreditation-network-title"
        className="border-t border-[var(--swiss-line)] bg-white py-8 sm:py-10"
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
      <section
        id="healthCalculator"
        className="bg-gradient-to-br from-[#d74e15] via-[#f97316] to-[#f47840] py-16 text-[#fdf8f0]"
      >
        <div className="siloam-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div
            data-calc-card
            className="order-2 overflow-hidden rounded-xl bg-white text-[#525c73] shadow-[0_22px_50px_-14px_rgba(92,26,3,0.3)] lg:order-1 lg:col-span-7"
          >
            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#edf4f5] pb-4">
                <div>
                  <h3 className="melinda-h3">Cek Panduan Trimester &amp; Gizi Ibu</h3>
                  <p className="melinda-caption mt-0.5">
                    Isi data singkat di bawah untuk melihat ringkasan panduan harian.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMaternalStage("Hamil");
                      setWarningSymptom("N");
                      setGestationWindow("t2");
                      setWeight("58");
                      setHeight("160");
                      setSystolicBp("<120");
                    }}
                    className="rounded-full border border-[#e2e8f0] bg-[#f8fcfc] px-2.5 py-1 text-[10.5px] font-[520] text-[#067577] transition hover:border-[#078d8f] hover:bg-[#eef7f7]"
                  >
                    Isi Contoh
                  </button>
                  <span className="rounded-full bg-[#fff7ed] px-2.5 py-1 text-[10.5px] font-[520] text-[var(--text-accent)]">
                    Edukatif · Non-Diagnostik
                  </span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p id="calc-maternal-stage-label" className="text-[12px] font-[500] text-[#0f172a]">
                    Fase Ibu Saat Ini
                  </p>
                  <fieldset
                    aria-labelledby="calc-maternal-stage-label"
                    className="m-0 mt-1.5 grid grid-cols-2 gap-1.5 rounded-lg border-0 bg-[#f3f8f8] p-1 ring-1 ring-[#e5eff0]"
                  >
                    {(
                      [
                        { v: "Hamil" as const, label: "Sedang Hamil" },
                        { v: "PromilNifas" as const, label: "Promil / Nifas" },
                      ]
                    ).map((g) => {
                      const active = maternalStage === g.v;
                      return (
                        <button
                          key={g.v}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setMaternalStage(g.v)}
                          className={`h-8.5 rounded-md text-xs font-[520] transition ${
                            active
                              ? "bg-[#067577] text-white"
                              : "text-[#525c73] hover:text-[#067577]"
                          }`}
                        >
                          {g.label}
                        </button>
                      );
                    })}
                  </fieldset>
                </div>

                <div>
                  <p id="calc-warning-label" className="text-[12px] font-[500] text-[#0f172a]">
                    Tanda Waspada (Flek / Pusing Berat)?
                  </p>
                  <fieldset
                    aria-labelledby="calc-warning-label"
                    className="m-0 mt-1.5 grid grid-cols-2 gap-1.5 rounded-lg border-0 bg-[#f3f8f8] p-1 ring-1 ring-[#e5eff0]"
                  >
                    {(
                      [
                        { v: "N" as const, label: "Tidak Ada" },
                        { v: "Y" as const, label: "Ada Keluhan" },
                      ]
                    ).map((s) => {
                      const active = warningSymptom === s.v;
                      return (
                        <button
                          key={s.v}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setWarningSymptom(s.v)}
                          className={`h-8.5 rounded-md text-xs font-[520] transition ${
                            active
                              ? s.v === "Y"
                                ? "bg-[var(--text-accent)] text-white"
                                : "bg-[#067577] text-white"
                              : "text-[#525c73] hover:text-[#067577]"
                          }`}
                        >
                          {s.label}
                        </button>
                      );
                    })}
                  </fieldset>
                </div>
              </div>

              <div className="mt-4">
                <p id="calc-gestation-label" className="text-[12px] font-[500] text-[#0f172a]">
                  Usia Kehamilan / Tahap Saat Ini
                </p>
                <fieldset
                  aria-labelledby="calc-gestation-label"
                  className="m-0 mt-1.5 grid grid-cols-2 gap-2 border-0 p-0 sm:grid-cols-3"
                >
                  {(
                    [
                      { v: "promil", label: "Pra-Hamil", sub: "Program Hamil" },
                      { v: "t1", label: "Trimester 1", sub: "1 – 13 Minggu" },
                      { v: "t2", label: "Trimester 2", sub: "14 – 27 Minggu" },
                      { v: "t3_tdap", label: "Trimester 3 Awal", sub: "28 – 36 Minggu" },
                      { v: "t3_term", label: "Trimester 3 Akhir", sub: "37 – 40+ Minggu" },
                      { v: "nifas", label: "Masa Nifas", sub: "Menyusui & ASI" },
                    ] as const
                  ).map((stage) => {
                    const active = gestationWindow === stage.v;
                    return (
                      <button
                        key={stage.v}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setGestationWindow(stage.v)}
                        className={`flex flex-col items-start rounded-lg px-3 py-2 text-left transition ${
                          active
                            ? "bg-[#eef8f8] ring-1.5 ring-[#078d8f]"
                            : "bg-[#f7fafb] ring-1 ring-[#e2e8f0] hover:bg-[#f0f6f8]"
                        }`}
                      >
                        <span
                          className={`text-xs font-[520] ${
                            active ? "text-[#067577]" : "text-[#0f172a]"
                          }`}
                        >
                          {stage.label}
                        </span>
                        <span className="text-[10.5px] text-[#64748b]">{stage.sub}</span>
                      </button>
                    );
                  })}
                </fieldset>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                <div>
                  <label htmlFor="calc-weight" className="block text-[12px] font-[500] text-[#0f172a]">
                    Berat Badan Ibu
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="calc-weight"
                      type="number"
                      min="30"
                      max="200"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      placeholder="58"
                      className="h-10 w-full rounded-lg border border-[#dce9ea] bg-[#f9fcfc] px-3 pr-9 text-base font-[460] text-[#0f172a] placeholder:text-[var(--text-muted)] focus:border-[#078d8f] focus:bg-white focus:outline-none sm:text-xs"
                    />
                    <span className="absolute top-1/2 right-3 -translate-y-1/2 text-[11px] text-[#64748b]">
                      kg
                    </span>
                  </div>
                </div>

                <div>
                  <label htmlFor="calc-height" className="block text-[12px] font-[500] text-[#0f172a]">
                    Tinggi Badan Ibu
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="calc-height"
                      type="number"
                      min="120"
                      max="210"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      placeholder="160"
                      className="h-10 w-full rounded-lg border border-[#dce9ea] bg-[#f9fcfc] px-3 pr-9 text-base font-[460] text-[#0f172a] placeholder:text-[var(--text-muted)] focus:border-[#078d8f] focus:bg-white focus:outline-none sm:text-xs"
                    />
                    <span className="absolute top-1/2 right-3 -translate-y-1/2 text-[11px] text-[#64748b]">
                      cm
                    </span>
                  </div>
                </div>

                <div>
                  <label htmlFor="calc-bp" className="block text-[12px] font-[500] text-[#0f172a]">
                    Tekanan Darah Sistolik
                  </label>
                  <select
                    id="calc-bp"
                    value={systolicBp}
                    onChange={(e) => setSystolicBp(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#dce9ea] bg-[#f9fcfc] px-3 text-base font-[460] text-[#0f172a] focus:border-[#078d8f] focus:bg-white focus:outline-none sm:text-xs"
                  >
                    <option value="">Pilih Rentang</option>
                    <option value="<120">&lt; 120 mmHg (Normal)</option>
                    <option value="120-139">120 – 139 mmHg (Pantau)</option>
                    <option value="140-159">140 – 159 mmHg (Evaluasi)</option>
                    <option value=">=160">≥ 160 mmHg (Segera IGD)</option>
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <MagneticButton
                  disabled={!isCalcFormComplete}
                  onClick={handleCalculateMaternalScreening}
                  className={`flex h-11 w-full items-center justify-center gap-2 rounded-lg px-5 text-[13px] font-[520] transition ${
                    isCalcFormComplete
                      ? "bg-[#067577] text-white hover:bg-[#055f61]"
                      : "cursor-not-allowed bg-[#edf3f4] text-[#8b98a9]"
                  }`}
                >
                  <span>Lihat Ringkasan Panduan Kehamilan</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e7f1f2] bg-[#f4fafa] px-6 py-3.5 text-[12.5px] sm:px-7">
              <span className="text-[#525c73]">
                Ingin cek <strong className="font-[540] text-[#067577]">USG 4D</strong> atau{" "}
                <strong className="font-[540] text-[#067577]">M-NIPT</strong> bersama dokter?
              </span>
              <Link
                href="/mcu/paket/skrining-genetik-m-nipt-hpv"
                className="inline-flex items-center gap-1.5 font-[520] text-[var(--text-accent)] transition hover:text-[#c94a14]"
              >
                <span>Layanan Skrining Kehamilan</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <p className="melinda-eyebrow text-[#fdf8f0]/90">Kalkulator Ibu &amp; Anak</p>
            <h2 className="melinda-h2 mt-2 text-[#fdf8f0]">
              <span className="melinda-mask">
                <span>Panduan Edukasi Kehamilan</span>
              </span>
            </h2>
            <p className="melinda-body mt-2.5 text-[#fdf8f0]/90">
              Gunakan ringkasan trimester untuk menyiapkan pertanyaan saat kontrol, termasuk waktu pemeriksaan dan persiapan persalinan.
            </p>

            <div className="mt-6 divide-y divide-white/20 border-y border-white/20">
              {(
                [
                  {
                    step: "01",
                    window: "Trimester 1 · Minggu 1–13",
                    detail: "Diskusikan pemeriksaan awal kehamilan dan pilihan skrining dengan dokter.",
                  },
                  {
                    step: "02",
                    window: "Trimester 2 · Minggu 14–27",
                    detail: "Tanyakan pemantauan pertumbuhan janin dan pemeriksaan yang sesuai saat kunjungan.",
                  },
                  {
                    step: "03",
                    window: "Trimester 3 · Minggu 28–40+",
                    detail: "Bicarakan rencana persalinan, persiapan menyusui, dan pemeriksaan menjelang kelahiran.",
                  },
                ] as const
              ).map((m) => (
                <div key={m.step} data-calc-step className="flex items-start gap-3.5 py-3.5">
                  <span className="mt-0.5 text-[11px] font-[540] tabular-nums tracking-[0.1em] text-[#fdf8f0]/90">
                    {m.step}
                  </span>
                  <div>
                    <p className="text-[12.5px] font-[540] text-[#fdf8f0]">{m.window}</p>
                    <p className="mt-0.5 text-[12.5px] leading-[1.58] text-[#fdf8f0]/85">{m.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div
              data-calc-step
              className="mt-5 border-l-2 border-white/60 bg-white/12 p-3.5 text-[12px] leading-[1.58] text-[#fdf8f0]/90"
            >
              <strong className="font-[560] text-[#fdf8f0]">Catatan Non-Diagnostik:</strong>{" "}
              Alat ini untuk edukasi umum dan bukan pengganti pemeriksaan dokter. Bila muncul tanda bahaya kehamilan, segera ke{" "}
              <a
                href={HOSPITAL_INFO.admissionTelHref}
                className="font-[540] text-[#fdf8f0] underline underline-offset-2"
              >
                IGD 24 Jam ({HOSPITAL_INFO.admissionPhone})
              </a>
              .
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: BLOG EDUKASI (#articleHomepage + EasyUI AnimatedTabs & SpotlightCard)
         ===================================================================== */}
      <section id="articleHomepage" className="border-b border-[#e7eff0] bg-white py-16">
        <div className="siloam-container grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div data-article-sidebar className="lg:col-span-4">
            <p className="melinda-eyebrow text-[var(--text-accent)]">Blog · Edukasi Medis</p>
            <h2 className="melinda-h2 mt-2">
              <span className="melinda-mask">
                <span>Jurnal Kesehatan</span>
              </span>
            </h2>
            <p className="melinda-body mt-2.5">
              Pilih topik kehamilan, persalinan, kesehatan anak, atau pemeriksaan kesehatan keluarga yang telah melalui tinjauan medis tim dokter RSIA Melinda.
            </p>
            <Link
              href="/berita?rubrik=jurnal#jurnal-kesehatan"
              className="mt-4 inline-flex items-center gap-2 text-[12.5px] font-[520] text-[#067577] transition hover:text-[var(--text-accent)]"
            >
              <span>Lihat Semua Artikel</span>
              <ArrowRight className="h-4 w-4 text-[var(--text-accent)]" />
            </Link>

            <div className="my-6 h-px w-16 bg-[#e2e8f0]" />

            <p className="melinda-meta">Topik Populer</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {ARTICLE_CATEGORIES.map((topic) => (
                <Link
                  key={topic}
                  href={`/berita?rubrik=jurnal&topik=${encodeURIComponent(topic)}#jurnal-kesehatan`}
                  className="rounded-full border border-[#e2e8f0] bg-[#f7fbfb] px-3 py-1 text-[12px] font-[440] text-[#0f172a] transition hover:border-[#078d8f] hover:bg-[#eef7f7] hover:text-[#067577]"
                >
                  {topic}
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <AnimatedTabs
              variant="underline"
              renderContent={false}
              ariaLabel="Kategori artikel edukasi"
              activeTab={activeArticlePill}
              onChange={handleArticlePillChange}
              tabs={ARTICLE_FILTER_PILLS.map((pill) => ({ id: pill, label: pill }))}
            />

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {filteredArticles.map((art) => (
                <div key={art.slug} data-article-card className="h-full">
                  <SpotlightCard className="h-full rounded-xl border border-[#e5f1f2] bg-white transition hover:border-[#b9dfe2]">
                    <Link
                      href={`/jurnal-kesehatan/${art.slug}`}
                      className="group flex h-full flex-col justify-between"
                    >
                      <div>
                        <BlogBanner image={art.heroImage} loading="lazy" />
                        <div className="p-4">
                          <span className="melinda-eyebrow">
                            {art.category}
                          </span>
                          <h3 className="melinda-h3 mt-1 line-clamp-2 group-hover:text-[#067577]">
                            {art.title}
                          </h3>
                          <p className="melinda-meta mt-2">Oleh {art.author}</p>
                        </div>
                      </div>
                      <div className="px-4 pb-4">
                        <span className="inline-flex items-center gap-1.5 text-[12px] font-[520] text-[#067577] group-hover:text-[var(--text-accent)]">
                          <span>Selengkapnya</span>
                          <ArrowRight className="h-3.5 w-3.5 text-[var(--text-accent)]" />
                        </span>
                      </div>
                    </Link>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MODAL: DIRECTOR MESSAGE (VERBATIM) */}
      <PortalDialog open={storyModalOpen} titleId="patient-story-title" onClose={() => setStoryModalOpen(false)} wide>
        <div className="max-h-[90vh] max-w-xl overflow-y-auto rounded-xl bg-white p-6 shadow-2xl sm:p-8">
          <div className="flex items-start justify-between border-b border-[#e5f1f2] pb-4">
            <div>
              <p className="melinda-eyebrow">Sambutan Direktur Utama</p>
              <h3 id="patient-story-title" className="melinda-h3 mt-1">{HOSPITAL_INFO.director.name}</h3>
            </div>
            <button
              type="button"
              aria-label="Tutup"
              onClick={() => setStoryModalOpen(false)}
              className="rounded-lg p-1.5 text-[#64748b] hover:bg-[#eef7f7]"
            >
              <MorphingIcon active={true} from="menu" to="close" className="h-4 w-4" />
            </button>
          </div>
          <div className="melinda-body mt-4 space-y-3">
            {HOSPITAL_INFO.director.welcomeParagraphs.map((paragraph, idx) => (
              <p key={paragraph} className={idx === 0 ? "font-[520] text-[#067577]" : undefined}>
                {paragraph}
              </p>
            ))}
            <p className="font-[520] text-[#0f172a]">{HOSPITAL_INFO.director.welcomeClosing}</p>
          </div>
          <div className="mt-5 flex items-end justify-between gap-4 border-t border-[#e5f1f2] pt-4">
            <div>
              <p className="melinda-body font-[500]">{HOSPITAL_INFO.director.welcomeSignoff}</p>
              <img
                src={HOSPITAL_INFO.director.signature}
                alt={`Tanda tangan ${HOSPITAL_INFO.director.name}`}
                loading="lazy"
                decoding="async"
                className="mt-1.5 h-10 object-contain opacity-85"
              />
              <p className="mt-1 text-[12.5px] font-[520] text-[#067577]">
                {HOSPITAL_INFO.director.name}
              </p>
              <p className="melinda-meta">{HOSPITAL_INFO.director.welcomeSignatureTitle}</p>
            </div>
            <Link
              href="/tentang-kami#sambutan"
              onClick={() => setStoryModalOpen(false)}
              className="siloam-btn-primary shrink-0 px-4 py-2 text-[12.5px]"
            >
              Profil &amp; Manajemen
            </Link>
          </div>
        </div>
      </PortalDialog>

      {/* MODAL: EDUCATIONAL MATERNAL CALCULATOR RESULT (NON-DIAGNOSTIC) */}
      {calcResult ? (
        <PortalDialog open={calcModalOpen} titleId="calculator-result-title" onClose={() => setCalcModalOpen(false)}>
          <div className="max-w-md rounded-xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#e5f1f2] pb-3">
              <h3 id="calculator-result-title" className="melinda-h3">Ringkasan Panduan Kehamilan</h3>
              <button
                type="button"
                aria-label="Tutup"
                onClick={() => setCalcModalOpen(false)}
                className="rounded-lg p-1.5 text-[#64748b] hover:bg-[#eef7f7]"
              >
                <MorphingIcon active={true} from="menu" to="close" className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 rounded-lg bg-[#f7fafb] p-4 text-center">
              <p className="melinda-meta">Status Panduan Edukatif</p>
              <p
                className={`mt-1 text-lg font-[540] ${
                  calcResult.badge === "Segera Evaluasi Medis / IGD"
                    ? "text-[#e30000]"
                    : calcResult.badge === "Anjuran Konsultasi Poli"
                      ? "text-[#b86e00]"
                      : "text-[#4bb43a]"
                }`}
              >
                {calcResult.badge}
              </p>
              <p className="melinda-caption mt-1">
                Indeks Massa Tubuh (IMT): {calcResult.bmi} kg/m²
              </p>
            </div>
            <p className="melinda-caption mt-4 font-[500] text-[#067577]">
              {calcResult.milestoneNote}
            </p>
            <p className="melinda-caption mt-2 text-[#525c73]">{calcResult.actionNote}</p>
            <p className="melinda-meta mt-3 rounded-lg bg-[#f6fbfb] p-2.5">
              Catatan Non-Diagnostik: Hasil ini bersifat edukasi umum dan tidak menggantikan pemeriksaan dokter.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setCalcModalOpen(false);
                  setLoginOpen(false);
                }}
                className="rounded-lg border border-[#e2e8f0] py-2.5 text-[12.5px] font-[500] text-[#525c73]"
              >
                Hitung Ulang
              </button>
              <Link
                href="/cari-dokter"
                onClick={() => setCalcModalOpen(false)}
                className="siloam-btn-gold flex items-center justify-center py-2.5 text-[12.5px]"
              >
                Jadwal Dokter
              </Link>
            </div>
          </div>
        </PortalDialog>
      ) : null}
    </div>
  );
}
