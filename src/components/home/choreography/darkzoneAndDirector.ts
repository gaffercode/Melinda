import { gsap } from "gsap";
import { type ChoreographyContext, getHeaderHeight } from "./shared";

export function registerDarkzoneAndDirector(ctx: ChoreographyContext): () => void {
  const { el, isWide, sectionReveal, maskReveal, tokens } = ctx;
  const { ease, calmEase, inOutEase, storyScrub } = tokens;

  // -------------------------------------------------------------------
  // SHARED #melindaDarkzone ZERO-PAINT GPU ALPHA VEIL MORPH (#f7fafb -> #0f172a)
  // Reversible, zero border line, zero main-thread backgroundColor paint.
  // -------------------------------------------------------------------
  const darkzone = el.querySelector<HTMLElement>("#melindaDarkzone");
  const darkzoneVeil = darkzone?.querySelector<HTMLElement>("[data-darkzone-veil]") ?? null;
  const servicesSection = el.querySelector<HTMLElement>("#siloamServices");
  const directorSection = el.querySelector<HTMLElement>("#patientStories");

  if (darkzoneVeil && directorSection) {
    gsap.fromTo(
      darkzoneVeil,
      { opacity: 0 },
      {
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: directorSection,
          start: "top bottom",
          end: "top top",
          scrub: 0.4,
        },
      },
    );
  }

  // -------------------------------------------------------------------
  // SECTION 4: LAYANAN MEDIS TERPADU (#siloamServices)
  // -------------------------------------------------------------------
  if (servicesSection) {
    maskReveal(servicesSection, "top 86%");
    const serviceRules = gsap.utils.toArray<HTMLElement>("[data-service-rule]", servicesSection);
    if (serviceRules.length > 0) {
      gsap.fromTo(
        serviceRules,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.72,
          ease: calmEase,
          stagger: 0.08,
          transformOrigin: "left center",
          scrollTrigger: { trigger: servicesSection, start: "top 86%", once: true },
        },
      );
    }
    sectionReveal("#siloamServices [data-service-item]", {
      y: 36,
      itemDuration: 0.72,
      itemStagger: 0.09,
      start: "top 86%",
    });
  }

  // -------------------------------------------------------------------
  // SECTION 5: SAMBUTAN DIREKTUR UTAMA (#patientStories)
  // Exact Belooussoff #chapron + #main-hand + #wipe documentary stage.
  // -------------------------------------------------------------------
  if (directorSection) {
    const directorPhoto = directorSection.querySelector<HTMLElement>("[data-director-photo]");
    const watermark = directorSection.querySelector<HTMLElement>("[data-director-watermark]");
    const wipe = directorSection.querySelector<HTMLElement>("[data-melinda-wipe]");
    const directorMasks = gsap.utils.toArray<HTMLElement>(".melinda-mask > span", directorSection);
    const directorReveals = gsap.utils.toArray<HTMLElement>(
      "[data-director-reveal]",
      directorSection,
    );

    if (isWide) {
      if (directorMasks.length > 0) gsap.set(directorMasks, { yPercent: 115 });
      if (directorReveals.length > 0) gsap.set(directorReveals, { opacity: 0, y: 22 });
      if (directorPhoto) gsap.set(directorPhoto, { xPercent: 12, yPercent: 6, scale: 1.08 });
      if (watermark) gsap.set(watermark, { yPercent: -35 });
      if (wipe) gsap.set(wipe, { xPercent: 102 });

      const storyTl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          id: "home-director-story",
          trigger: directorSection,
          start: () => `top top+=${getHeaderHeight()}`,
          end: "+=145%",
          pin: true,
          pinSpacing: true,
          scrub: storyScrub,
          anticipatePin: 0,
          invalidateOnRefresh: true,
          refreshPriority: 1,
        },
      });

      if (directorMasks.length > 0) {
        storyTl.to(directorMasks, { yPercent: 0, duration: 0.9, stagger: 0.14, ease }, 0);
      }
      if (directorPhoto) {
        storyTl.to(
          directorPhoto,
          { xPercent: 0, yPercent: 0, scale: 1, duration: 2.0, ease: "power1.inOut" },
          0,
        );
      }
      if (watermark) {
        storyTl.to(watermark, { yPercent: 18, duration: 2.6, ease: "none" }, 0);
      }
      if (directorReveals.length > 0) {
        storyTl.to(
          directorReveals,
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease },
          0.35,
        );
      }
      // Breathing beat to read the verbatim Director welcome comfortably.
      storyTl.to({}, { duration: 0.8 });
      // Crisp white curtain wipe handing off cleanly into #makeAppointment.
      if (wipe) {
        storyTl.to(wipe, { xPercent: 0, duration: 1.0, ease: inOutEase });
        storyTl.to({}, { duration: 0.25 });
      }
    } else {
      maskReveal(directorSection, "top 86%");
      sectionReveal("#patientStories [data-director-reveal]", {
        y: 24,
        itemDuration: 0.65,
        itemStagger: 0.08,
        start: "top 86%",
      });
    }
  }

  return () => {
    if (darkzoneVeil) gsap.set(darkzoneVeil, { clearProps: "opacity" });
    if (directorSection) {
      const wipe = directorSection.querySelector<HTMLElement>("[data-melinda-wipe]");
      if (wipe) gsap.set(wipe, { clearProps: "transform" });
      for (const node of directorSection.querySelectorAll<HTMLElement>(
        ".melinda-mask > span, [data-director-reveal], [data-director-photo], [data-director-watermark]",
      )) {
        gsap.set(node, { clearProps: "transform,opacity,visibility" });
      }
    }
  };
}
