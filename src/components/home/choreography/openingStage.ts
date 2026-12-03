import { gsap } from "gsap";
import { scrollTelemetry } from "@/lib/scroll-telemetry";
import { type ChoreographyContext, getHeaderHeight } from "./shared";

export function registerOpeningStage(ctx: ChoreographyContext): () => void {
  const { el, isWide, stageTriggerRef, tokens } = ctx;
  const { ease, calmEase, storyScrub } = tokens;

  // -------------------------------------------------------------------
  // SECTION 1–2: BELOOUSSOFF OPENING PINNED STAGE (#heroStage + #counter-bar)
  // Desktop: inpatient room hero photo + Three.js shader STAY FIXED while
  // hero foreground UI lifts away and #counter-bar rises (78% -> 100%) over it.
  // -------------------------------------------------------------------
  const heroStage = el.querySelector<HTMLElement>("#heroStage");
  const heroForeground = heroStage?.querySelector<HTMLElement>("[data-hero-foreground]");
  const heroBgParallax = heroStage?.querySelector<HTMLElement>("[data-hero-parallax]");
  const heroScrollCue = heroStage?.querySelector<HTMLElement>("[data-hero-scroll-cue]");
  const counterBar = el.querySelector<HTMLElement>("#counter-bar");
  const stageBg = counterBar?.querySelector<HTMLElement>("[data-stage-bg]") ?? null;
  const stageContent = counterBar?.querySelector<HTMLElement>("[data-stage-content]") ?? null;
  const stageMasks = counterBar
    ? gsap.utils.toArray<HTMLElement>("[data-stage-editorial] .melinda-mask > span", counterBar)
    : [];
  const stageStats = counterBar?.querySelector<HTMLElement>("[data-stage-stats]") ?? null;
  const partnerHead = counterBar?.querySelector<HTMLElement>("[data-home-partner-head]") ?? null;
  const partnerLogos = counterBar
    ? gsap.utils.toArray<HTMLElement>("[data-home-partner-logo]", counterBar)
    : [];

  if (isWide && heroStage && counterBar && stageBg && stageContent) {
    heroStage.dataset.stageMode = "pinned";
    counterBar.style.pointerEvents = "none";
    // Pure 4x4 GPU transform matrix only (ZERO layout reflow, ZERO clip-path mask rasterization)
    gsap.set(stageBg, {
      yPercent: 102,
      scaleX: 0.78,
      scaleY: 0.8,
      transformOrigin: "50% 100%",
      force3D: true,
    });
    gsap.set(stageContent, { yPercent: 102, force3D: true });
    if (stageMasks.length > 0) gsap.set(stageMasks, { yPercent: 115, force3D: true });
    if (stageStats) gsap.set(stageStats, { opacity: 0, y: 14, force3D: true });
    if (partnerHead) gsap.set(partnerHead, { opacity: 0, y: 12, force3D: true });
    if (partnerLogos.length > 0) gsap.set(partnerLogos, { opacity: 0, y: 14, force3D: true });

    const stageTl = gsap.timeline({
      scrollTrigger: {
        id: "home-hero-stage",
        trigger: heroStage,
        start: () => `top ${getHeaderHeight()}px`,
        end: "+=210%",
        pin: true,
        scrub: storyScrub,
        anticipatePin: 0,
        invalidateOnRefresh: true,
        refreshPriority: 3,
        onUpdate: (self) => {
          scrollTelemetry.stageProgress = self.progress;
          const sheetInteractive = self.progress > 0.35;
          const nextSheetPointer = sheetInteractive ? "auto" : "none";
          if (counterBar.style.pointerEvents !== nextSheetPointer) {
            counterBar.style.pointerEvents = nextSheetPointer;
          }
          if (heroForeground) {
            const disablePointer = self.progress > 0.22;
            const nextVal = disablePointer ? "none" : "";
            if (heroForeground.style.pointerEvents !== nextVal) {
              heroForeground.style.pointerEvents = nextVal;
            }
          }
        },
      },
      defaults: { ease: "none" },
    });

    if (heroScrollCue) {
      stageTl.to(heroScrollCue, { autoAlpha: 0, y: 6, duration: 0.6, force3D: true }, 0);
    }
    if (heroForeground) {
      stageTl.to(
        heroForeground,
        { yPercent: -16, autoAlpha: 0, duration: 1.8, ease: "power1.inOut", force3D: true },
        0.08,
      );
    }
    if (heroBgParallax) {
      // Photo stays locked in place while breathing subtly like a cinema lens
      stageTl.to(heroBgParallax, { scale: 1.035, duration: 4.5, ease: "none", force3D: true }, 0);
    }

    // P1: Crisp white architectural sheet rises at 78% visual width over the FIXED inpatient photo
    stageTl.to(
      [stageBg, stageContent],
      { yPercent: 0, duration: 2.6, ease: "power1.out", force3D: true },
      1.0,
    );
    if (stageMasks.length > 0) {
      stageTl.to(
        stageMasks,
        { yPercent: 0, duration: 1.15, stagger: 0.22, ease, force3D: true },
        2.0,
      );
    }

    // P2: Pure GPU scaleX/scaleY expands the sheet 78% -> 100% full-bleed with zero text reflow or mask pass
    stageTl.to(
      stageBg,
      {
        scaleX: 1,
        scaleY: 1,
        duration: 2.0,
        ease: "power1.inOut",
        force3D: true,
      },
      3.5,
    );
    if (stageStats) {
      stageTl.to(stageStats, { opacity: 1, y: 0, duration: 0.8, ease: calmEase, force3D: true }, 4.2);
    }
    if (partnerHead) {
      stageTl.to(partnerHead, { opacity: 1, y: 0, duration: 0.65, ease: calmEase, force3D: true }, 4.55);
    }
    if (partnerLogos.length > 0) {
      stageTl.to(
        partnerLogos,
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: { amount: 0.28, from: "start" },
          ease: calmEase,
          force3D: true,
        },
        4.65,
      );
    }
    // Brief reading breath before unpinning directly into #siloamCoes
    stageTl.to({}, { duration: 0.75 });

    stageTriggerRef.current = stageTl.scrollTrigger ?? null;
  } else if (counterBar) {
    const partnerTl = gsap.timeline({
      scrollTrigger: {
        trigger: counterBar,
        start: "top bottom",
        once: true,
      },
    });
    if (partnerHead) {
      partnerTl.fromTo(
        partnerHead,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.48,
          ease: calmEase,
          clearProps: "transform,opacity,visibility",
        },
        0,
      );
    }
    if (partnerLogos.length > 0) {
      partnerTl.fromTo(
        partnerLogos,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.42,
          stagger: { amount: 0.28, from: "start" },
          ease: calmEase,
          clearProps: "transform,opacity,visibility",
        },
        0.08,
      );
    }
  }

  return () => {
    scrollTelemetry.stageProgress = 0;
    stageTriggerRef.current = null;
    if (heroStage) delete heroStage.dataset.stageMode;
    if (counterBar) counterBar.style.pointerEvents = "";
    if (heroForeground) {
      heroForeground.style.pointerEvents = "";
      gsap.set(heroForeground, { clearProps: "transform,opacity,visibility" });
    }
    if (heroBgParallax) gsap.set(heroBgParallax, { clearProps: "transform" });
    if (heroScrollCue) gsap.set(heroScrollCue, { clearProps: "transform,opacity,visibility" });
    if (stageBg) gsap.set(stageBg, { clearProps: "transform" });
    if (stageContent) gsap.set(stageContent, { clearProps: "transform" });
    for (const node of [...stageMasks, stageStats, partnerHead, ...partnerLogos]) {
      if (node) gsap.set(node, { clearProps: "transform,opacity,visibility" });
    }
  };
}
