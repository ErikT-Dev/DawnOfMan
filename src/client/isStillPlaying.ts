import type { PlayerView } from "../shared/PlayerView";
import { hasLeftMatch } from "./hasLeftMatch";

export function isStillPlaying(view: PlayerView): boolean {
  return view.winners === null && !hasLeftMatch(view);
}
