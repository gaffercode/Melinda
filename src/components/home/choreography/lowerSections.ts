import { gsap } from "gsap";
import type { ChoreographyContext } from "./shared";

export function registerLowerSections(ctx: ChoreographyContext): void {
  const { el, sectionReveal, maskReveal, tokens } = ctx;
  const { ease, calmEase } = tokens;

  // Media-sized clip-path reveal: the frame opens like a film gate. Never full-viewport
  // (a full-screen clip-path was measured as jank, DECISIONS 2026-12-02).
  const mediaReveal = (selector: string, start: string) => {
    for (const media of gsap.utils.toArray<HTMLElement>(selector, el)) {
      gsap.fromTo(
        media,
        { clipPath: "inset(12% 8% 12% 8% round 20px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          duration: 1.1,
          ease,
          scrollTrigger: { trigger: media, start, once: true },
        },
      );
    }
  };

  // -------------------------------------------------------------------
  // SECTION 6: PENDAFTARAN POLIKLINIK (#makeAppointment)
  // Belooussoff counter-parallax cards (.bg yPercent 10 -> 0).
  // -------------------------------------------------------------------
  const appointmentSection = el.querySelector<HTMLElement>("#makeAppointment");
  if (appointmentSection) {
    maskReveal(appointmentSection, "top 86%");
    sectionReveal("#makeAppointment [data-appointment-card]", {
      y: 48,
      itemDuration: 0.78,
      itemStagger: 0.12,
      start: "top 86%",
    });

    const photos = gsap.utils.toArray<HTMLElement>("[data-appointment-photo]", appointmentSection);
    for (const photo of photos) {
      gsap.fromTo(
        photo,
        { yPercent: 10 },
        {
          yPercent: 0,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: photo.parentElement ?? appointmentSection,
            start: "top bottom",
            end: "top top",
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        },
      );
    }
  }

  // -------------------------------------------------------------------
  // SECTION 6A & AKREDITASI (#promoHomepage & #accreditation-network)
  // -------------------------------------------------------------------
  const promoSection = el.querySelector<HTMLElement>("#promoHomepage");
  maskReveal(promoSection, "top 86%");
  sectionReveal("#promoHomepage [data-news-card]", {
    y: 56,
    itemDuration: 0.82,
    itemStagger: 0.08,
    start: "top 88%",
  });
  mediaReveal("#promoHomepage [data-news-card] img", "top 90%");
  sectionReveal("#accreditation-network [data-accred-item]", {
    y: 18,
    itemDuration: 0.55,
    itemStagger: 0.06,
    itemEase: calmEase,
    start: "top 90%",
  });

  // -------------------------------------------------------------------
  // SECTION 6B: LOKASI PETA & GOOGLE REVIEWS (#melindaLocationReviews)
  // -------------------------------------------------------------------
  const locSection = el.querySelector<HTMLElement>("#melindaLocationReviews");
  if (locSection) {
    maskReveal(locSection, "top 86%");
    const mapCard = locSection.querySelector<HTMLElement>("[data-location-map]");
    if (mapCard) {
      // Avoid scaling the 3,000-path SVG map (prevents CPU vector re-rasterization spike)
      gsap.fromTo(
        mapCard,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          ease,
          force3D: true,
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: locSection, start: "top 86%", once: true },
        },
      );
    }
    sectionReveal("#melindaLocationReviews [data-reviews-panel]", {
      y: 28,
      itemDuration: 0.75,
      start: "top 86%",
    });
  }

  // -------------------------------------------------------------------
  // SECTION 7: KALKULATOR KEHAMILAN (#healthCalculator — visual only, R1)
  // -------------------------------------------------------------------
  const calcSection = el.querySelector<HTMLElement>("#healthCalculator");
  maskReveal(calcSection, "top 86%");
  sectionReveal("#healthCalculator [data-calc-card]", {
    y: 44,
    itemDuration: 0.78,
    start: "top 86%",
  });
  sectionReveal("#healthCalculator [data-calc-step]", {
    y: 22,
    itemDuration: 0.65,
    itemStagger: 0.1,
    start: "top 86%",
  });

  // -------------------------------------------------------------------
  // SECTION 8: JURNAL KESEHATAN (#articleHomepage)
  // -------------------------------------------------------------------
  const articleSection = el.querySelector<HTMLElement>("#articleHomepage");
  maskReveal(articleSection, "top 86%");
  sectionReveal("#articleHomepage [data-article-sidebar]", {
    y: 22,
    itemDuration: 0.68,
    start: "top 88%",
  });
  sectionReveal("#articleHomepage [data-article-card]", {
    y: 52,
    itemDuration: 0.8,
    itemStagger: 0.08,
    start: "top 88%",
  });
  mediaReveal("#articleHomepage [data-article-card] img", "top 90%");
}
