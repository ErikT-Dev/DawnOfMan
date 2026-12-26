import type { HexKey } from "../shared/HexKey";
import { NO_TILE_CHOICES } from "../shared/NO_TILE_CHOICES";
import type { TileChoices } from "../shared/TileChoices";
import { adoptTradition } from "./adoptTradition";
import { distinctValues } from "./distinctValues";
import { domesticationBonusOf } from "./domesticationBonusOf";
import { escapeTilesOf } from "./escapeTilesOf";
import { exhaustHex } from "./exhaustHex";
import type { GameState } from "./GameState";
import { hexNeighbours } from "./hexNeighbours";
import { recoverHex } from "./recoverHex";
import type { Tribe } from "./Tribe";
import { unitTileChoicesOf } from "./unitTileChoicesOf";

function turnTileChoicesOf(
  state: GameState,
  tribe: Tribe,
  discovered: ReadonlyArray<HexKey>,
): TileChoices {
  const by = tribe.seat;
  const unitPlaces = tribe.units.map(({ at }) => at);
  const connected = distinctValues(unitPlaces.flatMap((at) => [at, ...hexNeighbours(at)]));
  const { range } = domesticationBonusOf(tribe);
  return {
    units: unitPlaces.map((at) => unitTileChoicesOf(state, tribe, at, discovered, range)),
    exhaust: connected.filter((at) => exhaustHex(state, { type: "exhaust", by, at }).ok),
    recover: connected.filter((at) => recoverHex(state, { type: "recover", by, at }).ok),
    homeTerrain: unitPlaces.filter(
      (at) =>
        adoptTradition(state, {
          type: "adopt_tradition",
          by, receivedAt: 0,
          tradition: "Choose home terrain",
          at,
        }).ok,
    ),
    escape: [],
  };
}

export function tileChoicesOf(
  state: GameState,
  tribe: Tribe,
  discovered: ReadonlyArray<HexKey>,
): TileChoices {
  if (state.winners !== null || state.closedAt !== null || state.scouting !== null) {
    return NO_TILE_CHOICES;
  }
  const choice = state.waitingChoice;
  if (choice !== null) {
    return choice.kind === "escape" && choice.by === tribe.seat
      ? { ...NO_TILE_CHOICES, escape: escapeTilesOf(choice) }
      : NO_TILE_CHOICES;
  }
  return state.turn === tribe.seat ? turnTileChoicesOf(state, tribe, discovered) : NO_TILE_CHOICES;
}
