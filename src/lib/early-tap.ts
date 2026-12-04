// A slow phone paints the page well before React hydrates. A tap on a server-rendered button in
// that window can reach no handler and be lost: before React attaches its root listener always,
// and in about a quarter of measured taps even after it, until that button itself hydrates.
// The inline script keeps the last tap on an opt-in [data-early-tap] button that React has not
// hydrated yet, and the layout replays it once after hydration. The opt-in buttons only open a
// dialog, so a tap React also handled is harmless to replay. Any later tap elsewhere drops the
// kept one: the visitor has moved on, and a late dialog would pull focus from what they do now.
// While the homepage opening curtain covers the page, a tap is not aimed at a button and is not kept.

export const EARLY_TAP_ATTRIBUTE = "data-early-tap";

declare global {
  interface Window {
    __melindaEarlyTap?: Element;
    __melindaEarlyTapDone?: boolean;
  }
}

export const EARLY_TAP_SCRIPT = `
(() => {
  try {
    const onClick = (event) => {
      if (window.__melindaEarlyTapDone) {
        document.removeEventListener("click", onClick, true);
        return;
      }
      if (document.documentElement.hasAttribute("data-opening")) return;
      const target = event.target instanceof Element ? event.target.closest("[${EARLY_TAP_ATTRIBUTE}]") : null;
      const unhydrated = target && !Object.keys(target).some((key) => key.startsWith("__reactProps"));
      window.__melindaEarlyTap = unhydrated ? target : undefined;
    };
    document.addEventListener("click", onClick, true);
  } catch {}
})();
`;

/** Replays the tap kept before hydration, once, and stops keeping taps. Call after hydration. */
export function replayEarlyTap(win: Pick<Window, "__melindaEarlyTap" | "__melindaEarlyTapDone">): void {
  win.__melindaEarlyTapDone = true;
  const target = win.__melindaEarlyTap;
  win.__melindaEarlyTap = undefined;
  if (target instanceof HTMLElement && target.isConnected) target.click();
}
