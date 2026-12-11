import { escapeHtml } from "./escapeHtml.ts";
import { REPORT_STYLE } from "./REPORT_STYLE.ts";
import type { ReportInput } from "./ReportInput.ts";
import { budgetTable } from "./budgetTable.ts";
import { invariantTable } from "./invariantTable.ts";
import { scenarioTable } from "./scenarioTable.ts";

function summaryOf({ outcome }: ReportInput): string {
  const required = outcome.runs.filter(({ isRequired }) => isRequired);
  const passing = required.filter(({ result }) => result.status === "passes");
  const mode = outcome.isPhaseEnd ? "phase-end run" : "ordinary run";
  const verdict = outcome.problems.length === 0 ? "passes" : "fails";
  return `<p>The harness <strong>${verdict}</strong> (${mode}). Required scenarios passing: ${String(passing.length)} of ${String(required.length)}; all scenarios: ${String(outcome.runs.length)}.</p>`;
}

function problemList(problems: ReadonlyArray<string>): string {
  if (problems.length === 0) {
    return "<p>None.</p>";
  }
  return `<ul>${problems.map((problem) => `<li>${escapeHtml(problem)}</li>`).join("")}</ul>`;
}

export function buildReport(input: ReportInput): string {
  const { outcome, projectSections, generatedAt } = input;
  const sections = projectSections
    .map(({ title, html }) => `<h2>${escapeHtml(title)}</h2>${html}`)
    .join("");
  return [
    "<!DOCTYPE html>",
    '<html lang="en"><head><meta charset="utf-8"><title>Harness report</title>',
    `<style>${REPORT_STYLE}</style></head><body>`,
    `<h1>Harness report</h1><p>Generated ${escapeHtml(generatedAt)}.</p>`,
    summaryOf(input),
    `<h2>Problems</h2>${problemList(outcome.problems)}`,
    `<h2>Scenarios</h2>${scenarioTable(outcome.runs)}`,
    `<h2>Invariants</h2>${invariantTable(outcome.invariants)}`,
    `<h2>Budgets</h2>${budgetTable(outcome.budgets)}`,
    sections,
    "</body></html>",
    "",
  ].join("\n");
}
