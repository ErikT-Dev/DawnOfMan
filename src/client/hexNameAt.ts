import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { hexName } from "./hexName";

export function hexNameAt(view: PlayerView, at: HexKey): string {
  const hex = view.hexes.find((candidate) => candidate.at === at);
  return hex === undefined ? at : hexName(hex);
}
