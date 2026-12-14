import { existsSync, readFileSync } from "node:fs";
import { isRecord } from "../protection/isRecord.ts";
import type { PhaseStatistics } from "./PhaseStatistics.ts";

function textField(row: Readonly<Record<string, unknown>>, key: string): string {
  const value = row[key];
  if (typeof value !== "string") {
    throw new TypeError(`A phase statistics row has no text "${key}".`);
  }
  return value;
}

function numberField(row: Readonly<Record<string, unknown>>, key: string): number {
  const value = row[key];
  if (typeof value !== "number") {
    throw new TypeError(`A phase statistics row has no number "${key}".`);
  }
  return value;
}

function usageField(row: Readonly<Record<string, unknown>>, key: string): number | null {
  return row[key] === null ? null : numberField(row, key);
}

function tokensByModelOf(value: unknown): Readonly<Record<string, number>> {
  if (!isRecord(value)) {
    throw new TypeError('A phase statistics row has no "tokensByModel".');
  }
  return Object.fromEntries(
    Object.keys(value).map((model) => [model, numberField(value, model)] as const),
  );
}

function rowOf(value: unknown): PhaseStatistics {
  if (!isRecord(value)) {
    throw new TypeError("A phase statistics row is not an object.");
  }
  return {
    phase: textField(value, "phase"),
    name: textField(value, "name"),
    activeMinutes: numberField(value, "activeMinutes"),
    helpers: numberField(value, "helpers"),
    tokens: numberField(value, "tokens"),
    cacheReadTokens: numberField(value, "cacheReadTokens"),
    outputTokens: numberField(value, "outputTokens"),
    tokensByModel: tokensByModelOf(value["tokensByModel"]),
    lastActivity: numberField(value, "lastActivity"),
    weeklyUsageAtStart: usageField(value, "weeklyUsageAtStart"),
    weeklyUsageAtEnd: usageField(value, "weeklyUsageAtEnd"),
  };
}

export function readStatistics(file: string): readonly PhaseStatistics[] {
  if (!existsSync(file)) {
    return [];
  }
  const parsed: unknown = JSON.parse(readFileSync(file, "utf8"));
  if (!Array.isArray(parsed)) {
    throw new TypeError(`${file} is not a list of phase statistics rows.`);
  }
  return parsed.map(rowOf);
}
