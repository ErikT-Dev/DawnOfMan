import type { RequiredListReading } from "./RequiredListReading.ts";
import { isRecord } from "./isRecord.ts";

function isStringList(value: unknown): value is ReadonlyArray<string> {
  return Array.isArray(value) && value.every((entry: unknown) => typeof entry === "string");
}

function scenarioListProblems(scenarios: unknown): ReadonlyArray<string> {
  if (!isRecord(scenarios)) {
    return ["required.yaml scenarios: must be a map from scenario file to a list of names"];
  }
  return Object.entries(scenarios)
    .filter(([, names]) => !isStringList(names))
    .map(([file]) => `required.yaml scenarios.${file}: must be a list of names`);
}

export function readRequiredList(parsed: unknown): RequiredListReading {
  if (!isRecord(parsed)) {
    return { isOk: false, error: ["required.yaml: must have scenarios, invariants and budgets"] };
  }
  const { scenarios, invariants, budgets } = parsed;
  const problems = [
    ...scenarioListProblems(scenarios),
    ...(isStringList(invariants) ? [] : ["required.yaml invariants: must be a list of ids"]),
    ...(isStringList(budgets) ? [] : ["required.yaml budgets: must be a list of ids"]),
  ];
  if (
    problems.length > 0 ||
    !isRecord(scenarios) ||
    !isStringList(invariants) ||
    !isStringList(budgets)
  ) {
    return { isOk: false, error: problems };
  }
  return {
    isOk: true,
    value: {
      scenarios: Object.entries(scenarios).flatMap(([file, names]) =>
        isStringList(names) ? names.map((name) => ({ file, name })) : [],
      ),
      invariants,
      budgets,
    },
  };
}
