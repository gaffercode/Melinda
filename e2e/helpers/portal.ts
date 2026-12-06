import { expect, type Page, type Request, type Response } from "@playwright/test";

export const DEFAULT_PII_TOKENS: readonly string[] = [
  "Pengunjung Uji",
  "080000000000",
  "628000000000",
  "081200000000",
  "6281200000000",
  "Ny. S",
  "Petugas Uji",
  "Simulasi QA tanpa pengiriman",
];

export interface BrowserGuardOptions {
  baseURL: string;
  allowedExternalHosts?: readonly string[];
  allowedSameOriginPostPaths?: readonly string[];
  piiTokens?: readonly string[];
}

export interface BrowserGuards {
  readonly pageErrors: string[];
  readonly consoleErrors: string[];
  readonly requestFailures: string[];
  readonly httpErrors: string[];
  readonly blockedExternalRequests: string[];
  readonly unexpectedMutations: string[];
  readonly piiLeaks: string[];
  assertCleanGuards: () => void;
}

/**
 * Init script for tests that are not about the homepage opening. While the opening plays, a tap
 * skips it and its click is swallowed by design, so a test that clicks right after `load` on a
 * slow runner would lose that click. Pass to `page.addInitScript` before `goto`.
 */
export const skipOpening = () => {
  try {
    sessionStorage.setItem("melindasite-opening-seen", "1");
  } catch {}
};

