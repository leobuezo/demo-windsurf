import { defineConfig, devices } from "@playwright/test";

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000";

export default defineConfig({
  testDir: "__tests__/e2e",
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },
  reporter: [
    ["list"],
    ["html", { outputFolder: "playwright-report", open: "never" }],
  ],
  use: {
    baseURL: "http://localhost:3000/",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
      },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit", // motor de Safari
      use: { ...devices["Desktop Safari"] },
    },
    {
      name: "mobile-safari",
      use: {
        ...devices["iPhone 15 Pro"], // emulación móvil Safari
        baseURL: "http://localhost:3000/",
      },
    },
    { 
      name: "mobile-chrome", 
      use: {
        ...devices["Pixel 7"], 
        baseURL: "http://localhost:3000/" 
      },
    },
  ],
});
