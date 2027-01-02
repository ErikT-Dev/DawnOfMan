import type { PlayerView } from "../shared/PlayerView";
import { isOwnTurn } from "./isOwnTurn";

export function isSameOwnTurn(before: PlayerView, view: PlayerView): boolean {
  return isOwnTurn(before) && isOwnTurn(view) && view.round === before.round;
}
