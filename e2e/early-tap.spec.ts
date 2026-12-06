import { expect, type Page, test } from "@playwright/test";
import { assertCleanGuards, attachBrowserGuards, requireBaseURL } from "./helpers/portal";

// On a slow phone the page paints well before React hydrates (measured on CI: up to ~2 s after
// `load`). A tap on an admission button in that window must still open its dialog.

// Hold the JS chunks back so the tap lands before React has attached any listener.
const delayScripts = async (page: Page) => {
  await page.route("**/_next/static/chunks/**/*.js", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 2500));
    await route.fallback();
  });
};

const reactListening = (page: Page) =>
  page.evaluate(() => Object.keys(document).some((key) => key.startsWith("__reactContainer")));

test.describe("Taps before hydration", () => {
  test("a tap on Chat Admission before hydration opens the dialog once React is ready", async ({
    page,
    baseURL,
  }) => {
    const guards = await attachBrowserGuards(page, { baseURL: requireBaseURL(baseURL) });
    await delayScripts(page);
    await page.goto("/tentang-kami", { waitUntil: "domcontentloaded" });

    await page.getByRole("button", { name: "Chat Admission", exact: true }).click();
    expect(await reactListening(page)).toBe(false);

    await expect(page.getByRole("dialog", { name: "Ada yang Bisa Kami Bantu?" })).toBeVisible({ timeout: 15_000 });
    assertCleanGuards(guards);
  });

  test("a tap on the Living 3D Melinda launcher before hydration opens #melinda-chat once React is ready", async ({
    page,
    baseURL,
  }) => {
    const guards = await attachBrowserGuards(page, { baseURL: requireBaseURL(baseURL) });
    await delayScripts(page);
    await page.goto("/tentang-kami", { waitUntil: "domcontentloaded" });

    await page.locator("[data-melinda-chat-launcher]").click();
    expect(await reactListening(page)).toBe(false);

    await expect(page.locator("#melinda-chat")).toBeVisible({ timeout: 15_000 });
    assertCleanGuards(guards);
  });

  test("@desktop-only a tap on Daftar Online before hydration opens the registration dialog", async ({
    page,
    baseURL,
  }) => {
    const guards = await attachBrowserGuards(page, { baseURL: requireBaseURL(baseURL) });
    await delayScripts(page);
    await page.goto("/tentang-kami", { waitUntil: "domcontentloaded" });

    await page.getByRole("button", { name: "Daftar Online", exact: true }).click();
    expect(await reactListening(page)).toBe(false);

    await expect(page.getByRole("dialog", { name: "Pendaftaran & Konfirmasi Antrean" })).toBeVisible({
      timeout: 15_000,
    });
    assertCleanGuards(guards);
  });

  test("@desktop-only a tap on Konsultasi & IGD before hydration opens the Chat Admission dialog", async ({
    page,
    baseURL,
  }) => {
    const guards = await attachBrowserGuards(page, { baseURL: requireBaseURL(baseURL) });
    await delayScripts(page);
    await page.goto("/tentang-kami", { waitUntil: "domcontentloaded" });

    await page.locator("header").getByRole("button", { name: "Konsultasi & IGD" }).click();
    expect(await reactListening(page)).toBe(false);

    await expect(page.getByRole("dialog", { name: "Ada yang Bisa Kami Bantu?" })).toBeVisible({ timeout: 15_000 });
    assertCleanGuards(guards);
  });

  test("a tap under the homepage opening curtain is not replayed as an admission tap", async ({
    page,
    baseURL,
  }) => {
    const guards = await attachBrowserGuards(page, { baseURL: requireBaseURL(baseURL) });
    await delayScripts(page);
    await page.goto("/", { waitUntil: "domcontentloaded" });

    // The curtain hides the page but lets taps through; the visitor cannot aim at the button.
    expect(await page.evaluate(() => document.documentElement.dataset.opening)).toBe("active");
    await page.getByRole("button", { name: "Chat Admission", exact: true }).click();
    expect(await reactListening(page)).toBe(false);

    // The overlay mounts in the hydration commit, the same commit that runs the replay. Wait for
    // it to appear and play out, so a wrongly kept tap would have opened the dialog by then.
    await expect(page.locator("[data-home-opening]")).toHaveCount(1, { timeout: 15_000 });
    await expect(page.locator("[data-home-opening]")).toHaveCount(0, { timeout: 15_000 });
    await expect(page.getByRole("dialog", { name: "Ada yang Bisa Kami Bantu?" })).toBeHidden();
    assertCleanGuards(guards);
  });

  test("a tap elsewhere after an early admission tap cancels its replay", async ({ page, baseURL }) => {
    const guards = await attachBrowserGuards(page, { baseURL: requireBaseURL(baseURL) });
    await delayScripts(page);
    await page.goto("/tentang-kami", { waitUntil: "domcontentloaded" });

    await page.getByRole("button", { name: "Chat Admission", exact: true }).click();
    // The visitor gives up and taps the page heading instead.
    await page.locator("main h1").first().click();
    expect(await reactListening(page)).toBe(false);

    await expect.poll(() => reactListening(page), { timeout: 15_000 }).toBe(true);
    await expect
      .poll(() => page.evaluate(() => (window as Window & { __melindaEarlyTapDone?: boolean }).__melindaEarlyTapDone), {
        timeout: 15_000,
      })
      .toBe(true);
    await expect(page.getByRole("dialog", { name: "Ada yang Bisa Kami Bantu?" })).toBeHidden();
    assertCleanGuards(guards);
  });

  test("a tap after hydration opens the dialog exactly once", async ({ page, baseURL }) => {
    const guards = await attachBrowserGuards(page, { baseURL: requireBaseURL(baseURL) });
    await page.goto("/tentang-kami", { waitUntil: "load" });
    await expect.poll(() => reactListening(page)).toBe(true);
    await page.waitForLoadState("networkidle");

    await page.getByRole("button", { name: "Chat Admission", exact: true }).click();
    const dialog = page.getByRole("dialog", { name: "Ada yang Bisa Kami Bantu?" });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    // No replayed tap may reopen it.
    await page.waitForTimeout(1000);
    await expect(dialog).toBeHidden();
    assertCleanGuards(guards);
  });
});
