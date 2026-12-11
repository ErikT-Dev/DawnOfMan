import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    name: "harness",
    environment: "node",
    include: ["tools/harness/runProjectHarness.test.ts"],
    testTimeout: 540_000,
  },
});
