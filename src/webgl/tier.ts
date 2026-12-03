// Adaptive degradation for the persistent WebGL stage (pure, unit-tested).

export type StageTierName = "off" | "lite" | "full";

export interface StageTier {
  tier: StageTierName;
  particles: number;
  composer: boolean;
  /** Upper bound for the renderer pixel ratio. */
  dpr: number;
}

export interface StageEnv {
  reducedMotion: boolean;
  webgl: boolean;
  saveData: boolean;
  width: number;
  cores: number;
}

const OFF: StageTier = { tier: "off", particles: 0, composer: false, dpr: 1 };
const LITE: StageTier = { tier: "lite", particles: 300, composer: false, dpr: 2 };
// The composer renders several full-screen passes, so the full tier caps DPR lower.
const FULL: StageTier = { tier: "full", particles: 1200, composer: true, dpr: 1.5 };

export function pickStageTier(env: StageEnv): StageTier {
  if (env.reducedMotion || !env.webgl || env.saveData) return { ...OFF };
  if (env.width <= 1023 || env.cores <= 4) return { ...LITE };
  return { ...FULL };
}
