import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";

export function landAt(view: PlayerView, at: HexKey): string {
  const hex = view.hexes.find((candidate) => candidate.at === at);
  return hex?.kind === "face_up" ? hex.land : "undiscovered tile";
}
