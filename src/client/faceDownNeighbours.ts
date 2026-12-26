import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { hexNeighbours } from "./hexNeighbours";

export function faceDownNeighbours(view: PlayerView, at: HexKey): ReadonlyArray<HexKey> {
  return hexNeighbours(at).filter((neighbour) =>
    view.hexes.some((hex) => hex.at === neighbour && hex.kind === "face_down"),
  );
}
