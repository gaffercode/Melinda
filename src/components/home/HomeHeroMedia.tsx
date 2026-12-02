"use client";

import { preload } from "react-dom";
import { HomeHeroCanvas } from "@/components/home/HomeHeroCanvas";
import { usePortal } from "@/components/layout/PortalProvider";

export const HERO_IMAGE = {
  src: "/media/hero/maternity-hero.webp",
  width: 1536,
  height: 1024,
} as const;

/**
 * Background of the homepage hero: authentic inpatient maternity photography inside RSIA Melinda
 * DHAI Kediri, paired with the scroll-reactive Three.js liquid-silk layer, GSAP settle/parallax,
 * editorial contrast scrim behind the headline, and seamless bottom dissolve into `#ffffff`.
 */
export function HomeHeroMedia() {
  preload(HERO_IMAGE.src, { as: "image", fetchPriority: "high" });
  const { locale } = usePortal();
  const alt =
    locale === "en"
      ? "Mother and newborn resting comfortably in an inpatient room at RSIA Melinda DHAI Kediri"
      : "Ibu dan bayi baru lahir beristirahat nyaman di kamar rawat inap RSIA Melinda DHAI Kediri";

  return (
    <div
      data-hero-media
      className="pointer-events-none absolute inset-x-0 top-0 h-[clamp(290px,42svh,360px)] overflow-hidden sm:inset-0 sm:h-full"
    >
      <div data-hero-parallax className="absolute inset-x-0 -top-[5%] -bottom-[5%]">
        <div
          data-hero-settle
          className="absolute inset-0 [transform:scale(1.04)] motion-reduce:[transform:none]"
        >
          <img
            src={HERO_IMAGE.src}
            alt={alt}
            width={HERO_IMAGE.width}
            height={HERO_IMAGE.height}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[46%_62%] contrast-[1.03] saturate-[1.04] sm:object-[44%_72%] lg:object-[48%_74%]"
          />
        </div>
      </div>
      <div data-hero-canvas className="absolute inset-0">
        <HomeHeroCanvas />
      </div>
      {/* 640 px and up: subtle top lighting veil + extended bottom dissolve melting cleanly into #ffffff. */}
      <div
        data-hero-lighting-veil
        className="pointer-events-none absolute inset-0 hidden sm:block"
        style={{
          background:
            "linear-gradient(180deg, rgba(15,23,42,var(--hero-dark-top,0.22)) 0%, rgba(15,23,42,var(--hero-dark-mid,0.08)) 60%, rgba(255,255,255,0) 68%, rgba(255,255,255,0.46) 84%, rgba(255,255,255,0.92) 94%, #ffffff 100%)",
        }}
      />
      {/* 640 px and up: left editorial darkening scrim behind white headline, tapering completely before the mother and newborn. */}
      <div
        className="pointer-events-none absolute inset-0 hidden sm:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(15,23,42,var(--hero-dark-left,0.56)) 0%, rgba(15,23,42,0.34) 30%, rgba(15,23,42,0.08) 46%, rgba(15,23,42,0) 60%)",
        }}
      />
      {/* Phones: gentle top clarity + smooth dissolve into pure white #ffffff below the mobile photo band. */}
      <div
        className="pointer-events-none absolute inset-0 sm:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(15,23,42,0.10) 0%, rgba(15,23,42,0.05) 56%, rgba(255,255,255,0.92) 88%, #ffffff 100%)",
        }}
      />
    </div>
  );
}
