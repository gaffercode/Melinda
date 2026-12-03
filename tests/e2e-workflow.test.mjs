import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  attachBrowserGuards,
  DEFAULT_PII_TOKENS,
  evaluateHorizontalClipping,
} from "../e2e/helpers/portal.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const E2E_WORKFLOW_PATH = path.join(ROOT, ".github/workflows/e2e.yml");
const PLAYWRIGHT_CONFIG_PATH = path.join(ROOT, "playwright.config.ts");

test("GitHub Actions E2E workflow exists with pinned actions, LFS check, and zero secrets", () => {
  assert.ok(fs.existsSync(E2E_WORKFLOW_PATH), "Missing .github/workflows/e2e.yml");
  const workflow = fs.readFileSync(E2E_WORKFLOW_PATH, "utf8");

  for (const expected of [
    "actions/checkout@08c6903cd8c0fde910a37f88322edcfb5dd907a8",
    "pnpm/action-setup@73e46992e05b19abd31f2f3c20e0e7370d762115",
    "actions/setup-node@49933ea5288caeca8642d1e84afbd3f7d6820020",
    "actions/upload-artifact@ea165f8d65b6e75b540449e92b4886f43607fa02",
    "lfs: true",
    "persist-credentials: false",
    "contents: read",
    "playwright install --with-deps chromium",
    "pnpm run build",
    "pnpm run test:e2e",
  ]) {
    assert.ok(workflow.includes(expected), `E2E workflow missing required entry: ${expected}`);
  }

  assert.match(
    workflow,
    /node-version:\s*["']24\.18\.0["']/,
    "E2E workflow must pin node-version to 24.18.0",
  );

  for (const forbidden of [
    "MELINDAOS_NEWS_FEED_URL",
    "GOOGLE_PLACES_API_KEY",
    "secrets.",
  ]) {
    assert.equal(
      workflow.includes(forbidden),
      false,
      `E2E workflow must not reference ${forbidden}`,
    );
  }
});

test("Playwright config keeps desktop-chromium and mobile-chromium projects cleanly separated", () => {
  assert.ok(fs.existsSync(PLAYWRIGHT_CONFIG_PATH), "Missing playwright.config.ts");
  const config = fs.readFileSync(PLAYWRIGHT_CONFIG_PATH, "utf8");

  for (const expected of [
    'name: "desktop-chromium"',
    'name: "mobile-chromium"',
    "grepInvert: /@mobile-only/",
    "grepInvert: /@desktop-only/",
    "width: 1440, height: 900",
    "width: 390, height: 844",
    "hasTouch: true",
    "isMobile: true",
  ]) {
    assert.ok(config.includes(expected), `playwright.config.ts missing required entry: ${expected}`);
  }

  assert.equal(
    config.includes("--disable-webgl"),
    false,
    "playwright.config.ts must not pass --disable-webgl globally",
  );
});

async function createInMemoryRouteProbe(options = {}) {
  let routeHandler = null;
  const mockPage = {
    on() {},
    async route(_pattern, handler) {
      routeHandler = handler;
    },
  };

  const guards = await attachBrowserGuards(mockPage, {
    baseURL: "http://127.0.0.1:4350",
    ...options,
  });

  assert.ok(routeHandler, "attachBrowserGuards must register a route handler");

  async function dispatch({ url, method = "GET", postData = null, headers }) {
    let continued = false;
    let aborted = false;
    const request = {
      url: () => url,
      method: () => method,
      postData: () => postData,
      ...(headers ? { headers: () => headers } : {}),
    };
    const route = {
      request: () => request,
      async continue() {
        continued = true;
      },
      async abort() {
        aborted = true;
      },
    };
    await routeHandler(route);
    return { continued, aborted };
  }

  return { guards, dispatch };
}

test("attachBrowserGuards flags PII across form-encoded GET queries, URL paths, and standalone referral summary", async () => {
  assert.ok(
    DEFAULT_PII_TOKENS.some((token) =>
      "Simulasi QA tanpa pengiriman.".toLowerCase().includes(token.toLowerCase()),
    ),
    "DEFAULT_PII_TOKENS must cover the referral summary input from referral-and-a11y-smoke.spec.ts",
  );

  const leakCases = [
    {
      label: "form-encoded GET query patient name (+ space)",
      url: "http://127.0.0.1:4350/api/echo?patient=Pengunjung+Uji",
      method: "GET",
    },
    {
      label: "URL path patient name (%20 space)",
      url: "http://127.0.0.1:4350/api/patients/Pengunjung%20Uji",
      method: "GET",
    },
    {
      label: "URL path patient name (+ space)",
      url: "http://127.0.0.1:4350/api/patients/Pengunjung+Uji",
      method: "GET",
    },
    {
      label: "standalone referral summary in form-encoded GET query",
      url: "http://127.0.0.1:4350/api/referral?summary=Simulasi+QA+tanpa+pengiriman.",
      method: "GET",
    },
    {
      label: "standalone referral summary in URL path",
      url: "http://127.0.0.1:4350/api/referral/Simulasi%20QA%20tanpa%20pengiriman.",
      method: "GET",
    },
    {
      label: "double-encoded patient initial in GET query",
      url: "http://127.0.0.1:4350/api/referral?patient=Ny.%2520S",
      method: "GET",
    },
    {
      label: "form-encoded POST body referral summary",
      url: "http://127.0.0.1:4350/api/referral",
      method: "POST",
      postData: "summary=Simulasi+QA+tanpa+pengiriman.",
    },
  ];

  for (const testCase of leakCases) {
    const { guards, dispatch } = await createInMemoryRouteProbe();
    await dispatch(testCase);
    assert.ok(
      guards.piiLeaks.length > 0,
      `Expected PII leak flag for ${testCase.label} (${testCase.method} ${testCase.url})`,
    );
  }

  const { guards: cleanGuards, dispatch: dispatchClean } = await createInMemoryRouteProbe();
  const cleanResult = await dispatchClean({
    url: "http://127.0.0.1:4350/api/google-reviews",
    method: "GET",
  });
  assert.equal(cleanResult.continued, true);
  assert.deepEqual(cleanGuards.piiLeaks, []);
  assert.deepEqual(cleanGuards.unexpectedMutations, []);
  assert.deepEqual(cleanGuards.blockedExternalRequests, []);
});

test("evaluateHorizontalClipping catches controls clipped by overflow-x hidden/clip ancestors inside a 320px viewport", () => {
  const hiddenRightClip = evaluateHorizontalClipping(
    { left: 180, right: 310 },
    [
      {
        tag: "div",
        id: "card",
        className: "overflow-x-hidden",
        overflowX: "hidden",
        clipLeft: 16,
        clipRight: 256,
        outerLeft: 16,
        outerRight: 256,
        scrollWidth: 300,
        clientWidth: 240,
        scrollLeft: 0,
      },
    ],
    320,
  );
  assert.equal(hiddenRightClip.clipped, true);
  assert.equal(hiddenRightClip.reason, "ancestor");
  assert.match(hiddenRightClip.clippedBy ?? "", /overflow-x: hidden/);

  const clipLeft = evaluateHorizontalClipping(
    { left: 8, right: 120 },
    [
      {
        tag: "section",
        id: "",
        className: "overflow-x-clip",
        overflowX: "clip",
        clipLeft: 24,
        clipRight: 300,
        outerLeft: 24,
        outerRight: 300,
        scrollWidth: 276,
        clientWidth: 276,
        scrollLeft: 0,
      },
    ],
    320,
  );
  assert.equal(clipLeft.clipped, true);
  assert.equal(clipLeft.reason, "ancestor");

  const validScroller = evaluateHorizontalClipping(
    { left: 260, right: 410 },
    [
      {
        tag: "div",
        id: "tabs",
        className: "overflow-x-auto",
        overflowX: "auto",
        clipLeft: 0,
        clipRight: 320,
        outerLeft: 0,
        outerRight: 320,
        scrollWidth: 520,
        clientWidth: 320,
        scrollLeft: 0,
      },
    ],
    320,
  );
  assert.equal(validScroller.clipped, false);

  const scrollerClippedByOuterHidden = evaluateHorizontalClipping(
    { left: 100, right: 380 },
    [
      {
        tag: "div",
        id: "tabs",
        className: "overflow-x-auto",
        overflowX: "auto",
        clipLeft: 16,
        clipRight: 300,
        outerLeft: 16,
        outerRight: 300,
        scrollWidth: 500,
        clientWidth: 284,
        scrollLeft: 0,
      },
      {
        tag: "div",
        id: "outer",
        className: "overflow-x-hidden",
        overflowX: "hidden",
        clipLeft: 16,
        clipRight: 240,
        outerLeft: 16,
        outerRight: 240,
        scrollWidth: 284,
        clientWidth: 224,
        scrollLeft: 0,
      },
    ],
    320,
  );
  assert.equal(scrollerClippedByOuterHidden.clipped, true);
  assert.equal(scrollerClippedByOuterHidden.reason, "ancestor");

  const innerHiddenInsideScroller = evaluateHorizontalClipping(
    { left: 120, right: 260 },
    [
      {
        tag: "div",
        id: "inner",
        className: "overflow-x-hidden",
        overflowX: "hidden",
        clipLeft: 16,
        clipRight: 200,
        outerLeft: 16,
        outerRight: 200,
        scrollWidth: 260,
        clientWidth: 184,
        scrollLeft: 0,
      },
      {
        tag: "div",
        id: "outer-scroll",
        className: "overflow-x-auto",
        overflowX: "auto",
        clipLeft: 0,
        clipRight: 320,
        outerLeft: 0,
        outerRight: 320,
        scrollWidth: 420,
        clientWidth: 320,
        scrollLeft: 0,
      },
    ],
    320,
  );
  assert.equal(innerHiddenInsideScroller.clipped, true);
  assert.equal(innerHiddenInsideScroller.reason, "ancestor");

  const viewportOverflow = evaluateHorizontalClipping({ left: 260, right: 340 }, [], 320);
  assert.equal(viewportOverflow.clipped, true);
  assert.equal(viewportOverflow.reason, "viewport");
});

test("attachBrowserGuards ignores cancelled same-origin _rsc prefetches while flagging real request failures", async () => {
  const listeners = new Map();
  const mockPage = {
    on(event, handler) {
      listeners.set(event, handler);
    },
    async route() {},
  };

  const guards = await attachBrowserGuards(mockPage, { baseURL: "http://127.0.0.1:4350" });
  const onRequestFailed = listeners.get("requestfailed");
  assert.equal(typeof onRequestFailed, "function", "Expected requestfailed listener to be registered");

  onRequestFailed({
    url: () => "http://127.0.0.1:4350/cari-dokter?_rsc=1Kjxkqbv7SgcWyS9",
    method: () => "GET",
    failure: () => ({ errorText: "net::ERR_ABORTED" }),
  });
  assert.deepEqual(
    guards.requestFailures,
    [],
    "Same-origin aborted Next.js _rsc prefetch must be ignored",
  );

  onRequestFailed({
    url: () => "http://127.0.0.1:4350/media/hero.webp",
    method: () => "GET",
    failure: () => ({ errorText: "net::ERR_ABORTED" }),
  });
  onRequestFailed({
    url: () => "https://example.com/cari-dokter?_rsc=1Kjxkqbv7SgcWyS9",
    method: () => "GET",
    failure: () => ({ errorText: "net::ERR_ABORTED" }),
  });
  onRequestFailed({
    url: () => "http://127.0.0.1:4350/cari-dokter?_rsc=1Kjxkqbv7SgcWyS9",
    method: () => "GET",
    failure: () => ({ errorText: "net::ERR_CONNECTION_REFUSED" }),
  });

  assert.equal(
    guards.requestFailures.length,
    3,
    `Expected all non-prefetch or non-aborted failures to remain recorded, got ${JSON.stringify(guards.requestFailures)}`,
  );
});
