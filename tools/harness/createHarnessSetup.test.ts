import { expect, it } from "vitest";
import { runScenario } from "../../kit/tools/harness-runner/runScenario.ts";
import { createHarnessSetup } from "./createHarnessSetup.ts";

it("reports a game scenario as not yet, naming what no driver handles", async () => {
  const outcome = await runScenario(
    {
      file: "scouting",
      number: 1,
      name: "Scouting a face-down hex",
      covers: ["U6.1"],
      given: { players: 2 },
      when: [{ action: "scout", unit: "0,0", reveal: ["1,0"] }],
      then: { round: 1 },
    },
    createHarnessSetup().drivers,
  );
  expect(outcome.result).toEqual({ status: "not_yet", missing: ["step scout"] });
});
