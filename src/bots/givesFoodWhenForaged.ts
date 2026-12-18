import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { faceUpHexAt } from "./faceUpHexAt";

export function givesFoodWhenForaged(view: PlayerView, at: HexKey): boolean {
  const hex = faceUpHexAt(view, at);
  return (
    hex !== undefined &&
    (hex.effect.Food ?? 0) > 0 &&
    hex.exhaustedBy === null &&
    !hex.isRecovered &&
    !hex.eventSpots.includes("Inhospitable")
  );
}
