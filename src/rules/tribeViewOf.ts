import { abilityViewsOf } from "./abilityViewsOf";
import { endPointsOf } from "./endPointsOf";
import { foodLimitOf } from "./foodLimitOf";
import { healthLimitOf } from "./healthLimitOf";
import { resourceLimitOf } from "./resourceLimitOf";
import type { HeldCard } from "../shared/HeldCard";
import type { TribeView } from "../shared/TribeView";
import { holdingPlacesOf } from "./holdingPlacesOf";
import { masterTargetsOf } from "./masterTargetsOf";
import type { Tribe } from "./Tribe";
import { upkeepCostOf } from "./upkeepCostOf";
import { tradeResourcesOf } from "./tradeResourcesOf";
import { upkeepLevelOf } from "./upkeepLevelOf";

function heldCardViewOf({ card, discovered, mastered, chosen }: HeldCard): HeldCard {
  return { card, discovered: [...discovered], mastered: [...mastered], chosen: { ...chosen } };
}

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
    foodLimit: foodLimitOf(tribe),
    health: tribe.health,
    healthLimit: healthLimitOf(tribe),
    resources: { ...tribe.resources },
    resourceLimit: resourceLimitOf(tribe),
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
    endPoints: endPointsOf(tribe),
    age: tribe.age,
    homeTerrain: tribe.homeTerrain,
    settlements: tribe.settlements.map(({ level, at }) => ({ level, at })),
    lostSettlements: [...tribe.lostSettlements],
    domesticated: [...tribe.domesticated],
    traditions: { ...tribe.traditions },
    spiritGuidance: [...tribe.spiritGuidance],
    cards: tribe.cards.map(heldCardViewOf),
    complete: tribe.complete.map(heldCardViewOf),
    masteredAges: [...tribe.masteredAges],
    holdingPlaces: holdingPlacesOf(tribe),
    unlocked: [...tribe.unlocked],
    tradedWith: [...tribe.tradedWith],
    abilitiesUsed: [...tribe.abilitiesUsed],
    isEasyGoingMoveUsed: tribe.isEasyGoingMoveUsed,
    settlementBirthHex: tribe.settlementBirthHex,
    purchases: [...tribe.purchases],
    abilities: abilityViewsOf(tribe),
    tradeResources: tradeResourcesOf(tribe),
    masterTargets: masterTargetsOf(tribe),
  };
}
