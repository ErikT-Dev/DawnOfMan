import { spawnSync } from "node:child_process";
import type { CommandRunner } from "./CommandRunner.ts";
import { RELEASE_SETTINGS } from "./RELEASE_SETTINGS.ts";

const { commandTimeoutMs, secretVariable } = RELEASE_SETTINGS;

export function runCommand(
  ...[command, parameters]: Parameters<CommandRunner>
): ReturnType<CommandRunner> {
  const { error, status, stdout, stderr } = spawnSync(command, [...parameters], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    timeout: commandTimeoutMs,
    maxBuffer: 64 * 1024 * 1024,
    env: {
      ...process.env,
      [secretVariable]: undefined,
      GIT_TERMINAL_PROMPT: "0",
      GCM_INTERACTIVE: "never",
    },
  });
  if (error !== undefined) {
    return { isDone: false, output: "", errors: error.message };
  }
  return { isDone: status === 0, output: stdout, errors: stderr };
}
