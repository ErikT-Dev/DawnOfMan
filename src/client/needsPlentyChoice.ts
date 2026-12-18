import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";

export function needsPlentyChoice(view: PlayerView, at: HexKey): boolean {
  return view.hexes.some((hex) => hex.at === at && hex.kind === "face_up" && hex.needsPlentyChoice);
}