export function requireBaseURL(baseURL: string | undefined): string {
  if (!baseURL) {
    throw new Error("Playwright baseURL is required for E2E tests.");
  }
  return baseURL;
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function expandDecodedVariants(value: string): string[] {
  if (!value) return [];
  const variants = new Set<string>();
  const addVariant = (text: string) => {
    if (!text) return;
    variants.add(text);
    const collapsed = text.replace(/\s+/g, " ");
    if (collapsed !== text) {
      variants.add(collapsed);
    }
  };

  addVariant(value);

  const decodedOnce = safeDecode(value);
  addVariant(decodedOnce);

  const plusAsSpace = value.replace(/\+/g, " ");
  addVariant(plusAsSpace);
  const plusDecoded = safeDecode(plusAsSpace);
  addVariant(plusDecoded);

  const decodedTwice = safeDecode(decodedOnce);
  addVariant(decodedTwice);

  const decodedOncePlus = safeDecode(decodedOnce.replace(/\+/g, " "));
  addVariant(decodedOncePlus);

  const plusDecodedTwice = safeDecode(plusDecoded.replace(/\+/g, " "));
  addVariant(plusDecodedTwice);

  return Array.from(variants);
}

export function collectRequestPiiHaystack(
  rawUrl: string,
  parsed: URL,
  postData: string,
  headers: Record<string, string> = {},
): string {
  const segments: string[] = [];

  const pushVariants = (value: string) => {
    if (!value) return;
    segments.push(...expandDecodedVariants(value));
  };

  pushVariants(rawUrl);
  pushVariants(parsed.pathname);
  for (const pathPart of parsed.pathname.split("/")) {
    pushVariants(pathPart);
  }

  pushVariants(parsed.search);
  for (const [key, value] of parsed.searchParams.entries()) {
    pushVariants(key);
    pushVariants(value);
  }

  pushVariants(parsed.hash);

  if (postData) {
    pushVariants(postData);
    if (postData.includes("=")) {
      for (const [key, value] of new URLSearchParams(postData).entries()) {
        pushVariants(key);
        pushVariants(value);
      }
    }
  }

  for (const value of Object.values(headers)) {
    pushVariants(value);
  }

  return segments.join("\n").toLowerCase();
}

export async function attachBrowserGuards(
  page: Page,
  options: BrowserGuardOptions,
): Promise<BrowserGuards> {
  const baseOrigin = new URL(options.baseURL).origin;
  const allowedHosts = new Set(
    (options.allowedExternalHosts ?? []).map((host) => host.toLowerCase()),
  );
  const allowedPostPaths = new Set(options.allowedSameOriginPostPaths ?? []);
  const piiTokens = (options.piiTokens ?? DEFAULT_PII_TOKENS)
    .map((token) => token.trim())
    .filter((token) => token.length > 0);

  const pageErrors: string[] = [];
  const consoleErrors: string[] = [];
  const requestFailures: string[] = [];
  const httpErrors: string[] = [];
  const blockedExternalRequests: string[] = [];
  const unexpectedMutations: string[] = [];
  const piiLeaks: string[] = [];

  const inspectedRequests = new WeakSet<Request>();
  const seenBlocked = new Set<string>();
  const seenMutations = new Set<string>();
  const seenPiiLeaks = new Set<string>();

  const pushUnique = (target: string[], seen: Set<string>, entry: string) => {
    if (!seen.has(entry)) {
      seen.add(entry);
      target.push(entry);
    }
  };

  const inspectUrlPayload = (optionsArg: {
    rawUrl: string;
    parsed: URL;
    method: string;
    postData: string;
    headers: Record<string, string>;
  }): { isSameOrigin: boolean; isAllowedExternal: boolean } => {
    const isSameOrigin = optionsArg.parsed.origin === baseOrigin;
    const isAllowedExternal =
      !isSameOrigin && allowedHosts.has(optionsArg.parsed.hostname.toLowerCase());
    const isAllowedPost =
      optionsArg.method === "POST" &&
      isSameOrigin &&
      allowedPostPaths.has(optionsArg.parsed.pathname);

    if (
      optionsArg.method !== "GET" &&
      optionsArg.method !== "HEAD" &&
      optionsArg.method !== "OPTIONS" &&
      !isAllowedPost
    ) {
      pushUnique(
        unexpectedMutations,
        seenMutations,
        `${optionsArg.method} ${optionsArg.rawUrl}`,
      );
    }

    const haystack = collectRequestPiiHaystack(
      optionsArg.rawUrl,
      optionsArg.parsed,
      optionsArg.postData,
      optionsArg.headers,
    );
    for (const token of piiTokens) {
      const normalizedToken = token.replace(/\s+/g, " ").toLowerCase();
      if (haystack.includes(normalizedToken)) {
        pushUnique(
          piiLeaks,
          seenPiiLeaks,
          `Token "${token}" detected in ${optionsArg.method} ${optionsArg.rawUrl}`,
        );
      }
    }

    if (!isSameOrigin && !isAllowedExternal) {
      pushUnique(
        blockedExternalRequests,
        seenBlocked,
        `${optionsArg.method} ${optionsArg.rawUrl}`,
      );
    }

    return { isSameOrigin, isAllowedExternal };
  };

  const inspectRequest = (request: Request): { isSameOrigin: boolean; isAllowedExternal: boolean } => {
    const rawUrl = request.url();
    let parsed: URL;
    try {
      parsed = new URL(rawUrl);
    } catch {
      return { isSameOrigin: true, isAllowedExternal: false };
    }

    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return { isSameOrigin: true, isAllowedExternal: false };
    }

    const method = request.method().toUpperCase();
    if (inspectedRequests.has(request)) {
      const isSameOrigin = parsed.origin === baseOrigin;
      const isAllowedExternal = !isSameOrigin && allowedHosts.has(parsed.hostname.toLowerCase());
      return { isSameOrigin, isAllowedExternal };
    }
    inspectedRequests.add(request);

    const postData = request.postData() ?? "";
    const headers = typeof request.headers === "function" ? request.headers() : {};
    return inspectUrlPayload({ rawUrl, parsed, method, postData, headers });
  };

  page.on("pageerror", (error: Error) => {
    pageErrors.push(error.message);
  });

  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleErrors.push(message.text());
    }
  });

  page.on("request", (request: Request) => {
    inspectRequest(request);
  });

  page.on("requestfailed", (request: Request) => {
    const failureText = request.failure()?.errorText ?? "failed";
    if (failureText === "net::ERR_ABORTED" && request.method().toUpperCase() === "GET") {
      try {
        const parsed = new URL(request.url());
        if (parsed.origin === baseOrigin && parsed.searchParams.has("_rsc")) {
          return;
        }
      } catch {
        // Fall through and record unparseable failed URL
      }
    }
    requestFailures.push(`${request.method()} ${request.url()} (${failureText})`);
  });

  page.on("response", (response: Response) => {
    let parsed: URL;
    try {
      parsed = new URL(response.url());
    } catch {
      return;
    }

    const status = response.status();
    if (status >= 300 && status < 400) {
      const responseHeaders = typeof response.headers === "function" ? response.headers() : {};
      const location = responseHeaders.location ?? responseHeaders.Location;
      if (location) {
        try {
          const redirectUrl = new URL(location, response.url());
          if (redirectUrl.protocol === "http:" || redirectUrl.protocol === "https:") {
            const origMethod = response.request().method().toUpperCase();
            const followMethod = status === 307 || status === 308 ? origMethod : "GET";
            inspectUrlPayload({
              rawUrl: redirectUrl.toString(),
              parsed: redirectUrl,
              method: followMethod,
              postData: "",
              headers: {},
            });
          }
        } catch {
          // Ignore unparseable redirect location header
        }
      }
    }

    if (parsed.origin === baseOrigin && status >= 400) {
      httpErrors.push(`${status} ${response.request().method()} ${response.url()}`);
    }
  });

  await page.route("**/*", async (route) => {
    const request = route.request();
    const { isSameOrigin, isAllowedExternal } = inspectRequest(request);

    if (!isSameOrigin && !isAllowedExternal) {
      await route.abort("blockedbyclient");
      return;
    }

    await route.continue();
  });

  const guards: BrowserGuards = {
    pageErrors,
    consoleErrors,
    requestFailures,
    httpErrors,
    blockedExternalRequests,
    unexpectedMutations,
    piiLeaks,
    assertCleanGuards: () => assertCleanGuards(guards),
  };

  return guards;
}

