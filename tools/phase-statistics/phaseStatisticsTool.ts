import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { format } from "prettier";
import { measurePhase } from "./measurePhase.ts";
import { PHASE_STATISTICS_PATHS } from "./PHASE_STATISTICS_PATHS.ts";
import type { PhaseStatistics } from "./PhaseStatistics.ts";
import { readStatistics } from "./readStatistics.ts";
import { readTranscripts } from "./readTranscripts.ts";
import { renderStatisticsPage } from "./renderStatisticsPage.ts";

function usageOf(text: string | undefined, kept: number | null | undefined): number | null {
  return text === undefined ? (kept ?? null) : Number(text);
}

const { values } = parseArgs({
  options: {
    phase: { type: "string" },
    "usage-start": { type: "string" },
    "usage-end": { type: "string" },
  },
});

const phase = values.phase ?? "";
const phaseFile = readdirSync(PHASE_STATISTICS_PATHS.plan).find((file) =>
  file.startsWith(`phase-${phase}-`),
);
if (phase === "" || phaseFile === undefined) {
  throw new Error(`No phase file for phase "${phase}"; give --phase NN.`);
}
const branch = phaseFile.replace(/\.md$/, "");
const title =
  readFileSync(join(PHASE_STATISTICS_PATHS.plan, phaseFile), "utf8").split("\n")[0] ?? "";
const name = title.replace(/^# Phase \d+: /, "").trim();
const transcriptFolder = join(
  homedir(),
  ".claude",
  "projects",
  process.cwd().replace(/[^a-zA-Z0-9]/g, "-"),
);

const measurement = measurePhase(readTranscripts(transcriptFolder), branch);
const earlier = readStatistics(PHASE_STATISTICS_PATHS.data);
const before = earlier.find((row) => row.phase === phase);
const row: PhaseStatistics = {
  phase,
  name,
  ...measurement,
  weeklyUsageAtStart: usageOf(values["usage-start"], before?.weeklyUsageAtStart),
  weeklyUsageAtEnd: usageOf(values["usage-end"], before?.weeklyUsageAtEnd),
};
const rows = [...earlier.filter((other) => other.phase !== phase), row];

writeFileSync(PHASE_STATISTICS_PATHS.data, await format(JSON.stringify(rows), { parser: "json" }));
writeFileSync(
  PHASE_STATISTICS_PATHS.page,
  await format(renderStatisticsPage(rows), { parser: "markdown", proseWrap: "preserve" }),
);
console.log(
  `Phase ${phase}: ${String(row.activeMinutes)} active minutes, ${String(row.helpers)} helpers, ${String(row.tokens)} tokens.`,
);
