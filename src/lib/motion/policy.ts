// Pure motion policy shared by the scroll provider and the WebGL stage (no DOM access).

/** Lenis runs only where it helps: a fine pointer and no reduced-motion preference. */
export function shouldSmoothScroll(env: { reducedMotion: boolean; finePointer: boolean }): boolean {
  return env.finePointer && !env.reducedMotion;
}

/** Maps scroll speed in px per frame to -1..1, where 60 px per frame is full speed. */
export function normalizeVelocity(pxPerFrame: number): number {
  if (!Number.isFinite(pxPerFrame)) return 0;
  return Math.max(-1, Math.min(1, pxPerFrame / 60));
}

/** Reports idle once `timeoutMs` has passed since the last poke; the render loop sleeps while idle. */
export function createIdleGate(timeoutMs: number, now: () => number): { poke(): void; isIdle(): boolean } {
  let last = now();
  return {
    poke() {
      last = now();
    },
    isIdle() {
      return now() - last > timeoutMs;
    },
  };
}
