import { HARNESS_PATHS } from "./HARNESS_PATHS.ts";
import type { HarnessFiles } from "./HarnessFiles.ts";
import type { HarnessProblem } from "./HarnessProblem.ts";
import { fileKeyOf } from "./fileKeyOf.ts";
import { isRecord } from "./isRecord.ts";
import { readIdentifiedEntries } from "./readIdentifiedEntries.ts";
import type { RequiredList } from "./RequiredList.ts";

function missing(where: string, what: string): HarnessProblem {
  return { file: HARNESS_PATHS.required, where, message: `no ${what} has this name` };
}

export function checkRequiredNamesExist(
  files: HarnessFiles,
  required: RequiredList,
): ReadonlyArray<HarnessProblem> {
  const scenarioKeys = new Set(
    files.scenarioFiles.flatMap((scenarioFile) =>
      scenarioFile.scenarios.flatMap((scenario) =>
        isRecord(scenario) && typeof scenario["name"] === "string"
          ? [`${fileKeyOf(scenarioFile.path)}: ${scenario["name"]}`]
          : [],
      ),
    ),
  );
  const invariantIds = new Set(readIdentifiedEntries(files.invariants).map(({ id }) => id));
  const budgetIds = new Set(readIdentifiedEntries(files.budgets).map(({ id }) => id));
  return [
    ...required.scenarios
      .map(({ file, name }) => `${file}: ${name}`)
      .filter((key) => !scenarioKeys.has(key))
      .map((key) => missing(key, "scenario")),
    ...required.invariants
      .filter(({ id }) => !invariantIds.has(id))
      .map(({ id }) => missing(id, "invariant")),
    ...required.budgets
      .filter(({ id }) => !budgetIds.has(id))
      .map(({ id }) => missing(id, "budget")),
  ];
}
