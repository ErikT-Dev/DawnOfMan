import type { ResourcePool } from "../shared/ResourcePool";
import { actionCountOf } from "./actionCountOf";
import { fullResourcePool } from "./fullResourcePool";
import type { GivenTribe } from "./GivenTribe";
import type { Tribe } from "./Tribe";
import type { Unit } from "./Unit";

const BOX_TEN = 10;

function unitsFrom(given: GivenTribe, fallback: ReadonlyArray<Unit>): ReadonlyArray<Unit> {
  if (given.units === undefined) {
    return fallback;
  }
  return given.units.map((unit) => ({
    kind: unit.kind ?? "Human",
    at: unit.at,
    movesUsed: unit.movesUsed ?? 0,
    isTapped: unit.isTapped ?? false,
    isNew: false,
  }));
}

function resourcesFrom(given: GivenTribe, fallback: ResourcePool): ResourcePool {
  return given.resources === undefined ? fallback : fullResourcePool(given.resources);
}

export function tribeFromGiven(start: Tribe, given: GivenTribe, isMapGiven: boolean): Tribe {
  const units = unitsFrom(given, isMapGiven ? [] : start.units);
  const actionCount = actionCountOf({ units });
  const strength = given.strength ?? start.strength;
  return {
    ...start,
    ...given,
    units,
    resources: resourcesFrom(given, start.resources),
    actionCount,
    action: given.action ?? actionCount,
    strength,
    strengthInEffect: strength,
    boxTenUses: given.markedBoxes?.includes(BOX_TEN) === true ? 1 : start.boxTenUses,
  };
}
