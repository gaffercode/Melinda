/**
 * Shared mutable scroll telemetry for 60–120fps Three.js shaders & GSAP coordination.
 * Plain JS object — mutated inside `gsap.ticker` / ScrollTrigger with zero React re-renders.
 */
export const scrollTelemetry = {
  /** Smoothed signed scroll velocity in normalized units (-1..1). */
  velocity: 0,
  /** Document scroll progress (0..1). */
  progress: 0,
  /** Opening Belooussoff hero-stage pin progress (0..1) while backdrop stays locked still. */
  stageProgress: 0,
  /** True while Lenis drives the window scroll (fine pointer, motion allowed). */
  lenisActive: false,
};
