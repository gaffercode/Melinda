import { expect, test } from "@playwright/test";
import { assertCleanGuards, attachBrowserGuards, requireBaseURL } from "./helpers/portal";

test.describe("Booking flows, dialogs, and Melinda chat widget", () => {
  test("@desktop-only doctor profile booking validates empty input and generates WA receipt", async ({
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

    await dialog.getByRole("button", { name: "Konfirmasi Pendaftaran" }).click();
    const invalidCount = await dialog.locator("input:invalid").count();
    expect(invalidCount).toBeGreaterThan(0);

    await dialog.locator("#patient-name").fill("Pengunjung Uji");
    await dialog.locator("#patient-phone").fill("080000000000");
    await dialog.getByRole("button", { name: "Konfirmasi Pendaftaran" }).click();

    await expect(
      dialog.getByRole("heading", { name: "Pra-Registrasi Berhasil Tercatat" }),
    ).toBeVisible();
    await expect(dialog.getByRole("status")).toContainText(/MLD-2026-\d{4}/);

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

  test("Chat Admission modal traps focus, exposes IGD tel link, and restores launcher focus on Escape", async ({
    page,
    baseURL,
  }) => {
    const resolvedBaseURL = requireBaseURL(baseURL);
    const guards = await attachBrowserGuards(page, { baseURL: resolvedBaseURL });

    const response = await page.goto("/", { waitUntil: "load" });
    expect(response?.status()).toBe(200);

    const launcher = page.getByRole("button", { name: "Chat Admission", exact: true });
    await launcher.click();

    const dialog = page.getByRole("dialog", { name: "Ada yang Bisa Kami Bantu?" });
    await expect(dialog).toBeVisible();

    for (let step = 0; step < 6; step += 1) {
      await page.keyboard.press("Tab");
      await expect(page.locator("dialog[open] :focus")).toHaveCount(1);
    }

    const igdLink = dialog.getByRole("link", { name: /IGD/ });
    await expect(igdLink).toHaveAttribute("href", "tel:+62354691016");

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(launcher).toBeFocused();

    assertCleanGuards(guards);
  });

  test("Melinda chat widget enforces consent and phone validation before preparing WhatsApp link", async ({
    page,
    baseURL,
  }) => {
    const resolvedBaseURL = requireBaseURL(baseURL);
    const guards = await attachBrowserGuards(page, { baseURL: resolvedBaseURL });

    const response = await page.goto("/", { waitUntil: "load" });
    expect(response?.status()).toBe(200);

    const launcher = page.locator("[data-melinda-chat-launcher]");
    await launcher.click();

    const dialog = page.locator("#melinda-chat");
    await expect(dialog).toBeVisible();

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

    assertCleanGuards(guards);
  });
});
