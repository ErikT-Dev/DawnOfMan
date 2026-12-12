import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { hexNeighbours } from "./hexNeighbours";

export function faceDownNeighbours(
  view: PlayerView,
  at: HexKey,
  excluded: ReadonlyArray<HexKey> = [],
): ReadonlyArray<HexKey> {
  return hexNeighbours(at).filter(
    (neighbour) =>
      !excluded.includes(neighbour) &&
      view.hexes.some((hex) => hex.at === neighbour && hex.kind === "face_down"),
  );
}
