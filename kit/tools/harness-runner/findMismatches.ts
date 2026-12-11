import { isRecord } from "../harness-check/isRecord.ts";

function describeValue(value: unknown): string {
  return value === undefined ? "nothing" : JSON.stringify(value);
}

function mismatch(path: string, expected: unknown, actual: unknown): ReadonlyArray<string> {
  return [`${path}: expected ${describeValue(expected)}, got ${describeValue(actual)}`];
}

export function findMismatches(
  expected: unknown,
  actual: unknown,
  path: string,
): ReadonlyArray<string> {
  if (Array.isArray(expected)) {
    if (!Array.isArray(actual) || actual.length !== expected.length) {
      return mismatch(path, expected, actual);
    }
    const actualItems: ReadonlyArray<unknown> = actual;
    return expected.flatMap((item: unknown, index) =>
      findMismatches(item, actualItems[index], `${path}[${String(index)}]`),
    );
  }
  if (isRecord(expected)) {
    if (!isRecord(actual)) {
      return mismatch(path, expected, actual);
    }
    return Object.entries(expected).flatMap(([key, value]) =>
      findMismatches(value, actual[key], `${path}.${key}`),
    );
  }
  return Object.is(expected, actual) ? [] : mismatch(path, expected, actual);
}
