import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests/e2e",
  expect: { timeout: 15000 },
  workers: 1,
  timeout: 60000,
  use: { baseURL: "http://127.0.0.1:8184" },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 8184",
    url: "http://127.0.0.1:8184",
    reuseExistingServer: false,
  },
  projects: [
    { name: "chromium", use: { browserName: "chromium" } },
    { name: "firefox", use: { browserName: "firefox" } },
    { name: "webkit", use: { browserName: "webkit" } },
    {
      name: "mobile",
      use: {
        browserName: "chromium",
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
});
