import { expect, type Route, test } from "@playwright/test";
import { assertCleanGuards, attachBrowserGuards, requireBaseURL, skipOpening } from "./helpers/portal";

test.describe("Booking flows, dialogs, and Melinda chat widget", () => {
  test("@desktop-only doctor profile booking validates empty input and hands off to WhatsApp", async ({
    page,
    baseURL,
  }) => {
    const resolvedBaseURL = requireBaseURL(baseURL);
    const guards = await attachBrowserGuards(page, { baseURL: resolvedBaseURL });

    const response = await page.goto("/dokter/dibya-arfianda", { waitUntil: "load" });
    expect(response?.status()).toBe(200);

    await page.locator("main").getByRole("button", { name: "Isi Pendaftaran Online" }).click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    await dialog.getByRole("button", { name: "Lanjutkan ke WhatsApp" }).click();
    const invalidCount = await dialog.locator("input:invalid").count();
    expect(invalidCount).toBeGreaterThan(0);

    await dialog.locator("#patient-name").fill("Pengunjung Uji");
    await dialog.getByRole("button", { name: "Lanjutkan ke WhatsApp" }).click();

    await expect(
      dialog.getByRole("heading", { name: "Langkah Terakhir: Kirim ke WhatsApp Admission" }),
    ).toBeVisible();
    await expect(dialog.getByRole("status")).toContainText("Pendaftaran belum tercatat");

    const waLink = dialog.getByRole("link", { name: "Kirim ke WA Admission" });
    await expect(waLink).toBeVisible();
    const waHref = await waLink.getAttribute("href");
    expect(waHref).toMatch(/api\.whatsapp\.com/);

    assertCleanGuards(guards);
  });

  test("@desktop-only header Daftar Online modal builds WhatsApp admission link", async ({
    page,
    baseURL,
  }) => {
    const resolvedBaseURL = requireBaseURL(baseURL);
    const guards = await attachBrowserGuards(page, { baseURL: resolvedBaseURL });
    await page.addInitScript(skipOpening);

    const response = await page.goto("/", { waitUntil: "load" });
    expect(response?.status()).toBe(200);

    await page.locator("header").getByRole("button", { name: "Daftar Online" }).click();

    const dialog = page.getByRole("dialog", { name: "Pendaftaran & Konfirmasi Antrean" });
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("#login-modal-title")).toBeVisible();

    await dialog.locator("#login-phone").fill("080000000000");
    await dialog.getByRole("button", { name: "Lanjut ke Admission" }).click();

    const waLink = dialog.getByRole("link", { name: "Hubungkan ke WhatsApp Admission" });
    await expect(waLink).toBeVisible();
    const waHref = await waLink.getAttribute("href");
    expect(waHref).toMatch(/api\.whatsapp\.com/);

    assertCleanGuards(guards);
  });

  test("Chat Admission (bottom-left) and Living 3D Melinda (bottom-right) stay separated, clear the footer, and trap focus cleanly", async ({
    page,
    baseURL,
  }) => {
    const resolvedBaseURL = requireBaseURL(baseURL);
    const guards = await attachBrowserGuards(page, { baseURL: resolvedBaseURL });
    await page.addInitScript(skipOpening);

    const response = await page.goto("/", { waitUntil: "load" });
    expect(response?.status()).toBe(200);

    const viewport = page.viewportSize()!;
    const careLauncher = page.getByRole("button", { name: "Chat Admission", exact: true });
    const melindaLauncher = page.locator("[data-melinda-chat-launcher]");
    await expect(careLauncher).toBeVisible();
    await expect(melindaLauncher).toBeVisible();

    const careBox = await careLauncher.boundingBox();
    const melindaBox = await melindaLauncher.boundingBox();
    expect(careBox).not.toBeNull();
    expect(melindaBox).not.toBeNull();

    // Dual-corner separation: Chat Admission left, Melinda 3D right, generous middle gap, no overflow
    expect(careBox!.x + careBox!.width).toBeLessThan(viewport.width / 2);
    expect(melindaBox!.x).toBeGreaterThan(viewport.width / 2);
    expect(melindaBox!.x - (careBox!.x + careBox!.width)).toBeGreaterThanOrEqual(60);
    expect(melindaBox!.x + melindaBox!.width).toBeLessThanOrEqual(viewport.width);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);

    // Scroll to footer bottom bar and verify legal links & credit text do not overlap floating corners
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(200);
    const footerOverlap = await page.evaluate(() => {
      const boxes = (els: Array<Element | null>) =>
        els.filter((el): el is Element => el !== null).map((el) => el.getBoundingClientRect());
      const intersects = (a: DOMRect, b: DOMRect) =>
        a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

      const floaters = boxes([
        document.querySelector('[data-melinda-chat-launcher]'),
        Array.from(document.querySelectorAll("button")).find(
          (b) => b.textContent?.trim() === "Chat Admission",
        ) ?? null,
      ]);
      const footerTargets = boxes([
        document.querySelector('footer a[href="/kebijakan-privasi"]'),
        document.querySelector('footer a[href="/faqs"]'),
        document.querySelector('footer p[lang="en"]'),
      ]);
      return floaters.some((f) => footerTargets.some((t) => intersects(f, t)));
    });
    expect(footerOverlap).toBe(false);

    await careLauncher.click();

    const dialog = page.getByRole("dialog", { name: "Ada yang Bisa Kami Bantu?" });
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("[data-melinda-chat-launcher]")).toHaveCount(0);

    for (let step = 0; step < 6; step += 1) {
      await page.keyboard.press("Tab");
      await expect(page.locator("dialog[open] :focus")).toHaveCount(1);
    }

    const igdLink = dialog.getByRole("link", { name: /IGD/ });
    await expect(igdLink).toHaveAttribute("href", "tel:+62354691016");

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(careLauncher).toBeFocused();

    assertCleanGuards(guards);
  });

  test("Melinda chat widget opens directly from bottom-right 3D launcher, validates consent/phone, and restores focus to launcher", async ({
    page,
    baseURL,
  }) => {
    const resolvedBaseURL = requireBaseURL(baseURL);
    const guards = await attachBrowserGuards(page, { baseURL: resolvedBaseURL });
    await page.addInitScript(skipOpening);

    const response = await page.goto("/", { waitUntil: "load" });
    expect(response?.status()).toBe(200);

    const melindaLauncher = page.locator("[data-melinda-chat-launcher]");
    await expect(melindaLauncher).toBeVisible();
    await melindaLauncher.click();

    const dialog = page.locator("#melinda-chat");
    await expect(dialog).toBeVisible();
    await expect(page.getByRole("dialog", { name: "Ada yang Bisa Kami Bantu?" })).toBeHidden();

    // Verify bottom-right docking on desktop
    const viewport = page.viewportSize()!;
    const dialogBox = await dialog.boundingBox();
    expect(dialogBox).not.toBeNull();
    if (viewport.width >= 600) {
      expect(dialogBox!.x + dialogBox!.width / 2).toBeGreaterThan(viewport.width / 2);
    }

    await dialog.locator("summary", { hasText: "Minta dihubungi" }).click();

    const phoneInput = dialog.locator("#melinda-chat-phone");
    const consentCheckbox = dialog.locator('input[name="consent"]');
    const submitButton = dialog.getByRole("button", { name: "Siapkan Pesan WhatsApp" });

    // (a) Negative consent test: valid phone without consent is blocked by native required checkbox
    await phoneInput.fill("081200000000");
    await submitButton.click();
    await expect(dialog.locator('input[name="consent"]:invalid')).toHaveCount(1);
    await expect(dialog.getByRole("status")).toHaveCount(0);

    // (b) Negative invalid phone test: consent checked, short invalid phone shows role="alert"
    await consentCheckbox.check();
    await phoneInput.fill("123");
    await submitButton.click();
    await expect(dialog.getByRole("alert")).toBeVisible();
    await expect(
      dialog.getByRole("link", { name: "Lanjut ke WhatsApp Admission" }),
    ).toHaveCount(0);

    // (c) Positive path: valid phone + consent renders status and WA Admission link
    await phoneInput.fill("081200000000");
    await expect(consentCheckbox).toBeChecked();
    await submitButton.click();

    await expect(dialog.getByRole("status")).toBeVisible();
    const waLink = dialog.getByRole("link", { name: "Lanjut ke WhatsApp Admission" });
    await expect(waLink).toBeVisible();
    const waHref = await waLink.getAttribute("href");
    expect(waHref).toMatch(/api\.whatsapp\.com/);

    // Closing the assistant returns focus directly to the bottom-right Melinda 3D launcher.
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(melindaLauncher).toBeFocused();

    assertCleanGuards(guards);
  });

  test("Melinda chat widget handles AI replies, emergency IGD intercept, and offline fallback cleanly", async ({
    page,
    baseURL,
  }) => {
    const resolvedBaseURL = requireBaseURL(baseURL);
    const guards = await attachBrowserGuards(page, {
      baseURL: resolvedBaseURL,
      allowedSameOriginPostPaths: ["/api/melinda-chat"],
    });
    await page.addInitScript(skipOpening);

    const response = await page.goto("/", { waitUntil: "load" });
    expect(response?.status()).toBe(200);

    await page.locator("[data-melinda-chat-launcher]").click();

    const dialog = page.locator("#melinda-chat");
    await expect(dialog).toBeVisible();

    const messageInput = dialog.locator('input[name="message"]');
    const sendButton = dialog.getByRole("button", { name: "Kirim" });

    // (a) Mocked Gemini response with verified internal link and WhatsApp CTA
    const mockHandler = async (route: Route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          answer:
            "dr. Dibya Arfianda, Sp.OG praktik Senin, Kamis, Jumat pukul 18.30–20.00 WIB. Konfirmasi jadwal melalui WA Admission.",
          mode: "gemini",
          isEmergency: false,
          link: { href: "/dokter/dibya-arfianda", label: "Lihat Profil dr. Dibya" },
          showWhatsAppCta: true,
        }),
      });
    };
    await page.route("**/api/melinda-chat", mockHandler);

    await messageInput.fill("Kapan jadwal dr. Dibya?");
    await sendButton.click();

    await expect(dialog.getByText(/dr\. Dibya Arfianda, Sp\.OG praktik/)).toBeVisible();
    await expect(dialog.getByRole("link", { name: "Lihat Profil dr. Dibya" })).toHaveAttribute(
      "href",
      "/dokter/dibya-arfianda",
    );
    await expect(dialog.getByRole("link", { name: "WhatsApp Admission" })).toBeVisible();

    // (b) Emergency red-flag intercept without calling Gemini (client & server)
    await page.unroute("**/api/melinda-chat", mockHandler);

    await messageInput.fill("Ibu hamil ketuban pecah warna hijau dan kontraksi");
    await sendButton.click();

    const emergencyBubbles = dialog.locator('[data-emergency="true"]');
    await expect(emergencyBubbles).toHaveCount(1);
    await expect(
      emergencyBubbles.last().getByRole("link", { name: /Telepon IGD 0354-691016/ }),
    ).toHaveAttribute("href", "tel:+62354691016");

    // Offline emergency handling still renders IGD tel CTA when /api/melinda-chat is unreachable
    const offlineHandler = async (route: Route) => {
      await route.abort("failed");
    };
    await page.route("**/api/melinda-chat", offlineHandler);

    await messageInput.fill("Anak saya kejang");
    await sendButton.click();

    await expect(emergencyBubbles).toHaveCount(2);
    await expect(
      emergencyBubbles.last().getByRole("link", { name: /Telepon IGD 0354-691016/ }),
    ).toHaveAttribute("href", "tel:+62354691016");
    await page.unroute("**/api/melinda-chat", offlineHandler);

    // Server-side API still returns emergency over PII/rate-limit
    const emergencyApiResponse = await page.request.post(`${resolvedBaseURL}/api/melinda-chat`, {
      data: { message: "Anak saya kejang, hubungi saya di (+62) 812-3456-7890" },
    });
    expect(emergencyApiResponse.status()).toBe(200);
    const emergencyApiBody = await emergencyApiResponse.json();
    expect(emergencyApiBody.mode).toBe("emergency");
    expect(emergencyApiBody.isEmergency).toBe(true);
    expect(emergencyApiBody.emergencyTelHref).toBe("tel:+62354691016");

    // (c) Real server offline fallback when GEMINI_API_KEY is empty
    await messageInput.fill("Apa layanan medical check-up?");
    await sendButton.click();

    await expect(
      dialog.getByRole("link", { name: "Lihat Paket Medical Check-Up" }),
    ).toHaveAttribute("href", "/mcu");

    assertCleanGuards(guards);
  });

  test("@mobile-only opening screen touch skip over the Chat Admission button does not trigger click-through", async ({
    page,
    baseURL,
  }) => {
    const resolvedBaseURL = requireBaseURL(baseURL);
    const guards = await attachBrowserGuards(page, { baseURL: resolvedBaseURL });

    const response = await page.goto("/", { waitUntil: "domcontentloaded" });
    expect(response?.status()).toBe(200);

    const opening = page.locator('[data-home-opening="active"]');
    await expect(opening).toBeVisible();

    const launcher = page.getByRole("button", { name: "Chat Admission", exact: true });
    const box = await launcher.boundingBox();
    expect(box).not.toBeNull();
    const cx = Math.round(box!.x + box!.width / 2);
    const cy = Math.round(box!.y + box!.height / 2);

    const dialog = page.getByRole("dialog", { name: "Ada yang Bisa Kami Bantu?" });

    // Case A: slow touch hold where overlay fades & unmounts before touchEnd.
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: cx, y: cy, id: 1 }],
    });
    await expect(opening).toBeHidden();
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    await cdp.detach();

    await page.waitForTimeout(150);
    await expect(dialog).toBeHidden();
    expect(new URL(page.url()).pathname).toBe("/");

    await launcher.tap();
    await expect(dialog).toBeVisible();

    // Case B: quick touch tap skip, followed by genuine tap to open chat.
    await page.waitForLoadState("load");
    await page.evaluate(() => sessionStorage.removeItem("melindasite-opening-seen"));
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(opening).toBeVisible();

    await page.touchscreen.tap(cx, cy);
    await expect(opening).toBeHidden();

    await page.waitForTimeout(150);
    await expect(dialog).toBeHidden();
    expect(new URL(page.url()).pathname).toBe("/");

    await launcher.tap();
    await expect(dialog).toBeVisible();

    await page.waitForLoadState("load");
    assertCleanGuards(guards);
  });
});
