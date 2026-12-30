import { defineConfig, devices } from "@playwright/test";
import { STAND_IN_SERVER } from "./e2e/STAND_IN_SERVER";
import { STAND_IN_VARS } from "./e2e/STAND_IN_VARS";

const BASE_URL = "http://localhost:8787";

const SCREEN_SIZES = [
  { width: 1280, height: 720 },
  { width: 2560, height: 1440 },
];

export default defineConfig({
  testDir: "e2e/map-speed",
  testMatch: "*.measure.ts",
  outputDir: "test-results",
  workers: 1,
  reporter: "line",
  webServer: [
    { ...STAND_IN_SERVER, reuseExistingServer: true, timeout: 120_000 },
    {
      command: `npm run dev -- ${STAND_IN_VARS}`,
      url: BASE_URL,
      reuseExistingServer: true,
      timeout: 120_000,
    },
  ],
  use: {
    baseURL: BASE_URL,
    channel: "chromium",
    launchOptions: {
      args: [
        "--enable-gpu",
        "--ignore-gpu-blocklist",
        "--use-angle=d3d11",
        "--disable-gpu-vsync",
        "--disable-frame-rate-limit",
      ],
    },
  },
  projects: SCREEN_SIZES.map((viewport) => ({
    name: `${String(viewport.width)}x${String(viewport.height)}`,
    use: { ...devices["Desktop Chrome"], channel: "chromium", viewport },
  })),
});
