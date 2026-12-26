import type { PlayerView } from "../shared/PlayerView";
import type { Settlement } from "../shared/Settlement";
import { pieceText } from "./pieceText";

export function settlementText(view: PlayerView, settlement: Settlement): string {
  return pieceText(view, settlement.level, settlement.at);
}
