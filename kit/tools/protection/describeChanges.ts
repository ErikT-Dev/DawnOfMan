import type { ProtectedChange } from "./ProtectedChange.ts";

export function describeChanges(changes: ReadonlyArray<ProtectedChange>): string {
  return changes.map(({ path, change }) => `  ${change}: ${path}`).join("\n");
}
