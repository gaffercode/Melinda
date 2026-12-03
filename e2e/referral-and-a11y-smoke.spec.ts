import http from "node:http";
import { expect, test } from "@playwright/test";
import {
  assertCleanGuards,
  attachBrowserGuards,
  audit320ReflowOnPage,
  requireBaseURL,
} from "./helpers/portal";

declare global {
  interface Window {
    __e2eOpenedUrls?: string[];
  }
}

test.describe("Fast referral privacy gate and accessibility/contact smoke", () => {
  test("fast referral requires explicit consent, opens WhatsApp client-side only, and resets consent", async ({
    page,
    baseURL,
  }) => {
    const resolvedBaseURL = requireBaseURL(baseURL);
    await page.addInitScript(() => {
      window.__e2eOpenedUrls = [];
      window.open = (url?: string | URL): Window | null => {
        if (window.__e2eOpenedUrls) {
          window.__e2eOpenedUrls.push(String(url ?? ""));
        }
        return null;
      };
    });

    const guards = await attachBrowserGuards(page, { baseURL: resolvedBaseURL });

    const response = await page.goto("/rujukan-cepat", { waitUntil: "load" });
    expect(response?.status()).toBe(200);

    const senderInput = page.locator("#ref-sender");
    const patientInput = page.locator("#ref-patient");
    const summaryInput = page.locator("#ref-summary");
    const consentCheckbox = page.locator("#ref-auth-consent");
    const submitButton = page.getByRole("button", { name: "Kirim Info Rujukan via WhatsApp" });

    await senderInput.fill("Petugas Uji");
    await patientInput.fill("Ny. S");
    await summaryInput.fill("Simulasi QA tanpa pengiriman.");

    await expect(submitButton).toBeDisabled();
    const openedBeforeConsent = await page.evaluate(() => window.__e2eOpenedUrls?.length ?? 0);
    expect(openedBeforeConsent).toBe(0);

    await consentCheckbox.check();
    await expect(submitButton).toBeEnabled();

    await consentCheckbox.uncheck();
    await expect(submitButton).toBeDisabled();
    const openedAfterUncheck = await page.evaluate(() => window.__e2eOpenedUrls?.length ?? 0);
    expect(openedAfterUncheck).toBe(0);

    await consentCheckbox.check();
    await expect(submitButton).toBeEnabled();
    await submitButton.click();

    const openedUrls = await page.evaluate(() => window.__e2eOpenedUrls ?? []);
    expect(openedUrls).toHaveLength(1);

    const parsedUrl = new URL(openedUrls[0] ?? "");
    expect(parsedUrl.hostname).toBe("api.whatsapp.com");
    expect(parsedUrl.searchParams.get("text")).toMatch(/Ny\. S/);

    await expect(consentCheckbox).not.toBeChecked();
    await expect(submitButton).toBeDisabled();

    assertCleanGuards(guards);
  });

  test("skip link, FAQ keyboard accordion, and contact tel + clipboard copy work cleanly", async ({
    page,
    context,
    baseURL,
  }) => {
    const resolvedBaseURL = requireBaseURL(baseURL);
    const guards = await attachBrowserGuards(page, { baseURL: resolvedBaseURL });

    const homeResponse = await page.goto("/", { waitUntil: "load" });
    expect(homeResponse?.status()).toBe(200);

    await page.keyboard.press("Tab");
    const focusedSkipLink = page.locator(":focus");
    await expect(focusedSkipLink).toHaveAttribute("href", "#main-content");
    await page.keyboard.press("Enter");
    await expect(page.locator("#main-content")).toBeFocused();

    const faqResponse = await page.goto("/faqs", { waitUntil: "load" });
    expect(faqResponse?.status()).toBe(200);

    const firstAccordion = page.locator("main button[aria-expanded]").first();
    const initialExpanded = await firstAccordion.getAttribute("aria-expanded");
    expect(initialExpanded).not.toBeNull();
    await firstAccordion.focus();
    await page.keyboard.press("Enter");
    const toggledExpanded = await firstAccordion.getAttribute("aria-expanded");
    expect(toggledExpanded).not.toBe(initialExpanded);

    const contactResponse = await page.goto("/hubungi-kami", { waitUntil: "load" });
    expect(contactResponse?.status()).toBe(200);

    const igdLink = page.locator('main a[href="tel:+62354691016"]').first();
    await expect(igdLink).toBeVisible();

    await context.grantPermissions(["clipboard-read", "clipboard-write"], {
      origin: new URL(resolvedBaseURL).origin,
    });

    const copyButton = page.getByRole("button", { name: "Salin alamat" });
    await copyButton.click();

    await expect(copyButton).toContainText("Alamat disalin");
    const clipboardText = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboardText).toMatch(/Balowerti/);

    assertCleanGuards(guards);
  });

  test("redirect guard catches 3xx external origin and PII leakage across redirect hops", async ({
    page,
    baseURL,
  }) => {
    const resolvedBaseURL = requireBaseURL(baseURL);
    const server = http.createServer((_req, res) => {
      res.writeHead(200, {
        "content-type": "text/plain",
        "access-control-allow-origin": "*",
      });
      res.end("ok");
    });

    await new Promise<void>((resolve) => {
      server.listen(0, "127.0.0.1", () => resolve());
    });

    try {
      const address = server.address();
      if (!address || typeof address === "string") {
        throw new Error("Expected ephemeral IPv4 loopback address");
      }

      const guards = await attachBrowserGuards(page, { baseURL: resolvedBaseURL });
      await page.route(`${resolvedBaseURL}/__e2e-redirect-probe`, async (route) => {
        await route.fulfill({
          status: 302,
          headers: {
            location: `http://127.0.0.1:${address.port}/Petugas%20Uji`,
          },
        });
      });

      const homeResponse = await page.goto("/", { waitUntil: "load" });
      expect(homeResponse?.status()).toBe(200);

      await page.evaluate(async () => {
        await fetch("/__e2e-redirect-probe").then(
          () => undefined,
          () => undefined,
        );
      });

      expect(guards.blockedExternalRequests.length).toBeGreaterThan(0);
      expect(guards.piiLeaks.some((entry) => entry.includes("Petugas Uji"))).toBe(true);
    } finally {
      await new Promise<void>((resolve) => server.close(() => resolve()));
    }
  });

  test("@mobile-only 320px reflow audit catches viewport expansion and overflowing controls", async ({
    page,
  }) => {
    const previousViewport = page.viewportSize() ?? { width: 390, height: 844 };
    await page.setViewportSize({ width: 320, height: 844 });
    try {
      await page.setContent(
        '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"></head><body><main><div style="width:600px"><button type="button" style="margin-left:400px">Overflow</button></div></main></body></html>',
      );
      const report = await audit320ReflowOnPage(page, 320);
      expect(report.scrollWidth).toBeGreaterThan(320);
      expect(report.overflowingControls.length).toBeGreaterThan(0);
    } finally {
      await page.setViewportSize(previousViewport);
    }
  });
});
