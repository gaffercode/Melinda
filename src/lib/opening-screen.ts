
export const OPENING_SESSION_KEY = "melindasite-opening-seen";
export const OPENING_FAILSAFE_MS = 4500;
const TAP_SLOP_PX = 10;
const POST_RELEASE_CLICK_GUARD_MS = 450;
const MAX_CLICK_GUARD_MS = 2000;

type ListenerTarget = Pick<EventTarget, "addEventListener" | "removeEventListener">;

type ScreenPoint = { x: number; y: number };

type TouchLike = { clientX: number; clientY: number };

type EventWithPoint = Event & {
  clientX?: number;
  clientY?: number;
  touches?: ArrayLike<TouchLike>;
  changedTouches?: ArrayLike<TouchLike>;
};

function getEventPoint(event: Event | undefined): ScreenPoint | null {
  if (!event) return null;
  const pointEvent = event as EventWithPoint;
  const touch = pointEvent.touches?.[0] ?? pointEvent.changedTouches?.[0];
  if (touch && Number.isFinite(touch.clientX) && Number.isFinite(touch.clientY)) {
    return { x: touch.clientX, y: touch.clientY };
  }
  if (
    typeof pointEvent.clientX === "number" &&
    typeof pointEvent.clientY === "number" &&
    Number.isFinite(pointEvent.clientX) &&
    Number.isFinite(pointEvent.clientY)
  ) {
    return { x: pointEvent.clientX, y: pointEvent.clientY };
  }
  return null;
}

/** Suppress at most one trailing click after a pointer/touch skip, surviving overlay unmount. */
export function consumeOpeningTapClick(
  startEvent?: Event,
  target: ListenerTarget | undefined = typeof window !== "undefined" ? window : undefined,
): () => void {
  if (!target) return () => {};

  let cleanedUp = false;
  let gestureEnded = false;
  let origin = getEventPoint(startEvent);
  let releaseTimer: ReturnType<typeof setTimeout> | undefined;
  let maxTimer: ReturnType<typeof setTimeout> | undefined;

  const cleanup = () => {
    if (cleanedUp) return;
    cleanedUp = true;
    if (releaseTimer !== undefined) {
      clearTimeout(releaseTimer);
      releaseTimer = undefined;
    }
    if (maxTimer !== undefined) {
      clearTimeout(maxTimer);
      maxTimer = undefined;
    }
    target.removeEventListener("click", onClick, true);
    target.removeEventListener("pointermove", onMove, true);
    target.removeEventListener("touchmove", onMove, true);
    target.removeEventListener("pointerup", onEnd, true);
    target.removeEventListener("touchend", onEnd, true);
    target.removeEventListener("pointercancel", onCancel, true);
    target.removeEventListener("touchcancel", onCancel, true);
    target.removeEventListener("keydown", onCancel, true);
    target.removeEventListener("pointerdown", onNextStart, true);
    target.removeEventListener("touchstart", onNextStart, true);
  };

  const onClick = (event: Event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    cleanup();
  };

  const onMove = (event: Event) => {
    const point = getEventPoint(event);
    if (!point) return;
    if (!origin) {
      origin = point;
      return;
    }
    if (Math.hypot(point.x - origin.x, point.y - origin.y) > TAP_SLOP_PX) {
      cleanup();
    }
  };

  const onEnd = () => {
    if (gestureEnded) return;
    gestureEnded = true;
    if (releaseTimer === undefined) {
      releaseTimer = setTimeout(cleanup, POST_RELEASE_CLICK_GUARD_MS);
    }
  };

  const onCancel = () => {
    cleanup();
  };

  const onNextStart = () => {
    // Let a second tap pass if the first gesture released without a synthesized click.
    if (gestureEnded) {
      cleanup();
    }
  };

  target.addEventListener("click", onClick, { capture: true });
  target.addEventListener("pointermove", onMove, { passive: true, capture: true });
  target.addEventListener("touchmove", onMove, { passive: true, capture: true });
  target.addEventListener("pointerup", onEnd, { passive: true, capture: true });
  target.addEventListener("touchend", onEnd, { passive: true, capture: true });
  target.addEventListener("pointercancel", onCancel, { passive: true, capture: true });
  target.addEventListener("touchcancel", onCancel, { passive: true, capture: true });
  target.addEventListener("keydown", onCancel, { passive: true, capture: true });
  target.addEventListener("pointerdown", onNextStart, { passive: true, capture: true });
  target.addEventListener("touchstart", onNextStart, { passive: true, capture: true });
  maxTimer = setTimeout(cleanup, MAX_CLICK_GUARD_MS);

  return cleanup;
}

export const OPENING_INIT_SCRIPT = `
(() => {
  try {
    if (
      location.pathname === "/" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      sessionStorage.getItem("${OPENING_SESSION_KEY}") !== "1"
    ) {
      const { dataset } = document.documentElement;
      setTimeout(() => { delete dataset.opening; }, ${OPENING_FAILSAFE_MS});
      dataset.opening = "active";
    }
  } catch {}
})();
`;
