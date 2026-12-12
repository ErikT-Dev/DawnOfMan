import { existsSync, readFileSync } from "node:fs";
import * as v from "valibot";
import { PHASE_STATISTICS_SCHEMA } from "./PHASE_STATISTICS_SCHEMA.ts";
import type { PhaseStatistics } from "./PhaseStatistics.ts";

export function readStatistics(file: string): readonly PhaseStatistics[] {
  return existsSync(file)
    ? v.parse(PHASE_STATISTICS_SCHEMA, JSON.parse(readFileSync(file, "utf8")))
    : [];
}
