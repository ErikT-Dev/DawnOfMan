import type { ResourcePool } from "../shared/ResourcePool";
import type { Upgrades } from "../shared/Upgrades";
import { actionCountOf } from "./actionCountOf";
import { ageOfCompleteCards } from "./ageOfCompleteCards";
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

function upgradesFrom(given: GivenTribe, fallback: Upgrades): Upgrades {
  return given.upgrades === undefined ? fallback : { ...fallback, ...given.upgrades };
}

function resourcesFrom(given: GivenTribe, fallback: ResourcePool): ResourcePool {
  return given.resources === undefined ? fallback : fullResourcePool(given.resources);
}

export function tribeFromGiven(start: Tribe, givenTribe: GivenTribe, isMapGiven: boolean): Tribe {
  const { complete, ...given } = givenTribe;
  const units = unitsFrom(given, isMapGiven ? [] : start.units);
  const upgrades = upgradesFrom(given, start.upgrades);
  const actionCount = actionCountOf({ units, upgrades });
  const strength = given.strength ?? start.strength;
  return {
    ...start,
    ...given,
    units,
    resources: resourcesFrom(given, start.resources),
    upgrades,
    actionCount,
    action: given.action ?? actionCount,
    strength,
    strengthInEffect: strength,
    complete: complete ?? start.complete,
    age: complete === undefined ? (given.age ?? start.age) : ageOfCompleteCards(complete),
    boxTenUses: given.markedBoxes?.includes(BOX_TEN) === true ? 1 : start.boxTenUses,
  };
}
