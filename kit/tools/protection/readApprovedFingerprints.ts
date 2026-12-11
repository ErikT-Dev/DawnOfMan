import { existsSync, readFileSync } from "node:fs";
import { APPROVAL_FILE } from "./APPROVAL_FILE.ts";
import { isRecord } from "./isRecord.ts";

export function readApprovedFingerprints(): Readonly<Record<string, string>> {
  if (!existsSync(APPROVAL_FILE)) {
    return {};
  }
  const parsed: unknown = JSON.parse(readFileSync(APPROVAL_FILE, "utf8"));
  const approved = isRecord(parsed) ? parsed["approved"] : undefined;
  if (!isRecord(approved)) {
    return {};
  }
  return Object.fromEntries(
    Object.entries(approved).filter(
      (entry): entry is [string, string] => typeof entry[1] === "string",
    ),
  );
}
