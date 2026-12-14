import type { FaceUpHexView } from "../shared/FaceUpHexView";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";

export function faceUpHexAt(view: PlayerView, at: HexKey): FaceUpHexView | undefined {
  const hex = view.hexes.find((candidate) => candidate.at === at);
  return hex?.kind === "face_up" ? hex : undefined;
}
