"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

gsap.registerPlugin(useGSAP);

interface CoeClinicalMotionArtProps {
  slug: string;
  active: boolean;
}

const STAGE_LABELS: Record<string, { code: string; caption: string }> = {
  "ibu-dan-anak": { code: "24H · ERACS", caption: "Pemulihan Cepat & Rawat Gabung" },
  "obgyn-fetomaternal": { code: "2D · 3D · 4D", caption: "Sapuan Akustik USG Janin" },
  "anak-perinatologi": { code: "NICU · IDAI", caption: "Fototerapi & Kurva Tumbuh Kembang" },
  "penyakit-dalam": { code: "PRIMECARE MCU", caption: "Kalibrasi Metabolik & Vaskular" },
  "laktasi-nutrisi": { code: "ASI · GIZI JAWA", caption: "Pelekatan Tenang & Sajian Hangat" },
  "anestesi-perioperatif": { code: "Sp.An-KIC", caption: "Titrasi Dosis & Kendali Nyeri" },
  "diagnostik-nipt": { code: "M-NIPT · FARMASI", caption: "Skrining DNA & Antar Obat" },
  "gawat-darurat-igd": { code: "IGD 24 JAM", caption: "Radar Siaga & Rute Ambulance" },
};

/**
 * Bespoke Swiss-architectural clinical motion artboard matched 1:1 to each of the 8
 * Pusat Layanan Unggulan descriptions. Runs on GPU transforms/opacity/SVG dash-offset
 * (`autoRound: false`), pauses off-screen via `IntersectionObserver`, speeds subtly on
 * card hover/focus, and stays calm & static under `prefers-reduced-motion: reduce`.
 */
