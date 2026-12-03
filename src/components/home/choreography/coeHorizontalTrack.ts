import { gsap } from "gsap";
import { type ChoreographyContext, getHeaderHeight } from "./shared";

export function registerCoeHorizontalTrack(ctx: ChoreographyContext): () => void {
  const { el, isWide, coeCount, coeTriggerRef, activeCoeIdxRef, maskReveal, tokens } = ctx;
  const { ease, calmEase, galleryScrub, focalMaxDrop, focalSlope, innerParallaxPx } = tokens;

  // -------------------------------------------------------------------
  // SECTION 3: PUSAT UNGGULAN 01–06 (#siloamCoes)
  // Exact Belooussoff #collection continuous horizontal GPU track +
  // focal grow + internal image counter-parallax (ZERO React re-renders).
  // -------------------------------------------------------------------
  const coeSection = el.querySelector<HTMLElement>("#siloamCoes");
  const coeViewport = coeSection?.querySelector<HTMLElement>("[data-coe-viewport]");
  const coeTrack = coeSection?.querySelector<HTMLElement>("[data-coe-track]");
  const coeTiles = coeSection
    ? gsap.utils.toArray<HTMLElement>("[data-coe-tile]", coeSection)
    : [];
  const coeNavBtns = coeSection
    ? gsap.utils.toArray<HTMLElement>("[data-coe-nav-btn]", coeSection)
    : [];
  const coeCounter = coeSection?.querySelector<HTMLElement>("[data-coe-counter]");
  const coeProgress = coeSection?.querySelector<HTMLElement>("[data-coe-progress]");

  if (coeSection) {
    const coeRule = coeSection.querySelector<HTMLElement>("[data-coe-rule]");
    if (coeRule) {
      gsap.fromTo(
        coeRule,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.85,
          ease: calmEase,
          transformOrigin: "left center",
          scrollTrigger: { trigger: coeSection, start: "top 88%", once: true },
        },
      );
    }

    maskReveal(coeSection, "top 88%");

    if (coeTiles.length > 0) {
      gsap.from(coeTiles, {
        y: 90,
        opacity: 0,
        duration: 0.9,
        ease,
        stagger: 0.08,
        clearProps: "opacity",
        scrollTrigger: { trigger: coeSection, start: "top 72%", once: true },
      });
    }

    let lastSyncedIdx = -1;
    const setProgressScale = coeProgress ? gsap.quickSetter(coeProgress, "scaleX") : null;

    const syncCoeIndicators = (activeIdx: number, progress: number) => {
      activeCoeIdxRef.current = activeIdx;
      setProgressScale?.(progress);
      if (activeIdx === lastSyncedIdx) return;
      lastSyncedIdx = activeIdx;
      if (coeCounter) {
        coeCounter.textContent = `${String(activeIdx + 1).padStart(2, "0")} / ${String(coeCount).padStart(2, "0")}`;
      }
      for (let i = 0; i < coeNavBtns.length; i += 1) {
        coeNavBtns[i].dataset.active = i === activeIdx ? "true" : "false";
      }
    };

    if (isWide && coeViewport && coeTrack && coeTiles.length > 0) {
      coeSection.dataset.showcaseMode = "horizontal";

      const tileScaleSetters = coeTiles.map((tile) => {
        gsap.set(tile, { transformOrigin: "50% 100%", force3D: true });
        return gsap.quickSetter(tile, "scale");
      });
      const tileImgSetters = coeTiles.map((tile) => {
        const img = tile.querySelector<HTMLElement>("[data-coe-img]");
        if (img) gsap.set(img, { force3D: true });
        return img ? gsap.quickSetter(img, "x", "px") : null;
      });

      let cachedVw = window.innerWidth || 1440;
      let cachedHalfVw = cachedVw / 2;
      let cachedDist = 0;
      let tileBaseCenters: number[] = [];

      const measureCoeGeometry = () => {
        cachedVw = window.innerWidth || 1440;
        cachedHalfVw = cachedVw / 2;
        cachedDist = Math.max(0, coeTrack.scrollWidth - coeViewport.clientWidth + 40);
        const viewportLeft = coeViewport.getBoundingClientRect().left;
        tileBaseCenters = coeTiles.map(
          (tile) => viewportLeft + tile.offsetLeft + tile.offsetWidth / 2,
        );
      };
      measureCoeGeometry();

      const horizontalTween = gsap.to(coeTrack, {
        x: () => -cachedDist,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          id: "home-coe-horizontal",
          trigger: coeSection,
          pin: coeSection,
          pinSpacing: true,
          start: () => `top top+=${getHeaderHeight()}`,
          end: () => `+=${Math.max(480, cachedDist)}`,
          scrub: galleryScrub,
          invalidateOnRefresh: true,
          anticipatePin: 0,
          refreshPriority: 2,
          onRefreshInit: measureCoeGeometry,
          onUpdate: (self) => {
            const trackX = -cachedDist * self.progress;
            let closestIdx = 0;
            let closestDist = Number.POSITIVE_INFINITY;

            for (let i = 0; i < coeTiles.length; i += 1) {
              const c = (tileBaseCenters[i] + trackX - cachedHalfVw) / cachedVw;
              const absC = Math.abs(c);
              if (absC < closestDist) {
                closestDist = absC;
                closestIdx = i;
              }
              tileScaleSetters[i](1 - Math.min(focalMaxDrop, absC * focalSlope));
              tileImgSetters[i]?.(c * innerParallaxPx);
            }

            syncCoeIndicators(closestIdx, self.progress);
          },
        },
      });

      coeTriggerRef.current = horizontalTween.scrollTrigger ?? null;
      syncCoeIndicators(0, 0);
    }
  }

  return () => {
    if (coeSection) delete coeSection.dataset.showcaseMode;
    coeTriggerRef.current = null;
    for (const tile of coeTiles) {
      gsap.set(tile, { clearProps: "transform,opacity" });
      const img = tile.querySelector<HTMLElement>("[data-coe-img]");
      if (img) gsap.set(img, { clearProps: "transform" });
    }
  };
}
