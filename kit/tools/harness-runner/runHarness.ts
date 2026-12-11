import { writeFileSync } from "node:fs";
import { HARNESS_PATHS } from "../harness-check/HARNESS_PATHS.ts";
import { isPhaseEndRun } from "../harness-check/isPhaseEndRun.ts";
import { loadHarnessFiles } from "../harness-check/loadHarnessFiles.ts";
import { readIdentifiedEntries } from "../harness-check/readIdentifiedEntries.ts";
import { readRequiredNow } from "../harness-check/readRequiredNow.ts";
import type { RequiredNow } from "../harness-check/RequiredNow.ts";
import { budgetProblems } from "./budgetProblems.ts";
import { budgetStatuses } from "./budgetStatuses.ts";
import { buildReport } from "./buildReport.ts";
import { buildSteadyScenarioRuns } from "./buildSteadyScenarioRuns.ts";
import type { HarnessOutcome } from "./HarnessOutcome.ts";
import type { HarnessSetup } from "./HarnessSetup.ts";
import { invariantProblems } from "./invariantProblems.ts";
import { invariantStatuses } from "./invariantStatuses.ts";
import { readBudgetEntries } from "./readBudgetEntries.ts";
import { readScenarios } from "./readScenarios.ts";
import { scenarioProblems } from "./scenarioProblems.ts";

const NOTHING_REQUIRED: RequiredNow = { scenarios: [], invariants: [], budgets: [] };

export async function runHarness(setup: HarnessSetup): Promise<HarnessOutcome> {
  const { files, problems: loadProblems } = loadHarnessFiles();
  const isPhaseEnd = isPhaseEndRun();
  const reading = readRequiredNow();
  const required = reading.isOk ? reading.value : NOTHING_REQUIRED;
  const runs = await buildSteadyScenarioRuns(readScenarios(files.scenarioFiles), required, setup);
  const project = await setup.runProjectChecks(isPhaseEnd);
  const invariants = invariantStatuses(
    readIdentifiedEntries(files.invariants),
    required.invariants,
    project.invariants,
  );
  const budgets = budgetStatuses({
    entries: readBudgetEntries(files.budgets),
    required: required.budgets,
    measurements: [...runs.flatMap(({ measurements }) => measurements), ...project.measurements],
    setup,
  });
  const problems = [
    ...loadProblems.map(({ file, where, message }) => `${file} | ${where} | ${message}`),
    ...(reading.isOk ? [] : reading.error),
    ...scenarioProblems(runs, required),
    ...invariantProblems(invariants, project.invariants),
    ...budgetProblems(budgets),
    ...project.problems,
  ];
  const outcome = { isPhaseEnd, runs, invariants, budgets, problems };
  writeFileSync(
    HARNESS_PATHS.report,
    buildReport({
      outcome,
      projectSections: project.reportSections,
      generatedAt: new Date().toISOString(),
    }),
  );
  return outcome;
}
