import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { readBudgetLimits } from "../harness/readBudgetLimits.ts";
import { CHECK_MEASUREMENTS_FILE } from "./CHECK_MEASUREMENTS_FILE.ts";
import { checkTimeProblem } from "./checkTimeProblem.ts";
import { measureInitialDownload } from "./measureInitialDownload.ts";

const MILLISECONDS_PER_MINUTE = 60_000;

function firstFailingStep(steps: ReadonlyArray<string>): string | undefined {
  return steps.find((step) => spawnSync(step, { stdio: "inherit", shell: true }).status !== 0);
}

function saveMeasurements(minutes: number): void {
  const initialDownload = measureInitialDownload();
  const measurements = {
    "check-time": minutes,
    ...(initialDownload === undefined ? {} : { "initial-download": initialDownload }),
  };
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

const checkSteps = process.argv.slice(2);
if (checkSteps.length === 0) {
  console.log("npm run check names no steps: give each step as an argument to the check tool.");
  process.exitCode = 1;
} else {
  const startedAt = performance.now();
  const failingStep = firstFailingStep(checkSteps);
  const minutes =
    Math.round(((performance.now() - startedAt) / MILLISECONDS_PER_MINUTE) * 100) / 100;
  console.log(`npm run check took ${minutes} minutes.`);
  if (failingStep === undefined) {
    reportTimedRun(minutes);
  } else {
    console.log(`npm run check failed at ${failingStep}.`);
    process.exitCode = 1;
  }
}
