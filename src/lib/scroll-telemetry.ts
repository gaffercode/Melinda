/**
 * Shared mutable scroll telemetry for 60–120fps Three.js shaders & GSAP coordination.
 * Plain JS object — mutated inside `gsap.ticker` with zero React re-renders.
 */
export const scrollTelemetry = {
  /** Smoothed signed scroll velocity in normalized units (-1..1). */
  velocity: 0,
  /** Document scroll progress (0..1). */
  progress: 0,
};
