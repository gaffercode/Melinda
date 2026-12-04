// A slow phone paints the page well before React hydrates; a tap on a server-rendered button in
// that window reaches no handler and is lost. The inline script keeps the last tap on an opt-in
// [data-early-tap] element until React listens, and the layout replays it once after hydration.
// Once React has attached its root listener it handles taps itself (it hydrates the target
// synchronously first), so the script records nothing after that and removes its listener.

export const EARLY_TAP_ATTRIBUTE = "data-early-tap";

declare global {
  interface Window {
    __melindaEarlyTap?: Element;
  }
}

export const EARLY_TAP_SCRIPT = `
(() => {
  try {
    const reactListening = () => Object.keys(document).some((key) => key.startsWith("__reactContainer"));
    const onClick = (event) => {
      if (reactListening()) {
        document.removeEventListener("click", onClick, true);
        return;
      }
      const target = event.target instanceof Element ? event.target.closest("[${EARLY_TAP_ATTRIBUTE}]") : null;
      if (target) window.__melindaEarlyTap = target;
    };
    document.addEventListener("click", onClick, true);
  } catch {}
})();
`;

/** Replays the tap kept before hydration, once. Call after hydration, when handlers are attached. */
export function replayEarlyTap(win: Pick<Window, "__melindaEarlyTap">): void {
  const target = win.__melindaEarlyTap;
  win.__melindaEarlyTap = undefined;
  if (target instanceof HTMLElement && target.isConnected) target.click();
}
