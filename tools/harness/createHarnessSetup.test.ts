import { expect, it } from "vitest";
import { runScenario } from "../../kit/tools/harness-runner/runScenario.ts";
import { createHarnessSetup } from "./createHarnessSetup.ts";

it("reports a game scenario as not yet, naming what no driver handles", async () => {
  const outcome = await runScenario(
    {
      file: "scoring",
      number: 1,
      name: "The winners of the match",
      covers: ["T6.2"],
      given: { players: 2 },
      when: [{ action: "end_turn" }],
      then: { winners: [1] },
    },
    createHarnessSetup().drivers,
  );
  expect(outcome.result).toEqual({ status: "not_yet", missing: ["then winners"] });
});
