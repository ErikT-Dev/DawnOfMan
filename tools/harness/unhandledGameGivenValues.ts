import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";

const TRIBE_FIELDS = new Set(["units", "action"]);
const UNIT_FIELDS = new Set(["kind", "at", "moves_used"]);

function unhandledKeys(
  value: unknown,
  handled: ReadonlySet<string>,
  label: string,
): ReadonlyArray<string> {
  return isRecord(value)
    ? Object.keys(value)
        .filter((key) => !handled.has(key))
        .map((key) => `${label}.${key}`)
    : [];
}

function unhandledInTribe(tribe: unknown): ReadonlyArray<string> {
  const units: unknown = isRecord(tribe) ? tribe["units"] : undefined;
  const unitList: ReadonlyArray<unknown> = Array.isArray(units) ? units : [];
  return [
    ...unhandledKeys(tribe, TRIBE_FIELDS, "given tribes"),
    ...unitList.flatMap((unit) => unhandledKeys(unit, UNIT_FIELDS, "given tribes.units")),
  ];
}

export function unhandledGameGivenValues(
  given: Readonly<Record<string, unknown>>,
): ReadonlyArray<string> {
  const tribes = given["tribes"];
  const missing = isRecord(tribes) ? Object.values(tribes).flatMap(unhandledInTribe) : [];
  return [...new Set(missing)];
}
