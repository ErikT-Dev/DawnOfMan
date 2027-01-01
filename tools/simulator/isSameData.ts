import { isDeepStrictEqual } from "node:util";

type PlainRecord = Readonly<Record<string, unknown>>;

function isPlainRecord(value: unknown): value is PlainRecord {
  return (
    typeof value === "object" &&
    value !== null &&
    Object.getPrototypeOf(value) === Object.prototype &&
    Object.getOwnPropertySymbols(value).length === 0
  );
}

function isSameList(first: ReadonlyArray<unknown>, second: ReadonlyArray<unknown>): boolean {
  return (
    first.length === second.length &&
    first.every((value, index) => isSameData(value, second[index]))
  );
}

function isSameRecord(first: PlainRecord, second: PlainRecord): boolean {
  const fields = Object.keys(first);
  return (
    fields.length === Object.keys(second).length &&
    fields.every((field) => Object.hasOwn(second, field) && isSameData(first[field], second[field]))
  );
}

export function isSameData(first: unknown, second: unknown): boolean {
  if (Object.is(first, second)) {
    return true;
  }
  if (Array.isArray(first) && Array.isArray(second)) {
    return isSameList(first, second);
  }
  return isPlainRecord(first) && isPlainRecord(second)
    ? isSameRecord(first, second)
    : isDeepStrictEqual(first, second);
}
