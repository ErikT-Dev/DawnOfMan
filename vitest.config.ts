import { mkdirSync } from "node:fs";
import { cloudflareTest } from "@cloudflare/vitest-plugin";
import react from "@vitejs/plugin-react";
import { configDefaults, defineConfig } from "vitest/config";

mkdirSync("dist/client", { recursive: true });

export default defineConfig({
  test: {
    passWithNoTests: true,
    coverage: {
      provider: "v8",
      include: ["src/rules/**/*.ts"],
      exclude: ["**/*.test.ts"],
      thresholds: { lines: 95, statements: 95, functions: 95, branches: 90 },
    },
    projects: [
      {
        test: {
          name: "engine",
          environment: "node",
          include: [
            "src/rules/**/*.test.ts",
            "src/bots/**/*.test.ts",
            "src/shared/**/*.test.ts",
            "tools/**/*.test.ts",
          ],
          exclude: [...configDefaults.exclude, "tools/harness/runProjectHarness.test.ts"],
        },
      },
      {
        plugins: [
          cloudflareTest({
            wrangler: { configPath: "./wrangler.jsonc" },
            miniflare: { bindings: { SITE_SECRET: "site-secret-of-the-server-tests" } },
          }),
        ],
        test: { name: "server", include: ["src/server/**/*.test.ts"] },
      },
      {
        plugins: [react()],
        test: {
          name: "client",
          environment: "jsdom",
          setupFiles: ["src/client/testing/cleanUpAfterEachTest.ts"],
          include: ["src/client/**/*.test.tsx", "src/hosts/**/*.test.ts"],
        },
      },
    ],
  },
});
