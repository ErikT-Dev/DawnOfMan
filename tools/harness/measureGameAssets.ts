import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import type { BudgetMeasurement } from "../../kit/tools/harness-runner/BudgetMeasurement.ts";

const BYTES_PER_MB = 1_000_000;

export function measureGameAssets(folder: string): ReadonlyArray<BudgetMeasurement> {
  const files = existsSync(folder) ? readdirSync(folder, { recursive: true, encoding: "utf8" }) : [];
  const bytes = files
    .map((file) => statSync(join(folder, file)))
    .filter((entry) => entry.isFile())
    .reduce((total, entry) => total + entry.size, 0);
  return [{ budget: "game-assets", value: Math.round((bytes / BYTES_PER_MB) * 100) / 100 }];
}
