"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { MegaMenuKey, NavItemKey } from "./header-nav-data";

export interface NavIndicatorState {
  left: number;
  width: number;
  visible: boolean;
  animateGlide: boolean;
}

const INITIAL_INDICATOR_STATE: NavIndicatorState = {
  left: 0,
  width: 0,
  visible: false,
  animateGlide: false,
};

interface UseHeaderNavIndicatorsParams {
  hoveredNav: NavItemKey | null;
  openMenu: MegaMenuKey | null;
  activeRouteKey: NavItemKey | null;
}

export function useHeaderNavIndicators({
  hoveredNav,
  openMenu,
  activeRouteKey,
}: UseHeaderNavIndicatorsParams) {
  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const navItemRefs = useRef<Partial<Record<NavItemKey, HTMLElement | null>>>({});
  const wasPillVisibleRef = useRef(false);
  const wasBeamVisibleRef = useRef(false);

  const [pillState, setPillState] = useState<NavIndicatorState>(INITIAL_INDICATOR_STATE);
  const [beamState, setBeamState] = useState<NavIndicatorState>(INITIAL_INDICATOR_STATE);

  const syncNavIndicators = useCallback(() => {
    const pillTargetKey = hoveredNav ?? openMenu;
    if (pillTargetKey) {
      const el = navItemRefs.current[pillTargetKey];
      if (el) {
        const shouldGlide = wasPillVisibleRef.current;
        wasPillVisibleRef.current = true;
        setPillState({
          left: Math.round(el.offsetLeft),
          width: Math.round(el.offsetWidth),
          visible: true,
          animateGlide: shouldGlide,
        });
      }
    } else {
      wasPillVisibleRef.current = false;
      setPillState((prev) => ({ ...prev, visible: false }));
    }

    const beamTargetKey = hoveredNav ?? openMenu ?? activeRouteKey;
    if (beamTargetKey) {
      const el = navItemRefs.current[beamTargetKey];
      if (el) {
        const pad = 14;
        const shouldGlide = wasBeamVisibleRef.current;
        wasBeamVisibleRef.current = true;
        setBeamState({
          left: Math.round(el.offsetLeft + pad),
          width: Math.max(18, Math.round(el.offsetWidth - pad * 2)),
          visible: true,
          animateGlide: shouldGlide,
        });
      }
    } else {
      wasBeamVisibleRef.current = false;
      setBeamState((prev) => ({ ...prev, visible: false }));
    }
  }, [hoveredNav, openMenu, activeRouteKey]);

  useLayoutEffect(() => {
    syncNavIndicators();
    window.addEventListener("resize", syncNavIndicators);
    return () => window.removeEventListener("resize", syncNavIndicators);
  }, [syncNavIndicators]);

  return {
    navContainerRef,
    navItemRefs,
    pillState,
    beamState,
  };
}
