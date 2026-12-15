import type { TribeView } from "../shared/TribeView";
import { holdingPlacesOf } from "./holdingPlacesOf";
import type { Tribe } from "./Tribe";
import { upkeepCostOf } from "./upkeepCostOf";
import { upkeepLevelOf } from "./upkeepLevelOf";

export function tribeViewOf(tribe: Tribe): TribeView {
  return {
    seat: tribe.seat,
    units: tribe.units.map(({ kind, at, movesUsed, isTapped, isNew }) => ({
      kind,
      at,
      movesUsed,
      isTapped,
      isNew,
    })),
    food: tribe.food,
    foodLimit: tribe.foodLimit,
    health: tribe.health,
    healthLimit: tribe.healthLimit,
    resources: { ...tribe.resources },
    resourceLimit: tribe.resourceLimit,
    actionCount: tribe.actionCount,
    action: tribe.action,
    influenceCount: tribe.influenceCount,
    influence: tribe.influence,
    unspentInfluence: tribe.unspentInfluence,
    strength: tribe.strength,
    strengthInEffect: tribe.strengthInEffect,
    upgrades: { ...tribe.upgrades },
    upkeepLevel: upkeepLevelOf(tribe),
    upkeepCost: upkeepCostOf(tribe),
    experience: tribe.experience,
    markedBoxes: [...tribe.markedBoxes],
    craft: tribe.craft,
    exhaustionCounters: tribe.exhaustionCounters,
    victoryPoints: tribe.victoryPoints,
    age: tribe.age,
    homeTerrain: tribe.homeTerrain,
    cards: tribe.cards.map(({ card, discovered, mastered, chosen }) => ({
      card,
      discovered: [...discovered],
      mastered: [...mastered],
      chosen: { ...chosen },
    })),
    complete: [...tribe.complete],
    holdingPlaces: holdingPlacesOf(tribe),
    unlocked: [...tribe.unlocked],
    tradedWith: [...tribe.tradedWith],
  };
}
