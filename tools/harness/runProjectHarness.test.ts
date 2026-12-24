import { afterAll, expect, it } from "vitest";
import { isPhaseEndRun } from "../../kit/tools/harness-check/isPhaseEndRun.ts";
import { runHarness } from "../../kit/tools/harness-runner/runHarness.ts";
import { playSimulation } from "../simulator/playSimulation.ts";
import { createHarnessSetup } from "./createHarnessSetup.ts";
import { SITE_SERVER } from "./SITE_SERVER.ts";

afterAll(async () => {
  await SITE_SERVER.close();
});

it("passes everything the harness requires now", async () => {
  const playedWhileScenariosRun = playSimulation(isPhaseEndRun());
  const outcome = await runHarness(createHarnessSetup(async () => playedWhileScenariosRun));
  expect(outcome.problems).toEqual([]);
});
