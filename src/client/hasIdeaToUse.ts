import type { PlayerView } from "../shared/PlayerView";
import { isStillPlaying } from "./isStillPlaying";
import { ownIdeas } from "./ownIdeas";

export function hasIdeaToUse(view: PlayerView): boolean {
  return isStillPlaying(view) && ownIdeas(view) > 0;
}
