
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const homeComponent = (name) => read(`src/components/home/${name}`);

async function boot({ pathname = "/", reduced = false, seen = null, storageBlocked = false } = {}) {
  const { OPENING_INIT_SCRIPT, OPENING_SESSION_KEY, OPENING_FAILSAFE_MS } =
    await import("../src/lib/opening-screen.ts");
  assert.equal(OPENING_SESSION_KEY, "melindasite-opening-seen");
  assert.equal(OPENING_FAILSAFE_MS, 4500);

  const dataset = {};
  const timers = [];
  runInNewContext(OPENING_INIT_SCRIPT, {
    document: { documentElement: { dataset } },
    location: { pathname },
    window: {
      matchMedia(query) {
        assert.equal(query, "(prefers-reduced-motion: reduce)");
        return { matches: reduced };
      },
    },
    sessionStorage: {
      getItem(key) {
        assert.equal(key, "melindasite-opening-seen");
        if (storageBlocked) throw new Error("Storage unavailable");
        return seen;
      },
    },
    setTimeout(callback, delay) {
      timers.push({ callback, delay });
    },
  });
  return { dataset, timers };
}

test("an eligible home visit gets a synchronous white curtain with a 4.5 second failsafe", async () => {
  const { dataset, timers } = await boot();
  assert.deepEqual(dataset, { opening: "active" });
  assert.equal(timers.length, 1);
  assert.equal(timers[0].delay, 4500);
  timers[0].callback();
  assert.deepEqual(dataset, {});

  const handedOff = await boot();
  delete handedOff.dataset.opening;
  handedOff.timers[0].callback();
  assert.deepEqual(handedOff.dataset, {});
});

test("the bootstrap leaves other paths, reduced motion, repeat visits, and blocked storage clear", async () => {
  for (const options of [
    { pathname: "/bpjs" },
    { reduced: true },
    { seen: "1" },
    { storageBlocked: true },
  ]) {
    assert.deepEqual(await boot(options), { dataset: {}, timers: [] });
  }
});

test("the server head owns the pre-hydration curtain and the homepage owns the presentation", () => {
  const layout = read("src/app/layout.tsx");
  const home = homeComponent("MelindaHomepageExact.tsx");
  const css = read("src/app/globals.css");
  assert.match(layout, /<html lang="id" className=\{plusJakartaSans\.variable\} suppressHydrationWarning>/);
  assert.match(layout, /<head>\s*<script[\s\S]*?type=\{typeof window === "undefined" \? "text\/javascript" : "text\/plain"\}[\s\S]*?suppressHydrationWarning[\s\S]*?dangerouslySetInnerHTML=\{\{ __html: OPENING_INIT_SCRIPT \}\}[\s\S]*?<\/head>/);
  assert.match(layout, /<a className="skip-link" href="#main-content">[\s\S]*?<main id="main-content" tabIndex=\{-1\}/);
  assert.match(home, /<div ref=\{homeRef\} id="Home">\s*<HomeOpeningScreen \/>/);
  for (const id of ["homepage", "heroStage", "counter-bar"]) {
    assert.ok(home.includes(`id="${id}"`), id);
  }

  const curtain = css.match(/html\[data-opening="active"\]::before\s*\{([^}]+)\}/)?.[1] ?? "";
  for (const declaration of [
    'content: "";', "position: fixed;", "inset: 0;", "z-index: 9998;",
    "background: #ffffff;", "pointer-events: none;",
  ]) {
    assert.ok(curtain.includes(declaration), declaration);
  }
  assert.doesNotMatch(curtain, /overflow/);
});

