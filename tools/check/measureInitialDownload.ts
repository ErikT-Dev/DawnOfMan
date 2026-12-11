import { spawnSync } from "node:child_process";
import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";

const BYTES_PER_KB = 1000;

export function measureInitialDownload(): number | undefined {
  const result = spawnSync("npx size-limit --json", { shell: true, encoding: "utf8" });
  if (result.status !== 0) {
    return undefined;
  }
  const entries: unknown = JSON.parse(result.stdout);
  const first: unknown = Array.isArray(entries) ? entries[0] : undefined;
  const size = isRecord(first) ? first["size"] : undefined;
  return typeof size === "number" ? Math.round((size / BYTES_PER_KB) * 100) / 100 : undefined;
}
