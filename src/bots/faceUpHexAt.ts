import type { FaceUpHexView } from "../shared/FaceUpHexView";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { hexIndexOf } from "./hexIndexOf";

export function faceUpHexAt(view: PlayerView, at: HexKey): FaceUpHexView | undefined {
  const hex = hexIndexOf(view).get(at);
  return hex?.kind === "face_up" ? hex : undefined;
}
