import { expect, it } from "vitest";
import { runHarness } from "../../kit/tools/harness-runner/runHarness.ts";
import { createHarnessSetup } from "./createHarnessSetup.ts";

it("passes everything the harness requires now", async () => {
  const outcome = await runHarness(createHarnessSetup());
  expect(outcome.problems).toEqual([]);
});
