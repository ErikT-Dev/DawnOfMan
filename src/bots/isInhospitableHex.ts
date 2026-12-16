import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { faceUpHexAt } from "./faceUpHexAt";

export function isInhospitableHex(view: PlayerView, at: HexKey): boolean {
  return faceUpHexAt(view, at)?.eventSpots.includes("Inhospitable") ?? false;
}
