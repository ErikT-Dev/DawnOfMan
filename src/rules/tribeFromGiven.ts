import type { ResourcePool } from "../shared/ResourcePool";
import { actionCountOf } from "./actionCountOf";
import { fullResourcePool } from "./fullResourcePool";
import type { GivenTribe } from "./GivenTribe";
import type { Tribe } from "./Tribe";
import type { Unit } from "./Unit";

function unitsFrom(given: GivenTribe, fallback: ReadonlyArray<Unit>): ReadonlyArray<Unit> {
  if (given.units === undefined) {
    return fallback;
  }
  return given.units.map((unit) => ({
    kind: unit.kind ?? "Human",
    at: unit.at,
    movesUsed: unit.movesUsed ?? 0,
    isTapped: unit.isTapped ?? false,
  }));
}

function resourcesFrom(given: GivenTribe, fallback: ResourcePool): ResourcePool {
  return given.resources === undefined ? fallback : fullResourcePool(given.resources);
}

export function tribeFromGiven(start: Tribe, given: GivenTribe, isMapGiven: boolean): Tribe {
  const units = unitsFrom(given, isMapGiven ? [] : start.units);
  const actionCount = given.actionCount ?? actionCountOf({ units });
  const influenceCount = given.influenceCount ?? start.influenceCount;
  return {
    ...start,
    ...given,
    units,
    resources: resourcesFrom(given, start.resources),
    actionCount,
    action: given.action ?? actionCount,
    influenceCount,
    influence: given.influence ?? influenceCount,
  };
}
