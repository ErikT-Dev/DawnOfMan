import { expect, it } from "vitest";
import { runScenario } from "../../kit/tools/harness-runner/runScenario.ts";
import { playSimulation } from "../simulator/playSimulation.ts";
import { createHarnessSetup } from "./createHarnessSetup.ts";
import { SITE_DRIVER } from "./SITE_DRIVER.ts";

it("reports a game scenario as not yet, naming what no driver handles", async () => {
  const outcome = await runScenario(
    {
      file: "scoring",
      number: 1,
      name: "The record of the match",
      covers: ["HI1.1"],
      given: { players: 2 },
      when: [{ action: "end_turn" }],
      then: { records: [] },
    },
    createHarnessSetup(playSimulation, SITE_DRIVER).drivers,
  );
  expect(outcome.result).toEqual({ status: "not_yet", missing: ["then records"] });
});
