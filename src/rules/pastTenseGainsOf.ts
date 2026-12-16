import type { HexEffect } from "../shared/HexEffect";
import type { HexKey } from "../shared/HexKey";
import { SETTLEMENT_LEVELS } from "../shared/SETTLEMENT_LEVELS";
import { UNIT_KINDS } from "../shared/UNIT_KINDS";
import type { UnitKind } from "../shared/UnitKind";
import { hexDistance } from "./hexDistance";
import type { HexMatch } from "./HexMatch";
import { hexMatches } from "./hexMatches";
import { isConnectedToSettlement } from "./isConnectedToSettlement";
import type { MapHex } from "./MapHex";
import type { PastTrigger } from "./PastTrigger";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";
import type { TurnMove } from "./TurnMove";
import { unitTracksOf } from "./unitTracksOf";

type MoveTest = (move: TurnMove) => boolean;

function isOn(tribe: Tribe, hexes: ReadonlyArray<MapHex>, at: HexKey, match: HexMatch): boolean {
  const hex = hexes.find((candidate) => candidate.at === at);
  return hex !== undefined && hexMatches(tribe, hex, match);
}

function unitsMovedCount(tribe: Tribe, kind: UnitKind, isCounted: MoveTest): number {
  return unitTracksOf(tribe.turnMoves).filter(
    (track) => track[0]?.kind === kind && track.some(isCounted),
  ).length;
}

function humanMoveTest(
  tribe: Tribe,
  hexes: ReadonlyArray<MapHex>,
  trigger: Extract<PastTrigger, { kind: "human_moved" }>,
): MoveTest {
  function isFrom(move: TurnMove): boolean {
    return isOn(tribe, hexes, move.from, trigger.hexes);
  }
  function isTo(move: TurnMove): boolean {
    return isOn(tribe, hexes, move.to, trigger.hexes);
  }
  switch (trigger.direction) {
    case "from":
      return isFrom;
    case "to":
    case "into":
      return isTo;
    case "from or to":
      return (move) => isFrom(move) || isTo(move);
  }
}

function hasConnectedUnits(tribe: Tribe, kind: UnitKind, others: ReadonlyArray<UnitKind>, count: number): boolean {
  return tribe.units.some(
    (unit) =>
      unit.kind === kind &&
      tribe.units.filter(
        (other) => other !== unit && others.includes(other.kind) && hexDistance(other.at, unit.at) <= 1,
      ).length >= count,
  );
}

function timesTriggered(tribe: Tribe, hexes: ReadonlyArray<MapHex>, trigger: PastTrigger): number {
  switch (trigger.kind) {
    case "human_moved":
      return unitsMovedCount(tribe, "Human", humanMoveTest(tribe, hexes, trigger));
    case "warrior_moved_to_home_terrain":
      return unitsMovedCount(tribe, "Warrior", (move) =>
        isOn(tribe, hexes, move.to, { kind: "home_terrain" }),
      );
    case "humans_moved":
      return unitsMovedCount(tribe, "Human", () => true) >= trigger.count ? 1 : 0;
    case "humans_connected":
      return hasConnectedUnits(tribe, "Human", ["Human"], trigger.count - 1) ? 1 : 0;
    case "leader_connected_to_unit":
      return hasConnectedUnits(tribe, "Leader", UNIT_KINDS, 1) ? 1 : 0;
    case "leader_connected_to_settlement":
      return tribe.units.some(
        (unit) => unit.kind === "Leader" && isConnectedToSettlement(tribe, unit.at, SETTLEMENT_LEVELS),
      )
        ? 1
        : 0;
    case "hunted":
      return tribe.turnHunts;
  }
}

export function pastTenseGainsOf(tribe: Tribe, hexes: ReadonlyArray<MapHex>): ReadonlyArray<HexEffect> {
  return techEffectsOf(tribe).flatMap((effect) =>
    effect.kind === "past_tense"
      ? Array.from({ length: timesTriggered(tribe, hexes, effect.trigger) }, () => effect.gain)
      : [],
  );
}
