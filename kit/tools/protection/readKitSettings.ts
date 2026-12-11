import { existsSync, readFileSync } from "node:fs";
import type { KitSettings } from "./KitSettings.ts";
import { isRecord } from "./isRecord.ts";

const KIT_SETTINGS_FILE = "kit.json";

export function readKitSettings(): KitSettings {
  if (!existsSync(KIT_SETTINGS_FILE)) {
    return { protectedPaths: [], generatedPaths: [] };
  }
  const parsed: unknown = JSON.parse(readFileSync(KIT_SETTINGS_FILE, "utf8"));
  if (!isRecord(parsed)) {
    return { protectedPaths: [], generatedPaths: [] };
  }
  return {
    protectedPaths: stringsOf(parsed["protectedPaths"]),
    generatedPaths: stringsOf(parsed["generatedPaths"]),
  };
}

function stringsOf(value: unknown): ReadonlyArray<string> {
  return Array.isArray(value)
    ? value.filter((entry: unknown): entry is string => typeof entry === "string")
    : [];
}
