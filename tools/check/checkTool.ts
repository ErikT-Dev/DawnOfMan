import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { readBudgetLimits } from "../harness/readBudgetLimits.ts";
import { CHECK_MEASUREMENTS_FILE } from "./CHECK_MEASUREMENTS_FILE.ts";
import { checkTimeProblem } from "./checkTimeProblem.ts";
import { holdBlockedPorts } from "./holdBlockedPorts.ts";
import { measureBundleSizes } from "./measureBundleSizes.ts";
import { runStepsTogether } from "./runStepsTogether.ts";
import { stepsOfGroup } from "./stepsOfGroup.ts";

const MILLISECONDS_PER_MINUTE = 60_000;

async function failingStepsOf(steps: ReadonlyArray<string>): Promise<ReadonlyArray<string>> {
  if (steps.length === 1) {
    return steps.filter((step) => spawnSync(step, { stdio: "inherit", shell: true }).status !== 0);
  }
  const finished = await runStepsTogether(steps);
  for (const { output } of finished) {
    process.stdout.write(output);
  }
  return finished.filter(({ isPassed }) => !isPassed).map(({ step }) => step);
}

async function firstFailingSteps(groups: ReadonlyArray<string>): Promise<ReadonlyArray<string>> {
  for (const group of groups) {
    const failing = await failingStepsOf(stepsOfGroup(group));
    if (failing.length > 0) {
      return failing;
    }
  }
  return [];
}

function saveMeasurements(minutes: number): void {
  const measurements = { "check-time": minutes, ...measureBundleSizes() };
  mkdirSync(dirname(CHECK_MEASUREMENTS_FILE), { recursive: true });
  writeFileSync(CHECK_MEASUREMENTS_FILE, `${JSON.stringify(measurements, null, 2)}\n`);
}

function reportTimedRun(minutes: number): void {
  saveMeasurements(minutes);
  const problem = checkTimeProblem({
    minutes,
    limitMinutes: readBudgetLimits()["check-time"],
    isCi: process.env["CI"] !== undefined && process.env["CI"] !== "",
  });
  if (problem !== undefined) {
    console.log(problem);
    process.exitCode = 1;
  }
}

const checkGroups = process.argv.slice(2);
if (checkGroups.length === 0) {
  console.log("npm run check names no steps: give each step as an argument to the check tool.");
  process.exitCode = 1;
} else {
  const startedAt = performance.now();
  const releasePorts = await holdBlockedPorts();
  const failingSteps = await firstFailingSteps(checkGroups);
  await releasePorts();
  const minutes =
    Math.round(((performance.now() - startedAt) / MILLISECONDS_PER_MINUTE) * 100) / 100;
  console.log(`npm run check took ${minutes} minutes.`);
  if (failingSteps.length === 0) {
    reportTimedRun(minutes);
  } else {
    console.log(`npm run check failed at ${failingSteps.join(" and ")}.`);
    process.exitCode = 1;
  }
}