export function CoeClinicalMotionArt({ slug, active }: CoeClinicalMotionArtProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const inViewRef = useRef(false);

  useGSAP(
    () => {
      const root = wrapRef.current;
      if (!root) return;

      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ repeat: -1, paused: true, defaults: { ease: "sine.inOut" } });

        switch (slug) {
          case "ibu-dan-anak": {
            // Concentric mother–newborn breathing embrace + 24H ERACS recovery arc
            tl.to(
              "[data-m='cradle-outer']",
              { scale: 1.07, opacity: 0.75, transformOrigin: "50% 50%", duration: 2.2, yoyo: true, repeat: 1 },
              0,
            )
              .to(
                "[data-m='cradle-inner']",
                { scale: 1.12, transformOrigin: "50% 50%", duration: 2.2, yoyo: true, repeat: 1 },
                0.2,
              )
              .to(
                "[data-m='orbit-ring']",
                { rotation: 360, transformOrigin: "50% 50%", duration: 4.4, ease: "none" },
                0,
              )
              .fromTo(
                "[data-m='eracs-curve']",
                { strokeDashoffset: 1 },
                { strokeDashoffset: 0, duration: 2.6, ease: "power2.inOut", autoRound: false },
                0,
              )
              .to(
                "[data-m='eracs-curve']",
                { opacity: 0.35, duration: 0.9, yoyo: true, repeat: 1 },
                2.6,
              );
            break;
          }

          case "obgyn-fetomaternal": {
            // Sweeping 4D acoustic ultrasound fan + echo ring highlights
            tl.fromTo(
              "[data-m='usg-beam']",
              { rotation: -26, transformOrigin: "100px 18px" },
              { rotation: 26, duration: 2.4, yoyo: true, repeat: 1, ease: "sine.inOut" },
              0,
            )
              .fromTo(
                "[data-m='usg-ring']",
                { opacity: 0.25, scale: 0.96, transformOrigin: "100px 18px" },
                { opacity: 0.85, scale: 1.03, duration: 1.6, stagger: 0.25, yoyo: true, repeat: 1 },
                0.2,
              )
              .to(
                "[data-m='usg-echo']",
                { scale: 1.35, opacity: 1, transformOrigin: "50% 50%", duration: 1.2, stagger: 0.35, yoyo: true, repeat: 1 },
                0.3,
              );
            break;
          }

          case "anak-perinatologi": {
            // NICU phototherapy light rays + ascending IDAI child growth curve
            tl.to(
              "[data-m='photo-ray']",
              { opacity: 0.72, y: 3, duration: 1.8, stagger: 0.2, yoyo: true, repeat: 1 },
              0,
            )
              .to(
                "[data-m='dome-glow']",
                { opacity: 0.55, scale: 1.04, transformOrigin: "50% 80%", duration: 2.0, yoyo: true, repeat: 1 },
                0,
              )
              .fromTo(
                "[data-m='growth-line']",
                { strokeDashoffset: 1 },
                { strokeDashoffset: 0, duration: 2.4, ease: "power2.out", autoRound: false },
                0.2,
              )
              .fromTo(
                "[data-m='growth-dot']",
                { scale: 0.75, opacity: 0.45, transformOrigin: "50% 50%" },
                { scale: 1.2, opacity: 1, duration: 0.8, stagger: 0.45, yoyo: true, repeat: 1 },
                0.6,
              );
            break;
          }

          case "penyakit-dalam": {
            // PrimeCare MCU: 3 calibrated metabolic/vascular/organ dial gauges aligning cleanly
            tl.to(
              "[data-m='dial-1']",
              { rotation: 110, transformOrigin: "50% 50%", duration: 2.2, yoyo: true, repeat: 1, ease: "power2.inOut" },
              0,
            )
              .to(
                "[data-m='dial-2']",
                { rotation: -95, transformOrigin: "50% 50%", duration: 2.2, yoyo: true, repeat: 1, ease: "power2.inOut" },
                0.2,
              )
              .to(
                "[data-m='dial-3']",
                { rotation: 135, transformOrigin: "50% 50%", duration: 2.2, yoyo: true, repeat: 1, ease: "power2.inOut" },
                0.4,
              )
              .fromTo(
                "[data-m='dial-bar']",
                { scaleX: 0.35, transformOrigin: "left center" },
                { scaleX: 1, duration: 1.6, stagger: 0.25, yoyo: true, repeat: 1 },
                0.2,
              );
            break;
          }

          case "laktasi-nutrisi": {
            // Warm nourishment droplet + 3 gliding Javanese herbal warmth ribbons
            tl.to(
              "[data-m='steam-ribbon']",
              { y: -8, opacity: 0.9, duration: 1.9, stagger: 0.3, yoyo: true, repeat: 1 },
              0,
            )
              .to(
                "[data-m='drop-core']",
                { scale: 1.08, y: -2, transformOrigin: "50% 60%", duration: 2.0, yoyo: true, repeat: 1 },
                0.15,
              )
              .fromTo(
                "[data-m='drop-ripple']",
                { scale: 0.82, opacity: 0.75, transformOrigin: "50% 50%" },
                { scale: 1.28, opacity: 0, duration: 2.6, stagger: 0.85, ease: "power1.out" },
                0,
              );
            break;
          }

          case "anestesi-perioperatif": {
            // ERACS titration attenuation wave: smooth dampening from stress into calm flat comfort
            tl.fromTo(
              "[data-m='attenuation-wave']",
              { strokeDashoffset: 1 },
              { strokeDashoffset: 0, duration: 2.6, ease: "power2.inOut", autoRound: false },
              0,
            )
              .fromTo(
                "[data-m='dose-slider']",
                { x: 0 },
                { x: 168, duration: 2.6, ease: "power2.inOut" },
                0,
              )
              .to(
                "[data-m='comfort-zone']",
                { opacity: 0.78, duration: 1.2, yoyo: true, repeat: 1 },
                1.4,
              );
            break;
          }

          case "diagnostik-nipt": {
            // M-NIPT double-helix DNA vertical phase oscillation + Hay Melinda express courier pulse
            tl.to(
              "[data-m='dna-a']",
              { y: 12, duration: 1.4, stagger: { each: 0.14, from: "start" }, yoyo: true, repeat: 1 },
              0,
            )
              .to(
                "[data-m='dna-b']",
                { y: -12, duration: 1.4, stagger: { each: 0.14, from: "start" }, yoyo: true, repeat: 1 },
                0,
              )
              .fromTo(
                "[data-m='courier-dot']",
                { x: 0, opacity: 0.2 },
                { x: 112, opacity: 1, duration: 2.4, ease: "power2.inOut" },
                0.2,
              );
            break;
          }

          case "gawat-darurat-igd": {
            // 24/7 IGD readiness beacon ripples + ambulance rapid route trace
            tl.fromTo(
              "[data-m='igd-ripple']",
              { scale: 0.55, opacity: 0.85, transformOrigin: "50% 50%" },
              { scale: 1.85, opacity: 0, duration: 2.2, stagger: 0.65, ease: "power2.out" },
              0,
            )
              .fromTo(
                "[data-m='amb-route']",
                { strokeDashoffset: 1 },
                { strokeDashoffset: 0, duration: 2.0, ease: "none", autoRound: false },
                0.15,
              )
              .fromTo(
                "[data-m='amb-beacon']",
                { x: 0, y: 0 },
                {
                  keyframes: [
                    { x: 46, y: 0, duration: 0.46, ease: "none" },
                    { x: 66, y: -36, duration: 0.41, ease: "none" },
                    { x: 180, y: -36, duration: 1.13, ease: "none" },
                  ],
                },
                0.15,
              );
            break;
          }

          default:
            break;
        }

        tlRef.current = tl;
        if (inViewRef.current) tl.play();

        return () => {
          tlRef.current = null;
          tl.kill();
        };
      });

      const observer = new IntersectionObserver(
        ([entry]) => {
          inViewRef.current = Boolean(entry?.isIntersecting);
          if (inViewRef.current) tlRef.current?.play();
          else tlRef.current?.pause();
        },
        { rootMargin: "80px 0px" },
      );
      observer.observe(root);

      return () => {
        observer.disconnect();
        tlRef.current = null;
        motion.revert();
      };
    },
    { scope: wrapRef, dependencies: [slug] },
  );

  useEffect(() => {
    const tl = tlRef.current;
    if (!tl) return;
    gsap.to(tl, {
      timeScale: active ? 1.65 : 1,
      duration: 0.45,
      ease: "power2.out",
      overwrite: "auto",
    });
  }, [active]);

  const meta = STAGE_LABELS[slug] ?? { code: "RSIA MELINDA", caption: "Layanan Klinis" };

  return (
    <div
      ref={wrapRef}
      data-coe-motion-art={slug}
      aria-hidden="true"
      className="relative overflow-hidden border-b border-[#e2e8f0] bg-[#f7fafb]"
    >
      {/* Subtle Swiss architectural dot blueprint */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage: "radial-gradient(#cbd5e1 0.85px, transparent 0.85px)",
          backgroundSize: "14px 14px",
        }}
      />

      <div className="relative flex h-[112px] items-center justify-between px-4 sm:h-[118px] sm:px-6">
        <svg
          viewBox="0 0 360 112"
          className="h-full w-full max-w-[360px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {slug === "ibu-dan-anak" ? (
            <>
              {/* 24H concentric maternal embrace + ERACS smooth recovery curve */}
              <circle cx="84" cy="56" r="40" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 4" />
              <g data-m="orbit-ring">
                <circle cx="84" cy="56" r="32" stroke="#078d8f" strokeOpacity="0.32" strokeWidth="1.25" />
                <circle cx="84" cy="24" r="3.5" fill="#f97316" />
              </g>
              <circle
                data-m="cradle-outer"
                cx="84"
                cy="56"
                r="22"
                fill="#078d8f"
                fillOpacity="0.12"
                stroke="#067577"
                strokeWidth="1.5"
              />
              <circle data-m="cradle-inner" cx="84" cy="56" r="10" fill="#f97316" fillOpacity="0.88" />
              {/* ERACS recovery timeline curve */}
              <line x1="152" y1="84" x2="334" y2="84" stroke="#cbd5e1" strokeWidth="1" />
              <line x1="152" y1="56" x2="334" y2="56" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 3" />
              <path
                data-m="eracs-curve"
                pathLength={1}
                d="M156 80 C 190 78, 208 42, 246 38 C 276 35, 304 30, 330 28"
                stroke="#067577"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="1"
              />
              <circle cx="156" cy="80" r="3" fill="#067577" />
              <circle cx="246" cy="38" r="3.5" fill="#f97316" />
              <circle cx="330" cy="28" r="3.5" fill="#078d8f" />
            </>
          ) : null}

          {slug === "obgyn-fetomaternal" ? (
            <>
              {/* 4D Ultrasound acoustic sector sweep */}
              <circle cx="100" cy="18" r="4.5" fill="#067577" />
              <path
                data-m="usg-ring"
                d="M72 46 A 40 40 0 0 0 128 46"
                stroke="#078d8f"
                strokeWidth="1.25"
                strokeOpacity="0.45"
              />
              <path
                data-m="usg-ring"
                d="M54 64 A 65 65 0 0 0 146 64"
                stroke="#078d8f"
                strokeWidth="1.25"
                strokeOpacity="0.38"
              />
              <path
                data-m="usg-ring"
                d="M36 82 A 90 90 0 0 0 164 82"
                stroke="#078d8f"
                strokeWidth="1.25"
                strokeOpacity="0.3"
              />
              <g data-m="usg-beam">
                <path d="M100 18 L 78 96 L 122 96 Z" fill="#078d8f" fillOpacity="0.14" />
                <line x1="100" y1="18" x2="100" y2="96" stroke="#f97316" strokeWidth="1.75" strokeLinecap="round" />
              </g>
              <circle data-m="usg-echo" cx="88" cy="60" r="3.5" fill="#f97316" fillOpacity="0.8" />
              <circle data-m="usg-echo" cx="114" cy="72" r="3" fill="#067577" fillOpacity="0.85" />
              {/* Acoustic caliper readouts */}
              <line x1="196" y1="36" x2="328" y2="36" stroke="#cbd5e1" strokeWidth="1" />
              <line x1="196" y1="56" x2="306" y2="56" stroke="#078d8f" strokeWidth="2" strokeOpacity="0.55" />
              <line x1="196" y1="76" x2="278" y2="76" stroke="#f97316" strokeWidth="2" strokeOpacity="0.7" />
              <circle cx="306" cy="56" r="3" fill="#067577" />
              <circle cx="278" cy="76" r="3" fill="#f97316" />
            </>
          ) : null}

          {slug === "anak-perinatologi" ? (
            <>
              {/* Warm NICU incubator dome + gentle phototherapy rays + IDAI growth curve */}
              <path
                data-m="dome-glow"
                d="M44 82 A 42 42 0 0 1 128 82 Z"
                fill="#078d8f"
                fillOpacity="0.14"
                stroke="#067577"
                strokeWidth="1.6"
              />
              <line x1="36" y1="82" x2="136" y2="82" stroke="#067577" strokeWidth="1.5" />
              <line data-m="photo-ray" x1="68" y1="48" x2="68" y2="74" stroke="#078d8f" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.35" />
              <line data-m="photo-ray" x1="86" y1="42" x2="86" y2="74" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.45" />
              <line data-m="photo-ray" x1="104" y1="48" x2="104" y2="74" stroke="#078d8f" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.35" />
              {/* Ascending 3-stage IDAI growth milestone curve */}
              <line x1="168" y1="84" x2="332" y2="84" stroke="#cbd5e1" strokeWidth="1" />
              <path
                data-m="growth-line"
                pathLength={1}
                d="M172 80 L 218 66 L 268 48 L 324 26"
                stroke="#067577"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="1"
              />
              <circle data-m="growth-dot" cx="218" cy="66" r="4" fill="#078d8f" />
              <circle data-m="growth-dot" cx="268" cy="48" r="4" fill="#f97316" />
              <circle data-m="growth-dot" cx="324" cy="26" r="4.5" fill="#067577" />
            </>
          ) : null}

          {slug === "penyakit-dalam" ? (
            <>
              {/* PrimeCare MCU: 3 calibrated metabolic/vascular/organ balance gauges (zero ECG spikes) */}
              <circle cx="68" cy="56" r="26" stroke="#cbd5e1" strokeWidth="1.5" />
              <circle
                data-m="dial-1"
                cx="68"
                cy="56"
                r="26"
                pathLength={1}
                strokeDasharray="0.34 0.66"
                stroke="#067577"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="68" cy="56" r="4" fill="#067577" />

              <circle cx="144" cy="56" r="26" stroke="#cbd5e1" strokeWidth="1.5" />
              <circle
                data-m="dial-2"
                cx="144"
                cy="56"
                r="26"
                pathLength={1}
                strokeDasharray="0.28 0.72"
                strokeDashoffset="0.18"
                stroke="#f97316"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="144" cy="56" r="4" fill="#f97316" />

              <circle cx="220" cy="56" r="26" stroke="#cbd5e1" strokeWidth="1.5" />
              <circle
                data-m="dial-3"
                cx="220"
                cy="56"
                r="26"
                pathLength={1}
                strokeDasharray="0.32 0.68"
                strokeDashoffset="0.42"
                stroke="#078d8f"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="220" cy="56" r="4" fill="#078d8f" />

              {/* Calibrated biomarker bars */}
              <rect x="270" y="34" width="60" height="5" rx="2.5" fill="#e2e8f0" />
              <rect data-m="dial-bar" x="270" y="34" width="48" height="5" rx="2.5" fill="#067577" />
              <rect x="270" y="53" width="60" height="5" rx="2.5" fill="#e2e8f0" />
              <rect data-m="dial-bar" x="270" y="53" width="54" height="5" rx="2.5" fill="#f97316" />
              <rect x="270" y="72" width="60" height="5" rx="2.5" fill="#e2e8f0" />
              <rect data-m="dial-bar" x="270" y="72" width="42" height="5" rx="2.5" fill="#078d8f" />
            </>
          ) : null}

          {slug === "laktasi-nutrisi" ? (
            <>
              {/* Calm nourishment droplet + ripples + 3 rising Javanese warmth ribbons */}
              <circle data-m="drop-ripple" cx="84" cy="64" r="24" stroke="#078d8f" strokeWidth="1.25" />
              <circle data-m="drop-ripple" cx="84" cy="64" r="34" stroke="#f97316" strokeWidth="1.1" />
              <path
                data-m="drop-core"
                d="M84 30 C 84 30, 104 54, 104 68 C 104 79, 95 88, 84 88 C 73 88, 64 79, 64 68 C 64 54, 84 30, 84 30 Z"
                fill="#078d8f"
                fillOpacity="0.16"
                stroke="#067577"
                strokeWidth="1.8"
              />
              <circle cx="84" cy="68" r="5" fill="#f97316" />
              {/* Javanese warm kitchen vessel + rising aromatic steam ribbons */}
              <path d="M186 78 C 194 90, 294 90, 302 78 Z" fill="#067577" fillOpacity="0.14" stroke="#067577" strokeWidth="1.5" />
              <path data-m="steam-ribbon" d="M214 68 C 208 56, 222 46, 214 32" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.45" />
              <path data-m="steam-ribbon" d="M244 66 C 238 52, 252 42, 244 26" stroke="#067577" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.45" />
              <path data-m="steam-ribbon" d="M274 68 C 268 56, 282 46, 274 32" stroke="#078d8f" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.45" />
            </>
          ) : null}

          {slug === "anestesi-perioperatif" ? (
            <>
              {/* ERACS precision pain-attenuation wave settling into calm comfort band */}
              <rect
                data-m="comfort-zone"
                x="212"
                y="40"
                width="124"
                height="32"
                rx="6"
                fill="#078d8f"
                fillOpacity="0.12"
                stroke="#078d8f"
                strokeOpacity="0.3"
                strokeDasharray="3 3"
              />
              <line x1="36" y1="56" x2="336" y2="56" stroke="#cbd5e1" strokeWidth="1" />
              <path
                data-m="attenuation-wave"
                pathLength={1}
                d="M36 56 C 52 20, 68 92, 86 56 C 102 32, 118 80, 136 56 C 152 44, 168 68, 186 56 C 206 52, 232 56, 332 56"
                stroke="#067577"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeDasharray="1"
              />
              {/* Precision dose slider tick */}
              <g data-m="dose-slider">
                <line x1="84" y1="22" x2="84" y2="90" stroke="#f97316" strokeWidth="1.25" strokeDasharray="2 3" />
                <circle cx="84" cy="56" r="5" fill="#f97316" />
              </g>
            </>
          ) : null}

          {slug === "diagnostik-nipt" ? (
            <>
              {/* M-NIPT non-invasive DNA helix nodes + Hay Melinda express courier line */}
              {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
                const x = 44 + idx * 24;
                return (
                  <g key={x}>
                    <line x1={x} y1="34" x2={x} y2="78" stroke="#cbd5e1" strokeWidth="1" />
                    <circle data-m="dna-a" cx={x} cy="40" r="4" fill="#067577" />
                    <circle data-m="dna-b" cx={x} cy="72" r="4" fill="#f97316" />
                  </g>
                );
              })}
              {/* Hay Melinda home delivery route */}
              <line x1="216" y1="56" x2="332" y2="56" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx="216" cy="56" r="4" fill="#067577" />
              <circle cx="332" cy="56" r="4.5" stroke="#067577" strokeWidth="2" fill="#ffffff" />
              <circle data-m="courier-dot" cx="216" cy="56" r="5" fill="#f97316" />
            </>
          ) : null}

          {slug === "gawat-darurat-igd" ? (
            <>
              {/* 24/7 IGD beacon ripples + rapid ambulance dispatch route */}
              <circle data-m="igd-ripple" cx="84" cy="56" r="24" stroke="#ff5c5d" strokeWidth="1.6" />
              <circle data-m="igd-ripple" cx="84" cy="56" r="24" stroke="#f97316" strokeWidth="1.4" />
              <circle cx="84" cy="56" r="18" fill="#ff5c5d" fillOpacity="0.14" stroke="#ff5c5d" strokeWidth="1.6" />
              <path d="M84 48 V 64 M76 56 H 92" stroke="#ff5c5d" strokeWidth="3" strokeLinecap="round" />
              {/* Ambulance rapid route trace */}
              <path
                d="M148 76 L 194 76 L 214 40 L 328 40"
                stroke="#e2e8f0"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                data-m="amb-route"
                pathLength={1}
                d="M148 76 L 194 76 L 214 40 L 328 40"
                stroke="#f97316"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="1"
              />
              <circle data-m="amb-beacon" cx="148" cy="76" r="4.5" fill="#ff5c5d" />
              <circle cx="328" cy="40" r="4.5" fill="#067577" />
            </>
          ) : null}
        </svg>

        <div className="hidden shrink-0 flex-col items-end text-right sm:flex">
          <span className="rounded-full border border-[#dce8e9] bg-white/95 px-2.5 py-0.5 text-[10px] font-[560] tracking-[0.1em] text-[#067577] uppercase">
            {meta.code}
          </span>
          <span className="mt-1.5 max-w-[140px] text-[11px] leading-snug text-[#64748b]">
            {meta.caption}
          </span>
        </div>
      </div>
    </div>
  );
}
