import { cardsFromGiven } from "./cardsFromGiven";
import { createMatch } from "./createMatch";
import type { GameState } from "./GameState";
import type { GivenHex } from "./GivenHex";
import type { GivenMatch } from "./GivenMatch";
import { HEXES } from "./HEXES";
import type { MapHex } from "./MapHex";
import { tribeFromGiven } from "./tribeFromGiven";

const DEFAULT_SEED = 1;

function mapHexFrom(given: GivenHex): MapHex {
  const data = HEXES.find((candidate) => candidate.hex === given.hex);
  if (data === undefined) {
    throw new Error(`hex ${String(given.hex)} is not in data/hexes.yaml`);
  }
  return { at: given.at, hex: data.hex, land: data.land, isFaceUp: given.faceDown !== true };
}

function checkSeatsInMatch(state: GameState, seats: ReadonlyArray<number>): void {
  const missing = seats.find((seat) => !state.tribes.some((tribe) => tribe.seat === seat));
  if (missing !== undefined) {
    throw new Error(`seat ${String(missing)} is not in a match of ${String(state.tribes.length)}`);
  }
}

export function createStateFromGiven(given: GivenMatch): GameState {
  const start = createMatch(given.players ?? 2, given.seed ?? DEFAULT_SEED).state;
  const givenTribes = given.tribes ?? {};
  const isMapGiven = given.hexes !== undefined;
  checkSeatsInMatch(start, [given.turn ?? 1, ...Object.keys(givenTribes).map(Number)]);
  const tribes = start.tribes.map((tribe) =>
    tribeFromGiven(tribe, givenTribes[tribe.seat] ?? {}, isMapGiven),
  );
  return {
    round: given.round ?? 1,
    turn: given.turn ?? 1,
    hexes: given.hexes?.map(mapHexFrom) ?? start.hexes,
    tribes,
    ...cardsFromGiven(start, given, tribes),
  };
}
