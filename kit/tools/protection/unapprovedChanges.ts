import { compareFingerprints } from "./compareFingerprints.ts";
import { currentFingerprints } from "./currentFingerprints.ts";
import type { ProtectedChange } from "./ProtectedChange.ts";
import { readApprovedFingerprints } from "./readApprovedFingerprints.ts";

export function unapprovedChanges(): ReadonlyArray<ProtectedChange> {
  return compareFingerprints(readApprovedFingerprints(), currentFingerprints());
}
