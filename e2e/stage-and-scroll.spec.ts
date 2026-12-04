import { expect, type Page, test } from "@playwright/test";
import { assertCleanGuards, attachBrowserGuards, requireBaseURL } from "./helpers/portal";

// Follow-ups from gaffercode/Melinda#39: the stage boots on every viewport and survives a tier
// change, same-page hash links land on their target even mid-inertia, and no shader compiles
// mid-scroll after the stage booted at a pose that hides the orb.

const skipOpening = () => {
  try {
    sessionStorage.setItem("melindasite-opening-seen", "1");
  } catch {}
};

const hasWebGL2 = (page: Page) =>
  page.evaluate(() => document.createElement("canvas").getContext("webgl2") !== null);

const stageSnapshot = (page: Page) =>
  page.evaluate(() => {
    const canvases = document.querySelectorAll<HTMLCanvasElement>(".stage-root canvas");
    const gl = canvases[0]?.getContext("webgl2") ?? null;
    return {
      state: document.querySelector<HTMLElement>(".stage-root")?.dataset.state ?? "",
      canvases: canvases.length,
      live: gl !== null && !gl.isContextLost(),
    };
  });

const expectLiveStage = async (page: Page) => {
  await expect
    .poll(() => stageSnapshot(page), { timeout: 15_000 })
    .toEqual({ state: "ready", canvases: 1, live: true });
};

// Queue wheel input so Lenis is still easing when the next action runs.
const wheelThenAct = async (page: Page, notches: number, act: () => Promise<void>) => {
  await page.mouse.move(700, 450);
  for (let i = 0; i < notches; i++) await page.mouse.wheel(0, 120);
  await act();
};

test.describe("WebGL stage and smooth scroll", () => {
  test("the stage boots on a window route on every viewport, with one live canvas", async ({ page, baseURL }) => {
    const guards = await attachBrowserGuards(page, { baseURL: requireBaseURL(baseURL) });
    await page.goto("/tentang-kami", { waitUntil: "load" });
    test.skip(!(await hasWebGL2(page)), "no WebGL2 in this browser");
    await expectLiveStage(page);
    assertCleanGuards(guards);
  });

  test("@desktop-only a tier change rebuilds the stage on a fresh, live canvas", async ({ page, baseURL }) => {
    const guards = await attachBrowserGuards(page, { baseURL: requireBaseURL(baseURL) });
    await page.goto("/tentang-kami", { waitUntil: "load" });
    test.skip(!(await hasWebGL2(page)), "no WebGL2 in this browser");
    await expectLiveStage(page);
    await page.setViewportSize({ width: 900, height: 900 });
    await expectLiveStage(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await expectLiveStage(page);
    assertCleanGuards(guards);
  });

  test("@desktop-only a same-page hash link clicked during wheel inertia lands on its target", async ({
    page,
    baseURL,
  }) => {
    const guards = await attachBrowserGuards(page, { baseURL: requireBaseURL(baseURL) });
    const cue = page.locator('a[href="#sambutan"]').first();
    const landing = () => page.locator("#sambutan").evaluate((node) => node.getBoundingClientRect().top);

    // Reference: the same click from rest (the target sits below the header's scroll margin).
    await page.goto("/tentang-kami", { waitUntil: "load" });
    await cue.evaluate((link: HTMLAnchorElement) => link.click());
    await page.waitForTimeout(1500);
    const atRest = await landing();

    await page.goto("/tentang-kami", { waitUntil: "load" });
    await expect(cue).toBeVisible();
    await wheelThenAct(page, 3, () => cue.evaluate((link: HTMLAnchorElement) => link.click()));
    await page.waitForTimeout(1500);
    expect(Math.abs((await landing()) - atRest)).toBeLessThan(40);
    assertCleanGuards(guards);
  });

  test("@desktop-only the homepage scroll cue reaches the pinned stage, also during wheel inertia", async ({
    page,
    baseURL,
  }) => {
    const guards = await attachBrowserGuards(page, { baseURL: requireBaseURL(baseURL) });
    await page.addInitScript(skipOpening);
    const cueSelector = '[data-hero-scroll-cue] a[href="#counter-bar"]';
    const pastHero = () => page.evaluate(() => window.scrollY > window.innerHeight);

    await page.goto("/", { waitUntil: "load" });
    await page.locator(cueSelector).evaluate((link: HTMLAnchorElement) => link.click());
    await expect.poll(pastHero, { timeout: 5_000 }).toBe(true);

    await page.reload({ waitUntil: "load" });
    await page.evaluate(() => window.scrollTo(0, 0));
    await wheelThenAct(page, 2, () =>
      page.locator(cueSelector).evaluate((link: HTMLAnchorElement) => link.click()),
    );
    await expect.poll(pastHero, { timeout: 5_000 }).toBe(true);
    assertCleanGuards(guards);
  });

  test("@desktop-only no shader compiles mid-scroll after the stage booted inside the COE track", async ({
    page,
    baseURL,
  }) => {
    const guards = await attachBrowserGuards(page, { baseURL: requireBaseURL(baseURL) });
    await page.addInitScript(skipOpening);
    await page.addInitScript(() => {
      const links: number[] = [];
      (window as Window & { __links?: number[] }).__links = links;
      const original = WebGL2RenderingContext.prototype.linkProgram;
      WebGL2RenderingContext.prototype.linkProgram = function (program: WebGLProgram) {
        links.push(performance.now());
        return original.call(this, program);
      };
      // Boot at a pose that hides the orb: inside the COE track.
      document.addEventListener("DOMContentLoaded", () => {
        const coe = document.querySelector("#siloamCoes");
        if (coe) window.scrollTo(0, coe.getBoundingClientRect().top + window.scrollY + window.innerHeight * 0.6);
      });
    });
    await page.goto("/", { waitUntil: "load" });
    test.skip(!(await hasWebGL2(page)), "no WebGL2 in this browser");
    await expectLiveStage(page);

    const linksAtBoot = await page.evaluate(() => (window as Window & { __links?: number[] }).__links?.length ?? 0);
    const darkzoneBottom = await page
      .locator("#melindaDarkzone")
      .evaluate((node) => node.getBoundingClientRect().bottom + window.scrollY);
    await page.mouse.move(700, 450);
    for (let i = 0; i < 160; i++) {
      await page.mouse.wheel(0, 120);
      await page.waitForTimeout(30);
      if (await page.evaluate((bottom) => window.scrollY + window.innerHeight > bottom, darkzoneBottom)) break;
    }
    await page.waitForTimeout(1000);
    const linksAfter = await page.evaluate(() => (window as Window & { __links?: number[] }).__links?.length ?? 0);
    expect(linksAfter - linksAtBoot).toBe(0);
    assertCleanGuards(guards);
  });
});
