
export const OPENING_SESSION_KEY = "melindasite-opening-seen";
export const OPENING_FAILSAFE_MS = 4500;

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
