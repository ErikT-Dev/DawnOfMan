import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";

export function recordListField(
  entry: Readonly<Record<string, unknown>>,
  key: string,
): ReadonlyArray<Readonly<Record<string, unknown>>> {
  const value = entry[key];
  const records = Array.isArray(value) ? value.filter(isRecord) : undefined;
  if (records === undefined || !Array.isArray(value) || records.length !== value.length) {
    throw new Error(`Expected a list of entries in the field ${key}`);
  }
  return records;
}
