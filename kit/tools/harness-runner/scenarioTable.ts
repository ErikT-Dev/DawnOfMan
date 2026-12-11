import { reportRow } from "./reportRow.ts";
import { reportStatusOf } from "./reportStatusOf.ts";
import type { ScenarioRun } from "./ScenarioRun.ts";

function detailsOf({ result }: ScenarioRun): string {
  if (result.status === "fails") {
    return result.problems.join("; ");
  }
  return result.status === "not_yet" ? `missing: ${result.missing.join(", ")}` : "";
}

export function scenarioTable(runs: ReadonlyArray<ScenarioRun>): string {
  const rows = runs.map((run) =>
    reportRow(
      [run.scenario.file, String(run.scenario.number), run.scenario.name, detailsOf(run)],
      reportStatusOf(run),
    ),
  );
  return `<table><tr><th>File</th><th>#</th><th>Scenario</th><th>Details</th><th>Status</th></tr>${rows.join("")}</table>`;
}
