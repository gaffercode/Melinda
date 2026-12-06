import { defineConfig, devices } from "@playwright/test";

const channel = process.env.PLAYWRIGHT_CHANNEL?.trim() || undefined;
const port = Number(process.env.PLAYWRIGHT_PORT || 4350);
const baseURL = process.env.PLAYWRIGHT_BASE_URL?.trim() || `http://127.0.0.1:${port}`;
const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: "./e2e",
  outputDir: "test-results/e2e",
  fullyParallel: false,
  workers: isCI ? 2 : 1,
  retries: isCI ? 1 : 0,
  reporter: isCI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "desktop-chromium",
      use: {
        ...devices["Desktop Chrome"],
        channel,
        viewport: { width: 1440, height: 900 },
      },
      grepInvert: /@mobile-only/,
    },
    {
      name: "mobile-chromium",
      use: {
        ...devices["Desktop Chrome"],
        channel,
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
      },
      grepInvert: /@desktop-only/,
    },
  ],
  webServer: {
    command: `pnpm exec next start --hostname 127.0.0.1 --port ${port}`,
    url: baseURL,
    reuseExistingServer: !isCI && process.env.PLAYWRIGHT_REUSE_SERVER === "1",
    env: {
      NEXT_TELEMETRY_DISABLED: "1",
      GOOGLE_PLACES_API_KEY: "",
      GOOGLE_PLACES_LOCATION_ID: "",
      GOOGLE_PLACE_ID: "",
      MELINDAOS_NEWS_FEED_URL: "",
      MELINDAOS_MCP_URL: "",
      MELINDAOS_MCP_TOKEN: "",
      GEMINI_API_KEY: "",
      GEMINI_MODEL: "",
      NEXT_PUBLIC_GA_MEASUREMENT_ID: "",
      INDEXNOW_KEY: "",
      INDEXNOW_ADMIN_TOKEN: "",
    },
  },
});
