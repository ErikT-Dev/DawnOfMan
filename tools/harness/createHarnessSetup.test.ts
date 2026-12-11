import { expect, it } from "vitest";
import { runScenario } from "../../kit/tools/harness-runner/runScenario.ts";
import { createHarnessSetup } from "./createHarnessSetup.ts";

it("reports a game scenario as not yet, naming what no driver handles", async () => {
  const outcome = await runScenario(
    {
      file: "moving",
      number: 1,
      name: "Moving to a neighbouring hex",
      covers: ["U4.1"],
      given: { players: 2 },
      when: [{ do: "move", from: "0,0", to: "1,0" }],
      then: { round: 1 },
    },
    createHarnessSetup().drivers,
  );
  expect(outcome.result).toEqual({
    status: "not_yet",
    missing: ["given players", "step do", "then round"],
  });
});
