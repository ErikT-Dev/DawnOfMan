import { SEATS } from "../shared/SEATS";
import type { Seat } from "../shared/Seat";
import { actionCountOf } from "./actionCountOf";
import { createSeededRng } from "./createSeededRng";
import { dealCards } from "./dealCards";
import { HEXES } from "./HEXES";
import type { MapHex } from "./MapHex";
import type { MatchStart } from "./MatchStart";
import { PLACEHOLDER_ISLAND } from "./PLACEHOLDER_ISLAND";
import { PLACEHOLDER_START_HEXES } from "./PLACEHOLDER_START_HEXES";
import type { PlayerCount } from "./PlayerCount";
import { shuffled } from "./shuffled";
import { TRIBE_START } from "./TRIBE_START";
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
    isTapped: false,
  }));
  const actionCount = actionCountOf({ units });
  return { ...TRIBE_START, seat, units, actionCount, action: actionCount };
}

export function createMatch(players: PlayerCount, seed: number): MatchStart {
  const rng = createSeededRng(seed);
  const turnOrder = shuffled([...Array(players).keys()], rng);
  return {
    state: {
      round: 1,
      turn: 1,
      hexes: placeholderHexes(),
      tribes: SEATS.slice(0, players).map(startingTribe),
      ...dealCards(rng),
    },
    turnOrder,
  };
}
