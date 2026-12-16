import type { ReasonCode } from "../shared/ReasonCode";
import type { GameState } from "./GameState";
import { HARD_TO_CROSS_EXTRAS } from "../shared/HARD_TO_CROSS_EXTRAS";
import { isUnlocked } from "./isUnlocked";
import type { MapHex } from "./MapHex";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";
import type { UnitEntry } from "./UnitEntry";

function isHardToCross(hex: MapHex | undefined): boolean {
  return hex !== undefined && HARD_TO_CROSS_EXTRAS.includes(hex.extra);
}

function isStraightCrossingRefused(
  tribe: Tribe,
  target: MapHex,
  standingOn: MapHex | undefined,
): boolean {
  if (!isHardToCross(target) || !isHardToCross(standingOn)) {
    return false;
  }
  const isWaterbodyToWaterbody = target.extra === "Waterbody" && standingOn?.extra === "Waterbody";
  return !isWaterbodyToWaterbody || !hasBoat(tribe);
}

function hasBoat(tribe: Tribe): boolean {
  return techEffectsOf(tribe).some((effect) => effect.kind === "waterbody_passable");
}

function mayEnterLand(target: MapHex, tribe: Tribe): boolean {
  switch (target.land) {
    case "Mountain Belt":
      return false;
    case "Sea":
      return isUnlocked(tribe, "crossing the sea");
    case "Forest":
    case "Highlands":
    case "Jungle":
    case "Meadows":
    case "Shrublands":
    case "Taiga":
    case "Tundra":
    case "Wetlands":
      return true;
  }
}

function isOtherTribesSettlement(state: GameState, entry: UnitEntry): boolean {
  return state.tribes.some(
    (tribe) =>
      tribe.seat !== entry.tribe.seat &&
      tribe.settlements.some((settlement) => settlement.at === entry.to),
  );
}

export function findEntryRejection(state: GameState, entry: UnitEntry): ReasonCode | undefined {
  const target = state.hexes.find((hex) => hex.at === entry.to);
  if (target === undefined) {
    return "cannot_enter";
  }
  if (!target.isFaceUp) {
    return "hex_face_down";
  }
  const standingOn = state.hexes.find((hex) => hex.at === entry.from);
  if (!mayEnterLand(target, entry.tribe) || isStraightCrossingRefused(entry.tribe, target, standingOn)) {
    return "cannot_enter";
  }
  const isOccupied = state.tribes.some((tribe) => tribe.units.some((unit) => unit.at === entry.to));
  if (isOccupied) {
    return "hex_occupied";
  }
  return isOtherTribesSettlement(state, entry) ? "cannot_enter" : undefined;
}
