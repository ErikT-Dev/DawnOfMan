import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";
import type { TribeView } from "../../src/shared/TribeView.ts";

function unitsForThen(tribe: TribeView, expected: unknown): ReadonlyArray<unknown> {
  const expectedUnits: ReadonlyArray<unknown> = Array.isArray(expected) ? expected : [];
  return expectedUnits.map((expectedUnit) => {
    const at = isRecord(expectedUnit) ? expectedUnit["at"] : undefined;
    const unit = tribe.units.find((candidate) => candidate.at === at);
    return unit === undefined
      ? undefined
      : { kind: unit.kind, at: unit.at, moves_used: unit.movesUsed };
  });
}

function tribeFieldForThen(tribe: TribeView, field: string, expected: unknown): unknown {
  switch (field) {
    case "units":
      return unitsForThen(tribe, expected);
    case "action":
      return tribe.action;
    default:
      throw new Error(`the game driver does not handle then tribes.${field} yet`);
  }
}

export function tribesForThen(
  tribes: ReadonlyArray<TribeView>,
  expected: unknown,
): Readonly<Record<string, unknown>> {
  const expectedTribes = isRecord(expected) ? expected : {};
  return Object.fromEntries(
    Object.entries(expectedTribes).map(([seat, expectedTribe]) => {
      const tribe = tribes.find((candidate) => String(candidate.seat) === seat);
      const expectedFields = isRecord(expectedTribe) ? expectedTribe : {};
      return [
        seat,
        tribe === undefined
          ? undefined
          : Object.fromEntries(
              Object.entries(expectedFields).map(([field, value]) => [
                field,
                tribeFieldForThen(tribe, field, value),
              ]),
            ),
      ];
    }),
  );
}
