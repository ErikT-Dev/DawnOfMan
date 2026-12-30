import { defineConfig, devices } from "@playwright/test";
import tests from "./playwright.config";

export default defineConfig({
  ...tests,
  testDir: "e2e/rules-pictures",
  testMatch: "*.make.ts",
  reporter: "line",
  projects: [
    {
      name: "pictures of the rules page",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1920, height: 1080 },
        deviceScaleFactor: 2,
      },
    },
  ],
});
