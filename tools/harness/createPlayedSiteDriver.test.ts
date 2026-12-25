import { expect, it } from "vitest";
import { runScenario } from "../../kit/tools/harness-runner/runScenario.ts";
import type { Scenario } from "../../kit/tools/harness-runner/Scenario.ts";
import { createPlayedSiteDriver } from "./createPlayedSiteDriver.ts";
import type { PlayedSiteScenario } from "./PlayedSiteScenario.ts";

const SCENARIO: Scenario = {
  file: "rooms",
  number: 1,
  name: "Nobody is online",
  covers: ["RM1.1"],
  given: { accounts: [{ name: "Ann" }] },
  when: [{ action: "open_site", as: "Ann" }],
  then: { online: 1 },
};

const OTHER_STEP: Scenario = { ...SCENARIO, when: [{ action: "log_out", as: "Ann" }] };

const FEWER_STEPS: Scenario = { ...SCENARIO, when: [] };

const OTHER_GIVEN: Scenario = { ...SCENARIO, given: {} };

const OTHER_THEN: Scenario = { ...SCENARIO, then: { online: 2 } };

const FINISHED: PlayedSiteScenario = { kind: "finished", answers: { online: 1 }, problems: [] };

async function problemsOf(
  asked: Scenario,
  played: PlayedSiteScenario,
): Promise<ReadonlyArray<string>> {
  const driver = createPlayedSiteDriver([SCENARIO], Promise.resolve([played]));
  const { result } = await runScenario(asked, [driver]);
  return result.status === "fails" ? result.problems : [result.status];
}

it("passes a scenario whose answers are the expected ones", async () => {
  expect(await problemsOf(SCENARIO, FINISHED)).toEqual(["passes"]);
});

it("fails a scenario on a wrong answer, a problem or a stop", async () => {
  expect(await problemsOf(SCENARIO, { ...FINISHED, answers: { online: 0 } })).toHaveLength(1);
  expect(await problemsOf(SCENARIO, { ...FINISHED, problems: ["tables changed"] })).toEqual([
    "tables changed",
  ]);
  expect(await problemsOf(SCENARIO, { kind: "stopped", message: "no server" })).toEqual([
    "the site driver stopped: no server",
  ]);
});

it("fails a scenario that differs from the one played", async () => {
  const mismatch = [
    "the site driver stopped: the site scenario played beforehand is not the one the harness asks for",
  ];
  expect(await problemsOf(OTHER_GIVEN, FINISHED)).toEqual(mismatch);
  expect(await problemsOf(OTHER_STEP, FINISHED)).toEqual(mismatch);
  expect(await problemsOf(FEWER_STEPS, FINISHED)).toEqual(mismatch);
  expect(await problemsOf(OTHER_THEN, FINISHED)).toEqual(mismatch);
});

it("fails a scenario that nobody played", async () => {
  const driver = createPlayedSiteDriver([], Promise.resolve([]));
  const { result } = await runScenario(SCENARIO, [driver]);
  expect(result.status).toBe("fails");
});
