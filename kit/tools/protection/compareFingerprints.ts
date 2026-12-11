import type { ProtectedChange } from "./ProtectedChange.ts";

export function compareFingerprints(
  approved: Readonly<Record<string, string>>,
  current: Readonly<Record<string, string>>,
): ReadonlyArray<ProtectedChange> {
  const paths = [...new Set([...Object.keys(approved), ...Object.keys(current)])].sort((a, b) =>
    a.localeCompare(b),
  );
  return paths.flatMap((path): ReadonlyArray<ProtectedChange> => {
    const before = approved[path];
    const now = current[path];
    if (before === now) {
      return [];
    }
    if (before === undefined) {
      return [{ path, change: "added" }];
    }
    return [{ path, change: now === undefined ? "removed" : "changed" }];
  });
}
