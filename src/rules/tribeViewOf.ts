import { abilityViewsOf } from "./abilityViewsOf";
import { endOfTurnLossOf } from "./endOfTurnLossOf";
import { endPointsOf } from "./endPointsOf";
import { foodLimitOf } from "./foodLimitOf";
import type { GameState } from "./GameState";
import { hasTribeLeft } from "./hasTribeLeft";
import { healthLimitOf } from "./healthLimitOf";
import { resourceLimitOf } from "./resourceLimitOf";
import type { HeldCard } from "../shared/HeldCard";
import type { TribeView } from "../shared/TribeView";
import type { UnitView } from "../shared/UnitView";
import { holdingPlacesOf } from "./holdingPlacesOf";
import { masterTargetsOf } from "./masterTargetsOf";
import { namedTechEffectsOf } from "./namedTechEffectsOf";
import type { Tribe } from "./Tribe";
import { upkeepCostOf } from "./upkeepCostOf";
import { tradeResourcesOf } from "./tradeResourcesOf";
import { upkeepLevelOf } from "./upkeepLevelOf";
import { upkeepSumOf } from "./upkeepSumOf";

function unitViewOf({ kind, at, movesUsed, isTapped, isNew }: UnitView): UnitView {
  return { kind, at, movesUsed, isTapped, isNew };
}

function heldCardViewOf({ card, discovered, mastered, chosen }: HeldCard): HeldCard {
  return { card, discovered: [...discovered], mastered: [...mastered], chosen: { ...chosen } };
}

export function tribeViewOf(tribe: Tribe, state: GameState): TribeView {
  const named = namedTechEffectsOf(tribe);
  const effects = named.map(({ effect }) => effect);
  return {
    seat: tribe.seat,
    units: tribe.units.map(unitViewOf),
    food: tribe.food,
    foodLimit: foodLimitOf(tribe, effects),
    health: tribe.health,
    healthLimit: healthLimitOf(tribe),
    resources: { ...tribe.resources },
    resourceLimit: resourceLimitOf(tribe, effects),
    actionCount: tribe.actionCount,
    action: tribe.action,
    influenceCount: tribe.influenceCount,
    influence: tribe.influence,
    unspentInfluence: tribe.unspentInfluence,
    strength: tribe.strength,
    strengthInEffect: tribe.strengthInEffect,
    upgrades: { ...tribe.upgrades },
    upkeepLevel: upkeepLevelOf(tribe, effects),
    upkeepCost: upkeepCostOf(tribe, effects),
    upkeep: upkeepSumOf(tribe, effects),
    endOfTurnLoss: endOfTurnLossOf(tribe, state),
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
    domesticated: tribe.domesticated.map(({ kind, at }) => ({ kind, at })),
    traditions: { ...tribe.traditions },
    spiritGuidance: [...tribe.spiritGuidance],
    cards: tribe.cards.map(heldCardViewOf),
    complete: tribe.complete.map(heldCardViewOf),
    masteredAges: [...tribe.masteredAges],
    holdingPlaces: holdingPlacesOf(tribe, effects),
    unlocked: [...tribe.unlocked],
    tradedWith: [...tribe.tradedWith],
    abilitiesUsed: [...tribe.abilitiesUsed],
    isEasyGoingMoveUsed: tribe.isEasyGoingMoveUsed,
    settlementBirthHex: tribe.settlementBirthHex,
    purchases: [...tribe.purchases],
    abilities: abilityViewsOf(tribe, named),
    tradeResources: tradeResourcesOf(tribe, effects),
    masterTargets: masterTargetsOf(tribe),
    timeBankMs: tribe.timeBankMs,
    isAway: false,
    hasLeft: hasTribeLeft(tribe),
  };
}
