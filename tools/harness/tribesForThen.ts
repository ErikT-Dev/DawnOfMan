import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";
import type { OwnPiece } from "../../src/shared/OwnPiece.ts";
import type { ResourcePool } from "../../src/shared/ResourcePool.ts";
import type { Seat } from "../../src/shared/Seat.ts";
import type { TraditionCounts } from "../../src/shared/TraditionCounts.ts";
import type { TribeView } from "../../src/shared/TribeView.ts";
import type { Upgrades } from "../../src/shared/Upgrades.ts";
import { pieceForThen } from "./pieceForThen.ts";

const MS_PER_SECOND = 1000;

function unitsForThen(tribe: TribeView, expected: unknown): ReadonlyArray<unknown> {
  const expectedUnits: ReadonlyArray<unknown> = Array.isArray(expected) ? expected : [];
  return expectedUnits.map((expectedUnit) => {
    const at = isRecord(expectedUnit) ? expectedUnit["at"] : undefined;
    const unit = tribe.units.find((candidate) => candidate.at === at);
    return unit === undefined
      ? undefined
      : { kind: unit.kind, at: unit.at, moves_used: unit.movesUsed, tapped: unit.isTapped };
  });
}

function countsAboveZero(
  counts: ResourcePool | Upgrades | TraditionCounts,
): Readonly<Record<string, number>> {
  return Object.fromEntries(Object.entries(counts).filter(([, count]) => count > 0));
}

function tribeValuesForThen(tribe: TribeView): Readonly<Record<string, unknown>> {
  return {
    action: tribe.action,
    action_count: tribe.actionCount,
    influence: tribe.influence,
    influence_count: tribe.influenceCount,
    unspent_influence: tribe.unspentInfluence,
    food: tribe.food,
    food_limit: tribe.foodLimit,
    health: tribe.health,
    health_limit: tribe.healthLimit,
    resources: countsAboveZero(tribe.resources),
    resource_limit: tribe.resourceLimit,
    strength: tribe.strength,
    upkeep_level: tribe.upkeepLevel,
    experience: tribe.experience,
    marked_boxes: tribe.markedBoxes,
    craft: tribe.craft,
    victory_points: tribe.victoryPoints,
    end_points: tribe.endPoints,
    age: tribe.age,
    cards: tribe.cards,
    complete: tribe.complete.map(({ card }) => card),
    mastered_ages: tribe.masteredAges,
    holding_places: tribe.holdingPlaces,
    unlocked: tribe.unlocked,
    upgrades: countsAboveZero(tribe.upgrades),
    traded_with: tribe.tradedWith,
    settlements: tribe.settlements,
    lost_settlements: tribe.lostSettlements,
    domesticated: tribe.domesticated,
    traditions: countsAboveZero(tribe.traditions),
    home_terrain: tribe.homeTerrain,
    spirit_guidance: tribe.spiritGuidance,
    time_bank: tribe.timeBankMs / MS_PER_SECOND,
    left: tribe.hasLeft,
  };
}

function tribeFieldForThen(
  tribe: TribeView,
  pieces: ReadonlyArray<OwnPiece> | "hidden",
  field: string,
  expected: unknown,
): unknown {
  if (field === "order") {
    return pieces === "hidden" ? pieces : pieces.map(pieceForThen);
  }
  if (field === "units") {
    return unitsForThen(tribe, expected);
  }
  const values = tribeValuesForThen(tribe);
  if (!(field in values)) {
    throw new Error(`the game driver does not handle then tribes.${field} yet`);
  }
  return values[field];
}

export function tribesForThen(
  tribes: ReadonlyArray<TribeView>,
  piecesOf: (seat: Seat) => ReadonlyArray<OwnPiece> | "hidden",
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
                tribeFieldForThen(tribe, piecesOf(tribe.seat), field, value),
              ]),
            ),
      ];
    }),
  );
}