test("the decorative SVG uses the traced mark, hidden layers, and independent reveal clips", () => {
  const mark = homeComponent("MelindaMarkReveal.tsx");
  assert.match(mark, /0 0 375 382/);
  assert.match(mark, /MELINDA_REVEAL_RADIUS = 420/);
  assert.match(mark, /\{ x: 156, y: 368 \}/);
  assert.match(mark, /<svg[^>]*aria-hidden="true"[^>]*focusable="false"/);
  assert.match(mark, /#ff7229/);
  assert.match(mark, /#0cb4b6/);
  const hashes = {
    left: "6c5894e0d126612eddf31de2797b4759dd33da251e80e33dafa7cb485dfddf58",
    right: "9364bb26c1a24ba9f44c5d87a4f9d6eb83e1efc601809a0ae386b74a3d6aca60",
    oval: "9ecaba4bb8e1be2f51506ce57571d5358ab3c24b6bda77132e4d297bc8d24ae2",
    dot: "458680036cc1458a19eb51f3da564bb6937a152957fe9fdde0daf820f3d75b80",
  };
  for (const [name, hash] of Object.entries(hashes)) {
    const path = mark.match(new RegExp(`${name}: "(M[^"]+)"`))?.[1] ?? "";
    assert.equal(createHash("sha256").update(path).digest("hex"), hash, name);
  }
  for (const side of ["left", "right"]) {
    const clip = mark.split(`<clipPath id="melinda-opening-clip-${side}">`)[1]?.split("</clipPath>")[0] ?? "";
    assert.ok(clip.includes(`data-reveal="clip-${side}"`));
    assert.match(clip, /r=\{0\}/);
  }
  assert.match(mark, /<clipPath id="melinda-opening-clip-mark">/);
  assert.match(mark, /<linearGradient id="melinda-opening-gleam"/);
  assert.deepEqual(
    [...mark.matchAll(/stopColor="#fff" stopOpacity="([^"]+)"/g)].map((stop) => stop[1]),
    ["0", "0.52", "0"],
  );
  for (const part of ["left", "right", "oval", "dot", "gleam"]) {
    const shape = mark.split(`data-reveal="${part}"`)[1]?.split("/>")[0] ?? "";
    assert.match(shape, /style=\{\{ opacity: 0 \}\}/);
  }
});

test("the white overlay carries the compact lockup without taking focus or blocking scroll", () => {
  const screen = homeComponent("HomeOpeningScreen.tsx");
  const styles = homeComponent("HomeOpeningScreen.module.css");
  assert.match(screen, /data-home-opening="active"\s+aria-hidden="true"/);
  assert.match(screen, /createPortal\([\s\S]*?document\.body,?\s*\)/);
  assert.match(screen, /<p[^>]*data-opening="brand-name"[^>]*>RSIA Melinda DHAI<\/p>/);
  assert.match(screen, /<p[^>]*data-opening="brand-tagline"[^>]*>Rumah Sakit Ibu dan Anak · Kediri<\/p>/);
  assert.match(screen, /melinda\.co\.id · Ketuk atau tekan Esc untuk lewati/);
  assert.doesNotMatch(screen, /<(?:a|button|form|input|select|textarea|h1)\b|tabIndex|contentEditable|CatSit|motion\/react|preventDefault/);
  for (const declaration of [
    "background: #ffffff;", "z-index: 9999;", "font-family: var(--font-sans);", "text-wrap: balance;",
    "max-width: min(560px, calc(100vw - 32px));", "font-size: 12px;", "pointer-events: auto;",
  ]) {
    assert.ok(styles.includes(declaration), declaration);
  }
  assert.doesNotMatch(styles, /\b(?:html|body)\b[^{}]*\{[^}]*overflow/);
});

test("the GSAP sequence yields on input, records completion, and tears down on history restoration", () => {
  const screen = homeComponent("HomeOpeningScreen.tsx");
  assert.match(screen, /useGSAP\(/);
  assert.match(screen, /document\.documentElement\.dataset\.opening === "active"/);
  assert.match(screen, /window\.location\.pathname === "\/"/);
  assert.match(screen, /!window\.matchMedia\("\(prefers-reduced-motion: reduce\)"\)\.matches/);
  assert.match(screen, /sessionStorage\.getItem\(OPENING_SESSION_KEY\) !== "1"/);
  assert.match(screen, /delete document\.documentElement\.dataset\.opening/);
  assert.match(screen, /getBoundingClientRect\(\)/);
  assert.match(screen, /x: centerOffsetX, scale: 1\.42/);
  assert.match(screen, /attr: \{ r: MELINDA_REVEAL_RADIUS \},[\s\S]*?autoRound: false,[\s\S]*?ease: "power4\.out"/);
  assert.match(screen, /x: 0, scale: 1, duration: 0\.4, ease: "power3\.out" \}, 0\.94/);
  assert.match(screen, /\[data-opening="brand-name"\], \[data-opening="brand-tagline"\][\s\S]*?1\.32/);
  assert.match(screen, /setItem\(OPENING_SESSION_KEY, "1"\)/);
  assert.match(screen, /style\.pointerEvents = "none"/);
  assert.match(screen, /timeline\.kill\(\)/);
  assert.match(screen, /duration: 0\.18/);
  assert.match(screen, /"pointerdown", "keydown", "wheel", "touchstart"/);
  assert.match(screen, /addEventListener\(event, skip, \{ passive: true/);
  assert.match(screen, /removeEventListener\(event, skip/);
  assert.match(screen, /import\s*\{[^}]*consumeOpeningTapClick[^}]*\}\s*from\s*"@\/lib\/opening-screen"/);
  assert.match(screen, /event\.type === "pointerdown" \|\| event\.type === "touchstart"/);
  assert.match(screen, /consumeOpeningTapClick\(event\)/);
  assert.match(screen, /const release = \(\) => \{\s*yielding = true;\s*detachYieldListeners\(\);/);
  assert.match(screen, /addEventListener\("pageshow"/);
  assert.match(screen, /event\.persisted/);
  assert.match(screen, /removeEventListener\("pageshow"/);
  assert.match(screen, /setPhase\("done"\)/);
});

function createMockEventTarget() {
  const listeners = new Map();
  const addCalls = [];
  const captureOf = (options) => (typeof options === "boolean" ? options : Boolean(options?.capture));

  return {
    addCalls,
    activeListenerCount() {
      let total = 0;
      for (const entries of listeners.values()) {
        total += entries.length;
      }
      return total;
    },
    addEventListener(type, fn, options) {
      addCalls.push({ type, options });
      const entries = listeners.get(type) ?? [];
      const capture = captureOf(options);
      if (!entries.some((entry) => entry.fn === fn && entry.capture === capture)) {
        entries.push({ fn, capture });
        listeners.set(type, entries);
      }
    },
    removeEventListener(type, fn, options) {
      const entries = listeners.get(type);
      if (!entries) return;
      const capture = captureOf(options);
      const next = entries.filter((entry) => !(entry.fn === fn && entry.capture === capture));
      if (next.length === 0) {
        listeners.delete(type);
      } else {
        listeners.set(type, next);
      }
    },
    dispatch(type, extra = {}) {
      let defaultPrevented = false;
      let immediateStopped = false;
      const event = {
        type,
        preventDefault() {
          defaultPrevented = true;
        },
        stopImmediatePropagation() {
          immediateStopped = true;
        },
        ...extra,
      };
      const entries = [...(listeners.get(type) ?? [])];
      for (const entry of entries) {
        entry.fn(event);
        if (immediateStopped) break;
      }
      return { defaultPrevented, immediateStopped };
    },
  };
}

test("consumeOpeningTapClick suppresses one trailing click across quick and slow touch skips", async (t) => {
  const { consumeOpeningTapClick } = await import("../src/lib/opening-screen.ts");
  t.mock.timers.enable({ apis: ["setTimeout"] });

  const target = createMockEventTarget();
  consumeOpeningTapClick({ type: "pointerdown", clientX: 48, clientY: 780 }, target);
  assert.ok(target.activeListenerCount() > 0);
  for (const call of target.addCalls) {
    if (["pointerdown", "touchstart", "pointermove", "touchmove"].includes(call.type)) {
      assert.equal(call.options?.passive, true);
    }
  }

  // Paired touchstart arrives right after pointerdown and must not disarm the guard.
  target.dispatch("touchstart", { touches: [{ clientX: 48, clientY: 780 }] });
  assert.ok(target.activeListenerCount() > 0);

  // Slow hold scenario: even after time advances past the 180 ms overlay fade, touchend + click remain guarded.
  t.mock.timers.tick(250);
  target.dispatch("pointerup", { clientX: 48, clientY: 780 });
  target.dispatch("touchend", { changedTouches: [{ clientX: 48, clientY: 780 }] });

  const firstClick = target.dispatch("click");
  assert.equal(firstClick.defaultPrevented, true);
  assert.equal(firstClick.immediateStopped, true);
  assert.equal(target.activeListenerCount(), 0);

  // Subsequent intentional click passes through untouched.
  const secondClick = target.dispatch("click");
  assert.equal(secondClick.defaultPrevented, false);
  assert.equal(secondClick.immediateStopped, false);
});

test("consumeOpeningTapClick disarms on swipe movement, new taps after release, cancel/keydown, and timers", async (t) => {
  const { consumeOpeningTapClick } = await import("../src/lib/opening-screen.ts");
  t.mock.timers.enable({ apis: ["setTimeout"] });

  // 1. Movement > 10 px (swipe) disarms cleanly.
  const swipeTarget = createMockEventTarget();
  consumeOpeningTapClick({ type: "touchstart", touches: [{ clientX: 100, clientY: 300 }] }, swipeTarget);
  swipeTarget.dispatch("touchmove", { touches: [{ clientX: 100, clientY: 285 }] });
  assert.equal(swipeTarget.activeListenerCount(), 0);
  assert.equal(swipeTarget.dispatch("click").defaultPrevented, false);

  // 2. Second tap after pointerup without a click disarms so the next click works.
  const secondTapTarget = createMockEventTarget();
  consumeOpeningTapClick({ type: "pointerdown", clientX: 48, clientY: 780 }, secondTapTarget);
  secondTapTarget.dispatch("pointerup", { clientX: 48, clientY: 780 });
  secondTapTarget.dispatch("pointerdown", { clientX: 48, clientY: 780 });
  assert.equal(secondTapTarget.activeListenerCount(), 0);
  assert.equal(secondTapTarget.dispatch("click").defaultPrevented, false);

  // 3. pointercancel and keydown disarm immediately.
  for (const eventType of ["pointercancel", "touchcancel", "keydown"]) {
    const cancelTarget = createMockEventTarget();
    consumeOpeningTapClick({ type: "pointerdown", clientX: 10, clientY: 10 }, cancelTarget);
    cancelTarget.dispatch(eventType);
    assert.equal(cancelTarget.activeListenerCount(), 0, eventType);
  }

  // 4. Post-release 450 ms timer and 2000 ms safety cap prevent listener leaks.
  const releaseTimerTarget = createMockEventTarget();
  consumeOpeningTapClick({ type: "pointerdown", clientX: 10, clientY: 10 }, releaseTimerTarget);
  releaseTimerTarget.dispatch("pointerup", { clientX: 10, clientY: 10 });
  t.mock.timers.tick(450);
  assert.equal(releaseTimerTarget.activeListenerCount(), 0);

  const maxTimerTarget = createMockEventTarget();
  consumeOpeningTapClick({ type: "pointerdown", clientX: 10, clientY: 10 }, maxTimerTarget);
  t.mock.timers.tick(2000);
  assert.equal(maxTimerTarget.activeListenerCount(), 0);
});
