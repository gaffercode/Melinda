"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Minus, Plus, RotateCcw, Star } from "lucide-react";
import { AnimatedNumber, MorphingIcon } from "@/components/easyui";
import { HOSPITAL_INFO } from "@/data/hospitals";
import { FALLBACK_GOOGLE_REVIEWS, type PublicGoogleReview } from "@/data/reviews";
import { KediriGreyMapCanvas } from "./KediriGreyMapCanvas";

const RATING_BREAKDOWN = [
  { stars: 5, pct: 92 },
  { stars: 4, pct: 7 },
  { stars: 3, pct: 1 },
] as const;

function GoogleLogoG({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.13-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96Z"
      />
    </svg>
  );
}

function FiveStars({ sizeClass = "h-3.5 w-3.5" }: { sizeClass?: string }) {
  return (
    <div
      role="img"
      aria-label="5 dari 5 bintang"
      className="inline-flex items-center gap-0.5 text-[#fbbc04]"
    >
      {[0, 1, 2, 3, 4].map((idx) => (
        <Star key={idx} className={`${sizeClass} fill-current`} />
      ))}
    </div>
  );
}

function FractionalRatingStars({ rating = 4.9 }: { rating?: number }) {
  return (
    <div
      role="img"
      aria-label={`Rating ${rating.toFixed(1)} dari 5 bintang`}
      className="inline-flex items-center gap-1"
    >
      {[0, 1, 2, 3].map((idx) => (
        <Star key={idx} className="h-5 w-5 fill-[#fbbc04] text-[#fbbc04]" />
      ))}
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <defs>
          <linearGradient id="melindaStar49" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="88%" stopColor="#fbbc04" />
            <stop offset="88%" stopColor="#e2e8f0" />
          </linearGradient>
        </defs>
        <path
          fill="url(#melindaStar49)"
          stroke="#fbbc04"
          strokeWidth="1.2"
          strokeLinejoin="round"
          d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
        />
      </svg>
    </div>
  );
}

