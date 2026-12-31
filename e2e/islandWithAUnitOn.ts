import { hexNeighbours } from "../src/client/hexNeighbours";
import type { GameState } from "../src/rules/GameState";
import type { MapHex } from "../src/rules/MapHex";
import { partlyDiscoveredIsland } from "./partlyDiscoveredIsland";

const TILES_AROUND = 6;

export function islandWithAUnitOn(
  isWanted: (hex: MapHex) => boolean,
  held: { readonly food: number; readonly health: number },
): GameState {
  const island = partlyDiscoveredIsland();
  const land = island.hexes.map(({ at }) => at);
  const taken = island.tribes.flatMap(({ units, settlements, domesticated }) =>
    [...units, ...settlements, ...domesticated].map(({ at }) => at),
  );
  const place = island.hexes.find(
    (hex) =>
      isWanted(hex) &&
      !taken.includes(hex.at) &&
      hexNeighbours(hex.at).filter((next) => land.includes(next)).length === TILES_AROUND,
  );
  if (place === undefined) {
    throw new Error("the island has no such tile inland");
  }
  const shown = [place.at, ...hexNeighbours(place.at)];
  return {
    ...island,
    events: ["Empty", "Empty", "Empty"],
    hexes: island.hexes.map((hex) => (shown.includes(hex.at) ? { ...hex, isFaceUp: true } : hex)),
    tribes: island.tribes.map((tribe) =>
      tribe.seat === island.turn
        ? {
            ...tribe,
            ...held,
            units: tribe.units.map((unit, index) =>
              index === 0 ? { ...unit, at: place.at } : unit,
            ),
          }
        : tribe,
    ),
  };
}
