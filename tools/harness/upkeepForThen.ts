import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";
import type { TribeView } from "../../src/shared/TribeView.ts";
import type { UpkeepCost } from "../../src/shared/UpkeepCost.ts";
import { countsAboveZero } from "./countsAboveZero.ts";

function valuesForThen({
  upkeep,
  upkeepLevel,
  upkeepCost,
}: TribeView): Readonly<Record<string, unknown>> {
  const forUnits: UpkeepCost = { Food: upkeep.foodForUnits, Culture: 0, Opportunity: 0 };
  return {
    level: upkeepLevel,
    for_units: countsAboveZero(forUnits),
    for_level: countsAboveZero(upkeepCost),
    total: countsAboveZero(upkeep.total),
    parts: upkeep.parts,
    parts_add_up_to: upkeep.partsAddUpTo,
  };
}

export function upkeepForThen(
  tribe: TribeView,
  expected: unknown,
): Readonly<Record<string, unknown>> {
  const values = valuesForThen(tribe);
  const expectedFields = isRecord(expected) ? Object.keys(expected) : [];
  return Object.fromEntries(expectedFields.map((field) => [field, values[field]]));
}