export function assertCleanGuards(guards: BrowserGuards): void {
  expect(guards.pageErrors, "Unexpected uncaught page errors").toEqual([]);
  expect(guards.consoleErrors, "Unexpected console.error messages").toEqual([]);
  expect(guards.httpErrors, "Unexpected same-origin HTTP >= 400 responses").toEqual([]);
  expect(guards.blockedExternalRequests, "Unexpected outbound external requests").toEqual([]);
  expect(guards.unexpectedMutations, "Unexpected non-GET outbound mutations").toEqual([]);
  expect(guards.piiLeaks, "Unexpected PII token transmitted over network").toEqual([]);
  expect(guards.requestFailures, "Unexpected failed network requests").toEqual([]);
}

interface ImageAuditReport {
  checkedCount: number;
  broken: Array<{ src: string; complete: boolean; naturalWidth: number }>;
}

export async function assertVisibleImagesLoaded(page: Page): Promise<void> {
  await expect
    .poll(
      async (): Promise<ImageAuditReport> =>
        page.evaluate((): ImageAuditReport => {
          const images = Array.from(document.querySelectorAll("img"));
          const broken: Array<{ src: string; complete: boolean; naturalWidth: number }> = [];
          let checkedCount = 0;

          for (const img of images) {
            if (img.closest("[inert], dialog:not([open])")) continue;
            const style = window.getComputedStyle(img);
            if (
              style.display === "none" ||
              style.visibility === "hidden" ||
              Number(style.opacity) === 0
            ) {
              continue;
            }
            const rect = img.getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) continue;

            const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
            const isLazy = img.loading === "lazy";
            if (isLazy && !isInViewport) continue;

            checkedCount += 1;
            if (!img.complete || img.naturalWidth <= 0) {
              broken.push({
                src: img.currentSrc || img.getAttribute("src") || "(missing-src)",
                complete: img.complete,
                naturalWidth: img.naturalWidth,
              });
            }
          }

          return { checkedCount, broken };
        }),
      {
        timeout: 8000,
        message: "Expected all visible non-lazy or in-viewport images to finish loading cleanly",
      },
    )
    .toEqual(
      expect.objectContaining({
        broken: [],
      }),
    );

  const count = await page.evaluate(() => document.querySelectorAll("img").length);
  expect(count, "Expected page to render at least one image").toBeGreaterThan(0);
}

