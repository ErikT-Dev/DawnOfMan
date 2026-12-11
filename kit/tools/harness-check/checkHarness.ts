import { writeFileSync } from "node:fs";
import { buildCoverage } from "./buildCoverage.ts";
import { checkCoveredRulesExist } from "./checkCoveredRulesExist.ts";
import { checkEverythingRequired } from "./checkEverythingRequired.ts";
import { checkFieldsDocumented } from "./checkFieldsDocumented.ts";
import { checkPhasesExist } from "./checkPhasesExist.ts";
import { checkRequiredNamesExist } from "./checkRequiredNamesExist.ts";
import { checkScenarioFormat } from "./checkScenarioFormat.ts";
import { checkUniqueNames } from "./checkUniqueNames.ts";
import { HARNESS_PATHS } from "./HARNESS_PATHS.ts";
import type { HarnessFiles } from "./HarnessFiles.ts";
import type { HarnessProblem } from "./HarnessProblem.ts";
import { loadHarnessFiles } from "./loadHarnessFiles.ts";
import type { ProjectHarnessCheck } from "./ProjectHarnessCheck.ts";
import { readRequiredList } from "./readRequiredList.ts";
import { readRequiredNow } from "./readRequiredNow.ts";

function requiredListProblems(files: HarnessFiles): ReadonlyArray<HarnessProblem> {
  const reading = readRequiredList(files.required);
  if (!reading.isOk) {
    return reading.error.map((message) => ({
      file: HARNESS_PATHS.required,
      where: "whole file",
      message,
    }));
  }
  return [
    ...checkEverythingRequired(files, reading.value),
    ...checkRequiredNamesExist(files, reading.value),
    ...checkPhasesExist(files, reading.value),
  ];
}

export function checkHarness(projectChecks: ReadonlyArray<ProjectHarnessCheck>): number {
  const { files, problems: loadProblems } = loadHarnessFiles();
  const coverage = buildCoverage(files);
  writeFileSync(HARNESS_PATHS.coverage, coverage.markdown);
  const problems: ReadonlyArray<HarnessProblem> = [
    ...loadProblems,
    ...checkScenarioFormat(files),
    ...checkUniqueNames(files),
    ...checkCoveredRulesExist(files),
    ...requiredListProblems(files),
    ...checkFieldsDocumented(files),
    ...projectChecks.flatMap((check) => check(files)),
    ...coverage.gaps.map((rule) => ({
      file: HARNESS_PATHS.coverage,
      where: rule,
      message: coverage.waiting.includes(rule)
        ? "no scenario covers this rule, and its exception is not approved yet"
        : "no scenario covers this rule",
    })),
  ];
  for (const problem of problems) {
    console.log(`${problem.file} | ${problem.where} | ${problem.message}`);
  }
  const now = readRequiredNow();
  if (now.isOk) {
    console.log(
      `\nRequired now: ${String(now.value.scenarios.length)} scenarios, ${String(now.value.invariants.length)} invariants, ${String(now.value.budgets.length)} budgets.`,
    );
  }
  if (coverage.waiting.length > 0) {
    console.log(`\nExceptions waiting for the owner's approval: ${coverage.waiting.join(", ")}`);
  }
  const scenarioCount = files.scenarioFiles.reduce(
    (total, file) => total + file.scenarios.length,
    0,
  );
  console.log(
    `\nHarness check: ${String(scenarioCount)} scenarios in ${String(files.scenarioFiles.length)} files, ${String(problems.length)} problems.`,
  );
  return problems.length === 0 ? 0 : 1;
}
