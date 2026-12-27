import { EXPERIENCE_BOXES } from "../../shared/EXPERIENCE_BOXES";
import type { PlayerView } from "../../shared/PlayerView";

export function withEveryBoardAction(view: PlayerView): PlayerView {
  const boardActions = { boxes: EXPERIENCE_BOXES, clearMarks: true, influenceToCraft: true };
  return { ...view, own: { ...view.own, boardActions } };
}
