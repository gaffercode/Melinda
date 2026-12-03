import { expect, test } from "@playwright/test";
import {
  assertCleanGuards,
  assertNo320Reflow,
  assertVisibleImagesLoaded,
  attachBrowserGuards,
  requireBaseURL,
} from "./helpers/portal";

interface ReviewsPayload {
  mode: string;
  reviews: Array<{ comment: string }>;
}

test.describe("Navigation, homepage reviews, and doctor discovery", () => {
  test("homepage loads curated reviews, verified images, and keyboard tablist switching", async ({
    page,
    baseURL,
  }) => {
    const resolvedBaseURL = requireBaseURL(baseURL);
    const guards = await attachBrowserGuards(page, { baseURL: resolvedBaseURL });

    const reviewsResponsePromise = page.waitForResponse(
      (response) =>
        response.url() === `${resolvedBaseURL}/api/google-reviews` &&
        response.request().method() === "GET",
    );

    const navigation = await page.goto("/", { waitUntil: "load" });
    expect(navigation?.status()).toBe(200);

    const reviewsResponse = await reviewsResponsePromise;
    expect(reviewsResponse.status()).toBe(200);

    const payload = (await reviewsResponse.json()) as ReviewsPayload;
    expect(payload.mode).toBe("curated-live-stream");
    expect(payload.reviews.length).toBeGreaterThan(0);

    const firstReviewComment = payload.reviews[0]?.comment ?? "";
    expect(firstReviewComment.length).toBeGreaterThan(0);

    const reviewsSection = page.locator("#melindaLocationReviews");
    await expect(reviewsSection.getByText(firstReviewComment, { exact: false })).toBeVisible();

    await assertVisibleImagesLoaded(page);

    const brandLogoLoaded = await page
      .locator('#logo img[src*="logo-melinda"]')
      .first()
      .evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0);
    expect(brandLogoLoaded).toBe(true);

    const chatBadgeLoaded = await page
      .locator('[data-melinda-chat-launcher] img[src*="logo-melinda-chat.png"]')
      .evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0);
    expect(chatBadgeLoaded).toBe(true);

    const heroTablist = page.getByRole("tablist", { name: "Filter pencarian beranda" });
    const allTab = heroTablist.getByRole("tab", { name: "Semua" });
    const doctorTab = heroTablist.getByRole("tab", { name: "Dokter" });
    const serviceTab = heroTablist.getByRole("tab", { name: "Layanan" });

    await expect(allTab).toHaveAttribute("aria-selected", "true");
    await allTab.focus();
    await page.keyboard.press("ArrowRight");
    await expect(doctorTab).toHaveAttribute("aria-selected", "true");
    await expect(doctorTab).toBeFocused();

    await page.keyboard.press("ArrowRight");
    await expect(serviceTab).toHaveAttribute("aria-selected", "true");
    await expect(serviceTab).toBeFocused();

    assertCleanGuards(guards);
  });

  test("@desktop-only mega-menu Pusat Unggulan and Ctrl+K command menu navigate to doctor profile", async ({
    page,
    baseURL,
  }) => {
    const resolvedBaseURL = requireBaseURL(baseURL);
    const guards = await attachBrowserGuards(page, { baseURL: resolvedBaseURL });

    const navigation = await page.goto("/", { waitUntil: "load" });
    expect(navigation?.status()).toBe(200);

    const coeButton = page.getByRole("button", { name: "Pusat Unggulan", exact: true });
    await coeButton.focus();
    await page.keyboard.press("Enter");
    await expect(coeButton).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("link", { name: "Semua Pusat Unggulan" })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(coeButton).toHaveAttribute("aria-expanded", "false");

    await page.keyboard.press("Control+k");
    const commandDialog = page.getByRole("dialog", { name: "Pencarian cepat RSIA Melinda DHAI" });
    await expect(commandDialog).toBeVisible();

    const searchInput = commandDialog.getByRole("textbox", { name: "Cari dokter atau layanan" });
    await searchInput.fill("Dibya");
    await expect(commandDialog.getByRole("button", { name: /Dibya/ })).toBeVisible();
    await searchInput.press("Enter");

    await expect(page).toHaveURL(/\/dokter\/dibya-arfianda$/);
    await expect(page.getByRole("heading", { level: 1, name: /Dibya/ })).toBeVisible();

    assertCleanGuards(guards);
  });

  test("@mobile-only mobile drawer opens cleanly and restores inert on close", async ({
    page,
    baseURL,
  }) => {
    const resolvedBaseURL = requireBaseURL(baseURL);
    const guards = await attachBrowserGuards(page, { baseURL: resolvedBaseURL });

    const navigation = await page.goto("/", { waitUntil: "load" });
    expect(navigation?.status()).toBe(200);

    const openButton = page.getByRole("button", { name: "Buka Menu" });
    await openButton.click();

    const mobileNav = page.locator("#mobile-navigation");
    await expect(mobileNav).toBeVisible();
    await expect(mobileNav).toHaveAttribute("data-open", "true");

    const closeButton = page.getByRole("button", { name: "Tutup Menu" });
    await expect(closeButton).toHaveAttribute("aria-expanded", "true");

    await closeButton.press("Enter");
    await expect(mobileNav).toHaveAttribute("inert", "");
    await expect(page.getByRole("button", { name: "Buka Menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );

    assertCleanGuards(guards);
  });

  test("@mobile-only 320px reflow holds across all 7 patient entry routes", async ({
    page,
    baseURL,
  }) => {
    const resolvedBaseURL = requireBaseURL(baseURL);
    const guards = await attachBrowserGuards(page, { baseURL: resolvedBaseURL });

    const patientRoutes = [
      "/",
      "/cari-dokter",
      "/jadwal-dokter",
      "/mcu",
      "/hubungi-kami",
      "/bpjs",
      "/rujukan-cepat",
    ] as const;

    for (const routePath of patientRoutes) {
      await assertNo320Reflow(page, routePath);
    }

    assertCleanGuards(guards);
  });

  test("doctor search routes to profile and MCU empty state resets cleanly", async ({
    page,
    baseURL,
  }) => {
    const resolvedBaseURL = requireBaseURL(baseURL);
    const guards = await attachBrowserGuards(page, { baseURL: resolvedBaseURL });

    const searchPage = await page.goto("/cari-dokter?q=Dibya", { waitUntil: "load" });
    expect(searchPage?.status()).toBe(200);
    await expect(page.locator("main").getByRole("link", { name: /Dibya/ }).first()).toBeVisible();

    const schedulePage = await page.goto("/jadwal-dokter?q=Dibya", { waitUntil: "load" });
    expect(schedulePage?.status()).toBe(200);
    const dibyaProfileLink = page.locator('main a[href="/dokter/dibya-arfianda"]').first();
    await expect(dibyaProfileLink).toBeVisible();
    await dibyaProfileLink.click();

    await expect(page).toHaveURL(/\/dokter\/dibya-arfianda$/);
    await expect(page.getByRole("heading", { level: 1, name: /Dibya/ })).toBeVisible();

    const mcuEmptyPage = await page.goto("/mcu?q=zz-audit-empty", { waitUntil: "load" });
    expect(mcuEmptyPage?.status()).toBe(200);

    const emptyAlert = page.getByRole("status").filter({ hasText: "Paket tidak ditemukan" });
    await expect(emptyAlert).toBeVisible();

    await emptyAlert.getByRole("button", { name: "tampilkan semua paket" }).click();
    await expect(emptyAlert).toBeHidden();
    await expect(page.locator("main a[href^='/mcu/paket/']").first()).toBeVisible();

    assertCleanGuards(guards);
  });

  test("homepage scroll choreography traverses key sections cleanly and honors reduced motion", async ({
    page,
    baseURL,
  }) => {
    const resolvedBaseURL = requireBaseURL(baseURL);
    const guards = await attachBrowserGuards(page, { baseURL: resolvedBaseURL });

    const sectionIds = [
      "#counter-bar",
      "#siloamCoes",
      "#melindaDarkzone",
      "#healthCalculator",
      "#articleHomepage",
    ] as const;

    const navigation = await page.goto("/", { waitUntil: "load" });
    expect(navigation?.status()).toBe(200);
    await page.evaluate(async () => {
      if (document.fonts) await document.fonts.ready;
    });

    const isWide = (page.viewportSize()?.width ?? 0) >= 1024;
    if (isWide) {
      await expect(page.locator("#heroStage")).toHaveAttribute("data-stage-mode", "pinned");
      await expect(page.locator("#siloamCoes")).toHaveAttribute(
        "data-showcase-mode",
        "horizontal",
      );

      // Scrub past 35% of the pinned opening stage so #counter-bar rises and becomes interactive.
      await page.evaluate(() => {
        const heroStage = document.getElementById("heroStage");
        const stageHeight = heroStage?.offsetHeight ?? window.innerHeight;
        window.scrollTo({ top: Math.round(stageHeight * 1.45), left: 0, behavior: "instant" });
      });
      await expect
        .poll(() =>
          page
            .locator("#counter-bar")
            .evaluate((node) => window.getComputedStyle(node).pointerEvents),
        )
        .toBe("auto");
    }

    for (const selector of sectionIds) {
      const section = page.locator(selector);
      await section.evaluate((node) => {
        node.scrollIntoView({ behavior: "instant", block: "center" });
      });
      await expect(section).toBeVisible();
    }

    assertCleanGuards(guards);

    // Reduced-motion parity: all sections remain visible without pinning and with zero JS errors.
    await page.emulateMedia({ reducedMotion: "reduce" });
    const reducedNav = await page.goto("/", { waitUntil: "load" });
    expect(reducedNav?.status()).toBe(200);
    await page.evaluate(async () => {
      if (document.fonts) await document.fonts.ready;
    });

    await expect(page.locator("#heroStage")).not.toHaveAttribute("data-stage-mode", "pinned");
    await expect(page.locator("#siloamCoes")).not.toHaveAttribute(
      "data-showcase-mode",
      "horizontal",
    );

    for (const selector of sectionIds) {
      const section = page.locator(selector);
      await section.scrollIntoViewIfNeeded();
      await expect(section).toBeVisible();
    }

    assertCleanGuards(guards);
  });
});
