import type { PlayerView } from "../shared/PlayerView";

export function isFreeToAct(view: PlayerView): boolean {
  return view.turn === view.seat && view.waitingChoice === null;
}
