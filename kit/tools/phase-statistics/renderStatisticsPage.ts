import type { PhaseStatistics } from "./PhaseStatistics.ts";

function millions(tokens: number): string {
  return `${(tokens / 1_000_000).toFixed(1)} M`;
}

function duration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  return `${String(hours)} h ${String(minutes % 60).padStart(2, "0")} min`;
}

function percent(part: number, whole: number): string {
  return whole === 0 ? "0 %" : `${String(Math.round((100 * part) / whole))} %`;
}

function weeklyUsage(row: PhaseStatistics): string {
  if (row.weeklyUsageAtStart === null || row.weeklyUsageAtEnd === null) {
    return "not noted";
  }
  const used = row.weeklyUsageAtEnd - row.weeklyUsageAtStart;
  return `${String(used)} % (${String(row.weeklyUsageAtStart)} → ${String(row.weeklyUsageAtEnd)})`;
}

function tableRow(row: PhaseStatistics): string {
  const finished = new Date(row.lastActivity).toISOString().slice(0, 10);
  const cells = [
    `${row.phase} ${row.name}`,
    finished,
    duration(row.activeMinutes),
    String(row.helpers),
    millions(row.tokens - row.cacheReadTokens),
    millions(row.outputTokens),
    millions(row.cacheReadTokens),
    percent(row.tokensByModel["opus"] ?? 0, row.tokens),
    weeklyUsage(row),
  ];
  return `| ${cells.join(" | ")} |`;
}

const HEADER = [
  "# Phase statistics",
  "",
  "How much Claude work each phase took, measured from Claude Code's session logs on the machine",
  "that built it (`npm run phase-statistics -- --phase NN`). Written by the coordinator when a",
  "phase is done.",
  "",
  "- **Active time:** time Claude was working, coordinator and helpers together. Waits for the",
  "  owner's answers and gaps of more than 10 minutes with no activity (a usage limit, a pause)",
  "  are left out.",
  "- **New tokens:** tokens sent to the model fresh or written to the prompt cache, plus the",
  "  model's output; **output tokens** are the output alone. **Cache reads** are tokens read",
  "  again from the prompt cache, which count much less against usage than new tokens. **Opus**",
  "  is Opus models' share of all tokens; the rest is Sonnet and others.",
  "- **Weekly usage:** the change in the plan's weekly usage (`/usage` in Claude Code), noted by",
  "  the owner at the phase's start and end; other work in the same days counts in it too.",
  "",
  "| Phase | Finished | Active time | Helpers | New tokens | Output tokens | Cache reads | Opus | Weekly usage |",
  "|---|---|---|---|---|---|---|---|---|",
];

export function renderStatisticsPage(rows: readonly PhaseStatistics[]): string {
  const sorted = [...rows].sort((first, second) => first.phase.localeCompare(second.phase));
  return [...HEADER, ...sorted.map(tableRow), ""].join("\n");
}
