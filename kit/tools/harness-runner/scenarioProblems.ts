import type { RequiredNow } from "../harness-check/RequiredNow.ts";
import type { ScenarioRun } from "./ScenarioRun.ts";

function runProblems({ scenario, result, isRequired }: ScenarioRun): ReadonlyArray<string> {
  const label = `required scenario "${scenario.file}: ${scenario.name}"`;
  if (!isRequired || result.status === "passes") {
    return [];
  }
  return result.status === "fails"
    ? [`${label} fails: ${result.problems.join("; ")}`]
    : [`${label} cannot run yet: ${result.missing.join(", ")}`];
}

export function scenarioProblems(
  runs: ReadonlyArray<ScenarioRun>,
  required: RequiredNow,
): ReadonlyArray<string> {
  const missing = required.scenarios
    .filter(
      ({ file, name }) =>
        !runs.some(({ scenario }) => scenario.file === file && scenario.name === name),
    )
    .map(({ file, name }) => `required scenario "${file}: ${name}" does not exist`);
  return [...missing, ...runs.flatMap(runProblems)];
}