export interface HorizontalBounds {
  left: number;
  right: number;
}

export interface ClippingAncestorSnapshot {
  tag: string;
  id: string;
  className: string;
  overflowX: string;
  clipLeft: number;
  clipRight: number;
  outerLeft: number;
  outerRight: number;
  scrollWidth: number;
  clientWidth: number;
  scrollLeft: number;
}

export interface HorizontalClipEvaluation {
  clipped: boolean;
  reason: "viewport" | "ancestor" | null;
  targetLeft: number;
  targetRight: number;
  boundLeft: number;
  boundRight: number;
  clippedBy?: string;
}

function describeAncestor(ancestor: ClippingAncestorSnapshot): string {
  const idPart = ancestor.id ? `#${ancestor.id}` : "";
  const classPart = ancestor.className
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((cls) => `.${cls}`)
    .join("");
  return `${ancestor.tag}${idPart}${classPart} (overflow-x: ${ancestor.overflowX})`;
}

export function evaluateHorizontalClipping(
  controlBounds: HorizontalBounds,
  ancestors: readonly ClippingAncestorSnapshot[],
  viewportWidth: number,
  tolerance = 1,
): HorizontalClipEvaluation {
  let target: HorizontalBounds = {
    left: controlBounds.left,
    right: controlBounds.right,
  };

  for (const ancestor of ancestors) {
    const overflowX = ancestor.overflowX.toLowerCase();

    if (overflowX === "hidden" || overflowX === "clip") {
      if (target.left < ancestor.clipLeft - tolerance || target.right > ancestor.clipRight + tolerance) {
        return {
          clipped: true,
          reason: "ancestor",
          targetLeft: target.left,
          targetRight: target.right,
          boundLeft: ancestor.clipLeft,
          boundRight: ancestor.clipRight,
          clippedBy: describeAncestor(ancestor),
        };
      }
      continue;
    }

    if (overflowX === "auto" || overflowX === "scroll") {
      const canScrollHorizontally = ancestor.scrollWidth > ancestor.clientWidth + tolerance;
      if (canScrollHorizontally) {
        if (ancestor.scrollLeft <= tolerance && target.left < ancestor.clipLeft - tolerance) {
          return {
            clipped: true,
            reason: "ancestor",
            targetLeft: target.left,
            targetRight: target.right,
            boundLeft: ancestor.clipLeft,
            boundRight: ancestor.clipRight,
            clippedBy: describeAncestor(ancestor),
          };
        }
        target = {
          left: ancestor.outerLeft,
          right: ancestor.outerRight,
        };
        continue;
      }

      if (target.left < ancestor.clipLeft - tolerance || target.right > ancestor.clipRight + tolerance) {
        return {
          clipped: true,
          reason: "ancestor",
          targetLeft: target.left,
          targetRight: target.right,
          boundLeft: ancestor.clipLeft,
          boundRight: ancestor.clipRight,
          clippedBy: describeAncestor(ancestor),
        };
      }
    }
  }

  if (target.left < -tolerance || target.right > viewportWidth + tolerance) {
    return {
      clipped: true,
      reason: "viewport",
      targetLeft: target.left,
      targetRight: target.right,
      boundLeft: 0,
      boundRight: viewportWidth,
    };
  }

  return {
    clipped: false,
    reason: null,
    targetLeft: target.left,
    targetRight: target.right,
    boundLeft: 0,
    boundRight: viewportWidth,
  };
}

