import { defineConfig, devices } from "@playwright/test";
import { MAINTENANCE_SERVER } from "./e2e/MAINTENANCE_SERVER";
import { SCALED_CLOCK_SERVER } from "./e2e/SCALED_CLOCK_SERVER";
import { STAND_IN_SERVER } from "./e2e/STAND_IN_SERVER";
import { STAND_IN_VARS } from "./e2e/STAND_IN_VARS";

const BASE_URL = "http://localhost:8787";

const DESKTOP_SIZES = [
  { width: 1280, height: 720 },
  { width: 1920, height: 1080 },
  { width: 2560, height: 1440 },
];

export default defineConfig({
  testDir: "e2e",
  outputDir: "test-results",
  snapshotPathTemplate: "harness/screens/{testFileName}/{arg}-{projectName}{ext}",
  fullyParallel: false,
  forbidOnly: true,
  workers: 1,
  webServer: [
    { ...STAND_IN_SERVER, reuseExistingServer: true, timeout: 120_000 },
    {
      command: `npm run dev -- ${STAND_IN_VARS}`,
      url: BASE_URL,
      reuseExistingServer: true,
      timeout: 120_000,
    },
    { ...SCALED_CLOCK_SERVER, reuseExistingServer: true, timeout: 120_000 },
    { ...MAINTENANCE_SERVER, reuseExistingServer: true, timeout: 120_000 },
  ],
  use: { baseURL: BASE_URL, trace: "retain-on-failure", reducedMotion: "reduce" },
  projects: DESKTOP_SIZES.map((viewport) => ({
    name: `${viewport.width}x${viewport.height}`,
    use: { ...devices["Desktop Chrome"], viewport },
  })),
});
