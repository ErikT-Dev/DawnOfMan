import { SEATS } from "../shared/SEATS";
import type { Seat } from "../shared/Seat";
import type { GameState } from "./GameState";
import { HEXES } from "./HEXES";
import type { MapHex } from "./MapHex";
import { PLACEHOLDER_ISLAND } from "./PLACEHOLDER_ISLAND";
import { PLACEHOLDER_START_HEXES } from "./PLACEHOLDER_START_HEXES";
import type { PlayerCount } from "./PlayerCount";
import type { Tribe } from "./Tribe";

function placeholderHexes(): ReadonlyArray<MapHex> {
  return HEXES.map((data, index) => {
    const at = PLACEHOLDER_ISLAND[index];
    if (at === undefined) {
      throw new Error(`the placeholder island has no place for hex ${String(data.hex)}`);
    }
    return { at, hex: data.hex, land: data.land, isFaceUp: true };
  });
}

function startingTribe(seat: Seat): Tribe {
  const units = PLACEHOLDER_START_HEXES[seat].map((at) => ({
    kind: "Human" as const,
    at,
    movesUsed: 0,
  }));
  return { seat, action: units.length, units };
}

export function createMatch(players: PlayerCount): GameState {
  return {
    round: 1,
    turn: 1,
    hexes: placeholderHexes(),
    tribes: SEATS.slice(0, players).map(startingTribe),
  };
}