export function MelindaLocationAndReviews() {
  const [reviews, setReviews] = useState<readonly PublicGoogleReview[]>(FALLBACK_GOOGLE_REVIEWS);
  const [ratingScore, setRatingScore] = useState<number>(4.9);
  const [isLivePlacesApi, setIsLivePlacesApi] = useState<boolean>(false);
  const [pageIdx, setPageIdx] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [mapZoom, setMapZoom] = useState<number>(1);

  const totalPages = Math.max(1, Math.ceil(reviews.length / 2));

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pauseIfReduced = () => {
      if (preference.matches) setIsAutoPlaying(false);
    };
    pauseIfReduced();
    preference.addEventListener("change", pauseIfReduced);
    return () => preference.removeEventListener("change", pauseIfReduced);
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/google-reviews")
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active || !payload) return;
        if (Array.isArray(payload.reviews) && payload.reviews.length >= 2) {
          setReviews(payload.reviews);
        }
        if (typeof payload.rating === "number") {
          setRatingScore(payload.rating);
        }
        if (payload.mode === "google-places-live") {
          setIsLivePlacesApi(true);
        }
      })
      .catch(() => {
        // Keep curated fallback seamlessly
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!isAutoPlaying || isHovered || totalPages <= 1) return;
    const timer = window.setInterval(() => {
      setPageIdx((prev) => (prev + 1) % totalPages);
    }, 4600);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered, totalPages]);

  const safePage = pageIdx % totalPages;
  const visibleReviews = reviews.slice(safePage * 2, safePage * 2 + 2);

  return (
    <section id="melindaLocationReviews" className="border-t border-[#e7eff0] bg-white py-16">
      <div className="siloam-container">
        <div className="max-w-2xl">
          <p className="melinda-eyebrow text-[var(--text-accent)]">Lokasi &amp; Ulasan Pasien</p>
          <h2 className="melinda-h2 mt-1.5">
            <span className="melinda-mask">
              <span>Alamat, Rute &amp; Ulasan Google RSIA Melinda</span>
            </span>
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* LEFT COLUMN (6/12): BORDERLESS SEAMLESS GREY MAP */}
          <div
            data-location-map
            className="relative flex min-h-[455px] flex-col justify-between overflow-hidden rounded-2xl bg-white lg:col-span-6"
          >
            <KediriGreyMapCanvas zoom={mapZoom} />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_68%_64%_at_50%_45%,transparent_35%,rgba(255,255,255,0.78)_78%,#ffffff_100%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-white via-white/70 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/80 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-white via-white/65 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-white via-white/65 to-transparent"
            />

            <div className="relative z-10 flex items-start justify-between gap-3 p-3 sm:p-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-[11px] font-[500] text-[#0f172a] shadow-[0_2px_10px_rgba(15,23,42,0.05)] backdrop-blur-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f97316]" />
                <span>Pusat Kota Kediri · Buka 24 Jam</span>
              </span>

              <div className="flex flex-col overflow-hidden rounded-lg bg-white/90 shadow-[0_2px_10px_rgba(15,23,42,0.06)] backdrop-blur-xs">
                <button
                  type="button"
                  aria-label="Perbesar peta"
                  onClick={() => setMapZoom((z) => Math.min(1.85, Number((z + 0.35).toFixed(2))))}
                  className="flex h-8 w-8 items-center justify-center text-[#525c73] transition hover:bg-[#f8fafc] hover:text-[#067577]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Perkecil peta"
                  onClick={() => setMapZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))))}
                  className="flex h-8 w-8 items-center justify-center border-t border-slate-100 text-[#525c73] transition hover:bg-[#f8fafc] hover:text-[#067577]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                {mapZoom > 1 && (
                  <button
                    type="button"
                    aria-label="Reset zoom peta"
                    onClick={() => setMapZoom(1)}
                    className="flex h-8 w-8 items-center justify-center border-t border-slate-100 text-[#067577] transition hover:bg-[#f8fafc]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="relative z-10 m-3 mt-auto space-y-1.5 sm:m-4">
              <div className="flex justify-end pr-1">
                <span className="rounded bg-white/75 px-1.5 py-0.5 text-[9.5px] font-[450] text-[var(--text-muted)]">
                  Peta Vektor © OpenStreetMap
                </span>
              </div>

              <div className="rounded-xl bg-white/95 p-4 shadow-[0_6px_22px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/[0.04] backdrop-blur-xs sm:p-5">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-[14px] font-[520] text-[#067577]">
                      {HOSPITAL_INFO.brandName}
                    </p>
                    <p className="melinda-caption mt-0.5">{HOSPITAL_INFO.address}</p>
                    <p className="melinda-meta mt-2">
                      IGD &amp; Kamar Bersalin 24 Jam · Telp {HOSPITAL_INFO.admissionPhone}
                    </p>
                  </div>

                  <a
                    href={HOSPITAL_INFO.mapsQueryUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[var(--text-accent)] px-4 text-[12.5px] font-[540] text-white shadow-[0_2px_10px_rgba(206,62,11,0.24)] transition hover:bg-[var(--accent-hover)]"
                  >
                    <span>Petunjuk Arah</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-white" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (6/12): LIVE GOOGLE REVIEWS WITH EASYUI ANIMATED NUMBER & MORPHING ICON */}
          <div
            data-reviews-panel
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="flex flex-col justify-between rounded-2xl border border-[#ebf2f3] bg-[#fafdfd] p-5 sm:p-6 lg:col-span-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white shadow-[0_2px_8px_rgba(15,23,42,0.05)] ring-1 ring-slate-900/[0.04]">
                    <GoogleLogoG className="h-5 w-5" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-[520] text-[#0f172a]">Google Reviews</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-[520] text-emerald-700 ring-1 ring-emerald-500/20">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      <span>{isLivePlacesApi ? "Google Live API" : "Live Review Stream"}</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={isAutoPlaying ? "Jeda putar otomatis ulasan" : "Putar otomatis ulasan"}
                    onClick={() => setIsAutoPlaying((v) => !v)}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[var(--text-muted)] ring-1 ring-[#dceaeb] transition hover:text-[#067577]"
                  >
                    <MorphingIcon active={isAutoPlaying} from="play" to="pause" className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Ulasan sebelumnya"
                    onClick={() => setPageIdx((p) => (p - 1 + totalPages) % totalPages)}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#067577] ring-1 ring-[#dceaeb] transition hover:bg-[#eef7f7]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Ulasan berikutnya"
                    onClick={() => setPageIdx((p) => (p + 1) % totalPages)}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#067577] ring-1 ring-[#dceaeb] transition hover:bg-[#eef7f7]"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-col justify-between gap-4 rounded-xl bg-white p-4 shadow-[0_4px_18px_rgba(15,23,42,0.04)] ring-1 ring-[#e6f0f1] sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <div className="flex shrink-0 items-baseline gap-1">
                    <AnimatedNumber
                      value={ratingScore}
                      decimals={1}
                      className="text-[40px] font-[520] tabular-nums leading-none tracking-tight text-[#0f172a] sm:text-[44px]"
                    />
                    <span className="whitespace-nowrap text-xs font-[500] text-[var(--text-muted)]">
                      / 5.0
                    </span>
                  </div>

                  <div className="border-l border-[#e8f0f1] pl-4">
                    <FractionalRatingStars rating={ratingScore} />
                    <p className="melinda-meta mt-1">
                      <span className="font-[540] text-[#067577]">Sangat Memuaskan</span> · Keluarga Pasien Kediri
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-1 sm:min-w-[148px]">
                  {RATING_BREAKDOWN.map((row) => (
                    <div key={row.stars} className="flex items-center gap-2 text-[10.5px]">
                      <span className="w-5 font-[520] tabular-nums text-[#64748b]">{row.stars}★</span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#eef2f6]">
                        <div
                          data-rating-bar
                          style={{ width: `${row.pct}%` }}
                          className="h-full origin-left rounded-full bg-[#fbbc04] will-change-transform"
                        />
                      </div>
                      <span className="w-7 text-right font-[450] tabular-nums text-[var(--text-muted)]">
                        {row.pct}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {visibleReviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="motion-item-enter rounded-xl bg-white p-4 shadow-[0_2px_12px_rgba(15,23,42,0.03)] ring-1 ring-[#e8f1f2] transition hover:ring-[#cde4e6]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          style={{
                            backgroundColor: ["#f97316", "#ea580c"].includes(rev.avatarBg)
                              ? "var(--text-accent)"
                              : rev.avatarBg,
                          }}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-[520] text-white"
                        >
                          {rev.authorInitials}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <p className="text-[12.5px] font-[520] text-[#0f172a]">
                              {rev.authorLabel}
                            </p>
                            <span className="text-[10.5px] text-[var(--text-muted)]">
                              · {rev.badgeLabel}
                            </span>
                          </div>
                          <div className="mt-0.5 flex flex-wrap items-center gap-2">
                            <FiveStars sizeClass="h-3 w-3" />
                            <span className="text-[10.5px] font-[500] text-[#067577]">
                              {rev.serviceTag}
                            </span>
                            <span className="text-[10.5px] text-[var(--text-muted)]">
                              · {rev.relativeTime}
                            </span>
                          </div>
                        </div>
                      </div>

                      <GoogleLogoG className="h-4 w-4 shrink-0 opacity-85" />
                    </div>

                    <p className="melinda-caption mt-2.5 text-[#525c73]">
                      &ldquo;{rev.comment}&rdquo;
                    </p>

                    {rev.ownerReplied && (
                      <p className="mt-2 text-[11px] font-[480] text-[#067577]">
                        Direspons oleh Manajemen RSIA Melinda DHAI
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#e8f0f1] pt-3.5">
              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages }, (_, idx) => idx).map((pageNum) => (
                  <button
                    key={`page-${pageNum}`}
                    type="button"
                    aria-label={`Halaman ulasan ${pageNum + 1}`}
                    aria-current={safePage === pageNum ? "true" : undefined}
                    onClick={() => setPageIdx(pageNum)}
                    className="grid size-8 place-items-center rounded-full"
                  >
                    <span aria-hidden="true" className={`h-1.5 w-5 rounded-full transition-[transform,background-color] duration-(--motion-fast) ${
                      safePage === pageNum ? "bg-[var(--text-accent)]" : "scale-x-40 bg-[#64748b]"
                    }`} />
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={HOSPITAL_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-8.5 items-center gap-1.5 rounded-lg bg-white px-3 text-xs font-[520] text-[#067577] ring-1 ring-[#e2e8f0] transition hover:bg-[#eef7f7]"
                >
                  <span>Lihat di Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#067577]" />
                </a>

                <a
                  href={HOSPITAL_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-8.5 items-center gap-1.5 rounded-lg bg-[var(--text-accent)] px-3 text-xs font-[520] text-white transition hover:bg-[var(--accent-hover)]"
                >
                  <span>Tulis Ulasan</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
