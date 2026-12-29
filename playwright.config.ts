import { defineConfig, devices } from "@playwright/test";

// E2E runs against a separate database so tests never touch dev data.
// Create it once: docker exec paper-lantern-db createdb -U amber paper_lantern_test
const TEST_DATABASE_URL =
  process.env.TEST_DATABASE_URL ?? "postgresql://amber:password@localhost:5432/paper_lantern_test";
const PORT = 3100;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: false, // tests share one database
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: "list",
  globalSetup: "./e2e/global-setup.ts",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `next dev --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    env: { DATABASE_URL: TEST_DATABASE_URL },
  },
});
