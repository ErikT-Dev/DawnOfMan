import { existsSync, readFileSync } from "node:fs";
import { HARNESS_PATHS } from "./HARNESS_PATHS.ts";
import type { RuleSpec } from "./RuleSpec.ts";
import { isRecord } from "./isRecord.ts";

export function readRuleSpecList(): ReadonlyArray<RuleSpec> {
  if (!existsSync(HARNESS_PATHS.kitSettings)) {
    return [];
  }
  const settings: unknown = JSON.parse(readFileSync(HARNESS_PATHS.kitSettings, "utf8"));
  const harness = isRecord(settings) ? settings["harness"] : undefined;
  const specs = isRecord(harness) ? harness["ruleSpecs"] : undefined;
  const entries: ReadonlyArray<unknown> = Array.isArray(specs) ? specs : [];
  return entries.flatMap((entry) =>
    isRecord(entry) && typeof entry["path"] === "string" && typeof entry["title"] === "string"
      ? [{ path: entry["path"], title: entry["title"] }]
      : [],
  );
}
