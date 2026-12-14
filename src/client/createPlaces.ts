import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { faceUpNeighbours } from "./faceUpNeighbours";

export function createPlaces(
  view: PlayerView,
  parents: readonly [HexKey, HexKey],
): ReadonlyArray<HexKey> {
  const places = parents.flatMap((parent) => faceUpNeighbours(view, parent));
  return places.filter((at, index) => !parents.includes(at) && places.indexOf(at) === index);
}
