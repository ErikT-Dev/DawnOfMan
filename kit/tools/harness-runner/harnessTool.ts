import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { HARNESS_PATHS } from "../harness-check/HARNESS_PATHS.ts";
import { isRecord } from "../harness-check/isRecord.ts";
import { PHASE_END_RUN } from "../harness-check/PHASE_END_RUN.ts";

function harnessCommand(): string | undefined {
  if (!existsSync(HARNESS_PATHS.kitSettings)) {
    return undefined;
  }
  const settings: unknown = JSON.parse(readFileSync(HARNESS_PATHS.kitSettings, "utf8"));
  const harness = isRecord(settings) ? settings["harness"] : undefined;
  const command = isRecord(harness) ? harness["command"] : undefined;
  return typeof command === "string" && command !== "" ? command : undefined;
}

const command = harnessCommand();
if (command === undefined) {
  console.log(
    "kit.json has no harness.command yet: the project wires its harness runner in first.",
  );
  process.exitCode = 1;
} else {
  const isPhaseEnd = process.argv.includes("--phase-end");
  const result = spawnSync(command, {
    stdio: "inherit",
    shell: true,
    env: isPhaseEnd
      ? { ...process.env, [PHASE_END_RUN.variable]: PHASE_END_RUN.value }
      : process.env,
  });
  process.exitCode = result.status ?? 1;
}
