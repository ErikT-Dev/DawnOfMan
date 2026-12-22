import type { PlayerView } from "../shared/PlayerView";
import type { Settlement } from "../shared/Settlement";
import { hexNameAt } from "./hexNameAt";

export function settlementText(view: PlayerView, settlement: Settlement): string {
  return `${settlement.level} on ${hexNameAt(view, settlement.at)}`;
}
