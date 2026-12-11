import type { KitSettings } from "./KitSettings.ts";
import { matchesPathEntry } from "./matchesPathEntry.ts";
import { PROTECTED_PATTERNS } from "./PROTECTED_PATTERNS.ts";

export function isProtectedPath(projectPath: string, settings: KitSettings): boolean {
  return (
    PROTECTED_PATTERNS.some((pattern) => pattern.test(projectPath)) ||
    settings.protectedPaths.some((entry) => matchesPathEntry(projectPath, entry))
  );
}
