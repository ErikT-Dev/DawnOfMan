import type { ActionCheck } from "../shared/ActionCheck";
import type { UnitActionCheck } from "../shared/UnitActionCheck";
import { checkOfAttempt } from "./checkOfAttempt";
import { TRAIN_COST } from "./TRAIN_COST";
import { TRAINED_KINDS } from "./TRAINED_KINDS";
import { trainUnit } from "./trainUnit";
import type { UnitInMatch } from "./UnitInMatch";

export function trainChecksOf(
  { state, tribe, unit }: UnitInMatch,
  turnRefusal: ActionCheck | undefined,
): ReadonlyArray<UnitActionCheck> {
  if (TRAINED_KINDS[unit.kind] === null) {
    return [];
  }
  const check =
    turnRefusal ??
    checkOfAttempt(tribe, {
      result: trainUnit(state, { type: "train", by: tribe.seat, at: unit.at }),
      price: TRAIN_COST,
    });
  return [{ action: "train", check }];
}
