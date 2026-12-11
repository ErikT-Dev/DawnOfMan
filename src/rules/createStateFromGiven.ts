import { actionCountOf } from "./actionCountOf";
import { createMatch } from "./createMatch";
import type { GameState } from "./GameState";
import type { GivenHex } from "./GivenHex";
import type { GivenMatch } from "./GivenMatch";
import type { GivenTribe } from "./GivenTribe";
import { HEXES } from "./HEXES";
import type { MapHex } from "./MapHex";
import type { Tribe } from "./Tribe";
import type { Unit } from "./Unit";

function mapHexFrom(given: GivenHex): MapHex {
  const data = HEXES.find((candidate) => candidate.hex === given.hex);
  if (data === undefined) {
    throw new Error(`hex ${String(given.hex)} is not in data/hexes.yaml`);
  }
  return { at: given.at, hex: data.hex, land: data.land, isFaceUp: given.faceDown !== true };
}

function unitsFrom(given: GivenTribe, fallback: ReadonlyArray<Unit>): ReadonlyArray<Unit> {
  if (given.units === undefined) {
    return fallback;
  }
  return given.units.map((unit) => ({
    kind: unit.kind ?? "Human",
    at: unit.at,
    movesUsed: unit.movesUsed ?? 0,
  }));
}

function tribeFrom(start: Tribe, given: GivenTribe, isMapGiven: boolean): Tribe {
  const units = unitsFrom(given, isMapGiven ? [] : start.units);
  return { seat: start.seat, action: given.action ?? actionCountOf({ units }), units };
}

function checkSeatsInMatch(state: GameState, seats: ReadonlyArray<number>): void {
  const missing = seats.find((seat) => !state.tribes.some((tribe) => tribe.seat === seat));
  if (missing !== undefined) {
    throw new Error(`seat ${String(missing)} is not in a match of ${String(state.tribes.length)}`);
  }
}

export function createStateFromGiven(given: GivenMatch): GameState {
  const start = createMatch(given.players ?? 2);
  const givenTribes = given.tribes ?? {};
  const isMapGiven = given.hexes !== undefined;
  checkSeatsInMatch(start, [given.turn ?? 1, ...Object.keys(givenTribes).map(Number)]);
  return {
    round: given.round ?? 1,
    turn: given.turn ?? 1,
    hexes: given.hexes?.map(mapHexFrom) ?? start.hexes,
    tribes: start.tribes.map((tribe) => tribeFrom(tribe, givenTribes[tribe.seat] ?? {}, isMapGiven)),
  };
}
