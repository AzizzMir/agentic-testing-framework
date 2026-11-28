import { defineConfig, devices } from "@playwright/test";
import { frameworkEnvironment } from "./config/test-config.js";

const isCi = Boolean(process.env.CI);

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: isCi,
  retries: isCi ? 1 : 0,
  workers: frameworkEnvironment.workers,
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },
  reporter: [
    ["list"],
    ["html", { open: "never", outputFolder: "playwright-report" }],
    ["allure-playwright", { resultsDir: "allure-results" }],
  ],
  use: {
    baseURL: frameworkEnvironment.baseUrl,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  ...(frameworkEnvironment.targetMode === "demo"
    ? {
        webServer: {
          command: "npm run demo:app",
          url: "http://127.0.0.1:4173/",
          reuseExistingServer: !isCi,
          timeout: 30_000,
        },
      }
    : {}),
  grepInvert: frameworkEnvironment.targetMode === "external" ? /@demo/ : /@external/,
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
  ],
});
