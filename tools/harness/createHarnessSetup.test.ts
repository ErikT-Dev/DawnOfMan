import { expect, it } from "vitest";
import { runScenario } from "../../kit/tools/harness-runner/runScenario.ts";
import { createHarnessSetup } from "./createHarnessSetup.ts";

it("reports a game scenario as not yet, naming what no driver handles", async () => {
  const outcome = await runScenario(
    {
      file: "traditions",
      number: 1,
      name: "Receiving spirit guidance",
      covers: ["TD2.1"],
      given: { players: 2 },
      when: [{ action: "receive_spirit_guidance", number: 1 }],
      then: { round: 1 },
    },
    createHarnessSetup().drivers,
  );
  expect(outcome.result).toEqual({ status: "not_yet", missing: ["step receive_spirit_guidance"] });
});
