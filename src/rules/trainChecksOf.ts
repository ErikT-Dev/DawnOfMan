import type { UnitActionCheck } from "../shared/UnitActionCheck";
import { checkOfAttempt } from "./checkOfAttempt";
import { TRAIN_COST } from "./TRAIN_COST";
import { TRAINED_KINDS } from "./TRAINED_KINDS";
import { trainUnit } from "./trainUnit";
import type { UnitInMatch } from "./UnitInMatch";

export function trainChecksOf({
  state,
  tribe,
  unit,
}: UnitInMatch): ReadonlyArray<UnitActionCheck> {
  if (TRAINED_KINDS[unit.kind] === null) {
    return [];
  }
  const check = checkOfAttempt(tribe, {
    result: trainUnit(state, { type: "train", by: tribe.seat, at: unit.at }),
    price: TRAIN_COST,
  });
  return [{ action: "train", check }];
}
