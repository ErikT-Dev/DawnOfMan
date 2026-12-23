import { expect, it } from "vitest";
import { runStepsTogether } from "./runStepsTogether.ts";
import { stepsOfGroup } from "./stepsOfGroup.ts";

it("reads the steps of a group that run together", () => {
  expect(stepsOfGroup("npm run lint + npm run arch")).toEqual(["npm run lint", "npm run arch"]);
  expect(stepsOfGroup("npm run test")).toEqual(["npm run test"]);
});

it("says which steps of a group failed and keeps the output of each", async () => {
  const finished = await runStepsTogether([
    'node -e "console.log(1)"',
    'node -e "console.error(2); process.exit(3)"',
  ]);
  expect(finished.map(({ isPassed }) => isPassed)).toEqual([true, false]);
  expect(finished.map(({ output }) => output.trim())).toEqual(["1", "2"]);
});

it("fails a step whose command does not exist", async () => {
  const [finished] = await runStepsTogether(["no-such-command-of-the-check"]);
  expect(finished?.isPassed).toBe(false);
});
