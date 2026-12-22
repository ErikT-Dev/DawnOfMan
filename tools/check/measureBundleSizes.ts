import { spawnSync } from "node:child_process";
import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";

const BYTES_PER_KB = 1000;
const BUDGET_IN_NAME = /\(([a-z-]+)\)$/;

function measurementOf(entry: unknown): ReadonlyArray<readonly [string, number]> {
  if (!isRecord(entry)) {
    return [];
  }
  const { name, size } = entry;
  const budget = typeof name === "string" ? BUDGET_IN_NAME.exec(name)?.[1] : undefined;
  return budget === undefined || typeof size !== "number"
    ? []
    : [[budget, Math.round((size / BYTES_PER_KB) * 100) / 100]];
}

export function measureBundleSizes(): Readonly<Record<string, number>> {
  const result = spawnSync("npx size-limit --json", { shell: true, encoding: "utf8" });
  if (result.status !== 0) {
    return {};
  }
  const entries: unknown = JSON.parse(result.stdout);
  return Object.fromEntries(Array.isArray(entries) ? entries.flatMap(measurementOf) : []);
}
