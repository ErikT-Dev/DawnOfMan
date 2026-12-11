import { fileKeyOf } from "../harness-check/fileKeyOf.ts";
import { isRecord } from "../harness-check/isRecord.ts";
import type { ScenarioFile } from "../harness-check/ScenarioFile.ts";
import type { Scenario } from "./Scenario.ts";
import type { ScenarioStep } from "./ScenarioStep.ts";

function recordOrEmpty(value: unknown): Readonly<Record<string, unknown>> {
  return isRecord(value) ? value : {};
}

function stepsOf(when: unknown): ReadonlyArray<ScenarioStep> {
  const steps: ReadonlyArray<unknown> = Array.isArray(when) ? when : [];
  return steps.flatMap((step): ReadonlyArray<ScenarioStep> =>
    typeof step === "string" || isRecord(step) ? [step] : [],
  );
}

function coversOf(value: unknown): ReadonlyArray<string> {
  return Array.isArray(value)
    ? value.filter((rule): rule is string => typeof rule === "string")
    : [];
}

export function readScenarios(scenarioFiles: ReadonlyArray<ScenarioFile>): ReadonlyArray<Scenario> {
  return scenarioFiles.flatMap((scenarioFile) =>
    scenarioFile.scenarios.filter(isRecord).map((scenario, index) => ({
      file: fileKeyOf(scenarioFile.path),
      number: index + 1,
      name:
        typeof scenario["name"] === "string" ? scenario["name"] : `scenario ${String(index + 1)}`,
      covers: coversOf(scenario["covers"]),
      given: recordOrEmpty(scenario["given"]),
      when: stepsOf(scenario["when"]),
      then: recordOrEmpty(scenario["then"]),
    })),
  );
}