interface RawControlReflowSnapshot {
  tag: string;
  label: string;
  bounds: HorizontalBounds;
  ancestors: ClippingAncestorSnapshot[];
}

interface RawReflowAuditSnapshot {
  scrollWidth: number;
  innerWidth: number;
  controls: RawControlReflowSnapshot[];
}

export interface ReflowControlViolation {
  tag: string;
  label: string;
  reason: "viewport" | "ancestor";
  left: number;
  right: number;
  boundLeft: number;
  boundRight: number;
  clippedBy?: string;
}

export interface ReflowAuditResult {
  scrollWidth: number;
  innerWidth: number;
  viewportWidth: number;
  overflowingControls: ReflowControlViolation[];
}

export async function audit320ReflowOnPage(
  page: Page,
  expectedViewportWidth?: number,
): Promise<ReflowAuditResult> {
  const targetViewportWidth = expectedViewportWidth ?? page.viewportSize()?.width ?? 320;
  const snapshot = await page.evaluate((targetWidth: number): RawReflowAuditSnapshot => {
    const scrollWidth = document.documentElement.scrollWidth;
    const innerWidth = window.innerWidth;
    const selector =
      'a[href], button, input, select, textarea, summary, [role="tab"], [role="button"]';
    const containers = Array.from(document.querySelectorAll("header, main"));
    const controlsSnapshot: RawControlReflowSnapshot[] = [];

    const createsFixedContainingBlock = (style: CSSStyleDeclaration): boolean => {
      if (style.transform && style.transform !== "none") return true;
      if (style.perspective && style.perspective !== "none") return true;
      if (style.filter && style.filter !== "none") return true;
      const backdropFilter = (style as CSSStyleDeclaration & { backdropFilter?: string })
        .backdropFilter;
      if (backdropFilter && backdropFilter !== "none") return true;
      if (style.contain && /\b(paint|layout|strict|content)\b/.test(style.contain)) return true;
      if (
        style.willChange &&
        /\b(transform|perspective|filter|backdrop-filter)\b/.test(style.willChange)
      ) {
        return true;
      }
      return false;
    };

    const getNextContainingAncestor = (element: Element): Element | null => {
      const style = window.getComputedStyle(element);
      if (style.position === "fixed") {
        let parent = element.parentElement;
        while (parent) {
          if (createsFixedContainingBlock(window.getComputedStyle(parent))) {
            return parent;
          }
          parent = parent.parentElement;
        }
        return null;
      }

      if (style.position === "absolute") {
        let parent = element.parentElement;
        while (parent && parent !== document.documentElement) {
          const parentStyle = window.getComputedStyle(parent);
          if (parentStyle.position !== "static" || createsFixedContainingBlock(parentStyle)) {
            return parent;
          }
          parent = parent.parentElement;
        }
        return document.documentElement;
      }

      return element.parentElement;
    };

    const collectAncestors = (control: Element): ClippingAncestorSnapshot[] => {
      const ancestors: ClippingAncestorSnapshot[] = [];
      let current = getNextContainingAncestor(control);

      while (current) {
        const style = window.getComputedStyle(current);
        const paintsClip = Boolean(
          style.contain && /\b(paint|strict|content)\b/.test(style.contain),
        );
        const overflowX = style.overflowX === "visible" && paintsClip ? "clip" : style.overflowX;
        if (
          overflowX === "hidden" ||
          overflowX === "clip" ||
          overflowX === "auto" ||
          overflowX === "scroll"
        ) {
          const isRoot = current === document.documentElement;
          const rect = current.getBoundingClientRect();
          const borderLeft = Number.parseFloat(style.borderLeftWidth) || 0;
          const borderRight = Number.parseFloat(style.borderRightWidth) || 0;
          const clipLeft = isRoot ? 0 : rect.left + borderLeft;
          const clipRight = isRoot ? targetWidth : rect.right - borderRight;
          const outerLeft = isRoot ? 0 : rect.left;
          const outerRight = isRoot ? targetWidth : rect.right;

          ancestors.push({
            tag: current.tagName.toLowerCase(),
            id: current.id || "",
            className: typeof current.className === "string" ? current.className : "",
            overflowX,
            clipLeft,
            clipRight,
            outerLeft,
            outerRight,
            scrollWidth: current.scrollWidth,
            clientWidth: current.clientWidth,
            scrollLeft: current.scrollLeft,
          });
        }

        if (current === document.documentElement) break;
        current = getNextContainingAncestor(current);
      }

      return ancestors;
    };

    for (const container of containers) {
      const controls = Array.from(container.querySelectorAll(selector));
      for (const control of controls) {
        if (control.closest("[inert], [aria-hidden='true'], dialog:not([open]), .sr-only")) {
          continue;
        }
        if (control.classList.contains("skip-link")) {
          continue;
        }

        const style = window.getComputedStyle(control);
        if (
          style.display === "none" ||
          style.visibility === "hidden" ||
          Number(style.opacity) === 0
        ) {
          continue;
        }

        const rect = control.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) continue;

        const label = (
          control.getAttribute("aria-label") ||
          control.textContent ||
          control.getAttribute("id") ||
          control.tagName
        )
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 60);

        controlsSnapshot.push({
          tag: control.tagName.toLowerCase(),
          label,
          bounds: { left: rect.left, right: rect.right },
          ancestors: collectAncestors(control),
        });
      }
    }

    return { scrollWidth, innerWidth, controls: controlsSnapshot };
  }, targetViewportWidth);

  const overflowingControls: ReflowControlViolation[] = [];
  for (const control of snapshot.controls) {
    const evaluation = evaluateHorizontalClipping(
      control.bounds,
      control.ancestors,
      targetViewportWidth,
    );
    if (evaluation.clipped && evaluation.reason) {
      overflowingControls.push({
        tag: control.tag,
        label: control.label,
        reason: evaluation.reason,
        left: Math.round(evaluation.targetLeft),
        right: Math.round(evaluation.targetRight),
        boundLeft: Math.round(evaluation.boundLeft),
        boundRight: Math.round(evaluation.boundRight),
        ...(evaluation.clippedBy ? { clippedBy: evaluation.clippedBy } : {}),
      });
    }
  }

  return {
    scrollWidth: snapshot.scrollWidth,
    innerWidth: snapshot.innerWidth,
    viewportWidth: targetViewportWidth,
    overflowingControls,
  };
}

export async function assertNo320Reflow(page: Page, routePath: string): Promise<void> {
  const previousViewport = page.viewportSize() ?? { width: 390, height: 844 };
  await page.setViewportSize({ width: 320, height: 844 });

  try {
    const response = await page.goto(routePath, { waitUntil: "load" });
    expect(response?.status(), `Expected 200 status for ${routePath}`).toBe(200);

    await page.evaluate(async () => {
      if (document.fonts) {
        await document.fonts.ready;
      }
    });

    const report = await audit320ReflowOnPage(page, 320);

    expect(
      report.innerWidth,
      `Expected 320px viewport innerWidth to stay <= 320 on ${routePath} (scrollWidth=${report.scrollWidth}, innerWidth=${report.innerWidth})`,
    ).toBeLessThanOrEqual(320);
    expect(
      report.scrollWidth,
      `Horizontal document overflow at 320px on ${routePath} (scrollWidth=${report.scrollWidth}, viewportWidth=${report.viewportWidth})`,
    ).toBeLessThanOrEqual(320);
    expect(
      report.overflowingControls,
      `Interactive controls clipped or overflowing 320px viewport on ${routePath}`,
    ).toEqual([]);
  } finally {
    await page.setViewportSize(previousViewport);
  }
}
