"use client";

import { useEffect } from "react";
import { replayEarlyTap } from "@/lib/early-tap";

/** Replays an admission-button tap that landed before hydration (see src/lib/early-tap.ts). */
export function EarlyTapReplay() {
  useEffect(() => {
    replayEarlyTap(window);
  }, []);

  return null;
}
