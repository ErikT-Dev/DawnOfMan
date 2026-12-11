import { APPROVAL_FILE } from "../protection/APPROVAL_FILE.ts";
import type { KitSettings } from "../protection/KitSettings.ts";
import { matchesPathEntry } from "../protection/matchesPathEntry.ts";
import type { PathProtection } from "./PathProtection.ts";

const GENERATED_OUTPUT = [
  /^dist\//,
  /^coverage\//,
  /^harness\/report\.html$/,
  /^harness\/coverage\.md$/,
];

export function protectionOf(projectPath: string, settings: KitSettings): PathProtection {
  if (projectPath === APPROVAL_FILE) {
    return {
      kind: "deny",
      reason: `${APPROVAL_FILE} records the owner's approvals and is written only by the approval command (kit/rules/workflow.md WF-04).`,
    };
  }
  if (
    GENERATED_OUTPUT.some((pattern) => pattern.test(projectPath)) ||
    settings.generatedPaths.some((entry) => matchesPathEntry(projectPath, entry))
  ) {
    return {
      kind: "deny",
      reason: `${projectPath} is generated output. Change the source and regenerate it.`,
    };
  }
  return { kind: "free" };
}
