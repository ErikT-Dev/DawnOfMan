import type { KitSettings } from "./KitSettings.ts";
import type { PathProtection } from "./PathProtection.ts";
import { matchesPathEntry } from "./matchesPathEntry.ts";

const PROTECTED_CONFIG = [
  /^tsconfig[^/]*\.json$/,
  /^eslint\.config\./,
  /^\.dependency-cruiser\./,
  /^knip\./,
  /^vitest\.config\./,
  /^playwright\.config\./,
  /^\.prettierrc/,
  /^\.prettierignore$/,
  /^\.size-limit\./,
  /^\.secretlint/,
  /^\.jscpd\./,
  /^\.claude\//,
  /^kit\//,
  /^kit\.json$/,
];

const GENERATED_OUTPUT = [
  /^dist\//,
  /^coverage\//,
  /^harness\/report\.html$/,
  /^harness\/coverage\.md$/,
];

export function protectionOf(projectPath: string, settings: KitSettings): PathProtection {
  if (projectPath.startsWith("../")) {
    return { kind: "free" };
  }
  if (
    PROTECTED_CONFIG.some((pattern) => pattern.test(projectPath)) ||
    settings.protectedPaths.some((entry) => matchesPathEntry(projectPath, entry))
  ) {
    return {
      kind: "deny",
      reason: `${projectPath} is a protected check config, Claude Code config or kit file (kit/rules/workflow.md WF-04). Propose the change in chat.`,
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
