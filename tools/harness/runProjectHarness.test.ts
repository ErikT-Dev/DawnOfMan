import { expect, it } from "vitest";
import { isPhaseEndRun } from "../../kit/tools/harness-check/isPhaseEndRun.ts";
import { runHarness } from "../../kit/tools/harness-runner/runHarness.ts";
import { playSimulation } from "../simulator/playSimulation.ts";
import { createHarnessSetup } from "./createHarnessSetup.ts";
import { createPlayedSiteDriver } from "./createPlayedSiteDriver.ts";
import { playSiteScenarios } from "./playSiteScenarios.ts";
import { readSiteScenarios } from "./readSiteScenarios.ts";
import { withTimeLogged } from "./withTimeLogged.ts";

it("passes everything the harness requires now", async () => {
  const siteScenarios = readSiteScenarios();
  const siteDriver = createPlayedSiteDriver(
    siteScenarios,
    withTimeLogged("The site scenarios", playSiteScenarios(siteScenarios)),
  );
  const playedWhileScenariosRun = withTimeLogged(
    "The simulation",
    playSimulation(isPhaseEndRun()),
  );
  const outcome = await runHarness(
    createHarnessSetup(async () => playedWhileScenariosRun, siteDriver),
  );
  expect(outcome.problems).toEqual([]);
});
