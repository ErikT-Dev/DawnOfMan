import { mkdirSync } from "node:fs";
import { cloudflareTest, readD1Migrations } from "@cloudflare/vitest-plugin";
import react from "@vitejs/plugin-react";
import { configDefaults, defineConfig } from "vitest/config";

mkdirSync("dist/client", { recursive: true });

const migrations = await readD1Migrations("migrations");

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
          pool: "threads",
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
          cloudflareTest(({ inject }) => ({
            wrangler: { configPath: "./wrangler.jsonc" },
            miniflare: {
              bindings: {
                ...inject("standInSettings"),
                SITE_SECRET: "site-secret-of-the-server-tests",
                TEST_MIGRATIONS: migrations,
              },
            },
          })),
        ],
        test: {
          name: "server",
          globalSetup: [
            "tools/check/holdPortsDuringTests.ts",
            "tools/stand-ins/provideStandInServices.ts",
          ],
          include: ["src/server/**/*.test.ts"],
          setupFiles: ["src/server/testing/applyMigrations.ts"],
        },
      },
      {
        plugins: [react()],
        test: {
          name: "client",
          pool: "threads",
          environment: "jsdom",
          setupFiles: ["src/client/testing/cleanUpAfterEachTest.ts"],
          include: ["src/client/**/*.test.tsx", "src/hosts/**/*.test.ts"],
        },
      },
    ],
  },
});
