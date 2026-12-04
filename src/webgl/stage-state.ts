// Mutable state the DOM writes and the WebGL loop reads, with no React re-renders.

export const stageState = {
  /** Target chapter index (fractional while a section scrubs through). */
  chapter: 0,
  /** Bumped on route change: the engine jumps straight to `chapter` instead of sweeping through other poses. */
  cut: 0,
  /** Transparent [data-stage-window] sections in view; the canvas is fully covered (and sleeps) at 0. */
  windowsInView: 0,
  /** Pointer in normalised device coordinates (-1..1, y up). */
  pointer: { x: 0, y: 0 },
};
