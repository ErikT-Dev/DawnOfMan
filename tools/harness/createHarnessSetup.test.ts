import { expect, it } from "vitest";
import { runScenario } from "../../kit/tools/harness-runner/runScenario.ts";
import { createHarnessSetup } from "./createHarnessSetup.ts";

it("reports a game scenario as not yet, naming what no driver handles", async () => {
  const outcome = await runScenario(
    {
      file: "working",
      number: 1,
      name: "Foraging a hex",
      covers: ["W1.1"],
      given: { players: 2 },
      when: [{ action: "forage", at: "0,0" }],
      then: { round: 1 },
    },
    createHarnessSetup().drivers,
  );
  expect(outcome.result).toEqual({ status: "not_yet", missing: ["step forage"] });
});
