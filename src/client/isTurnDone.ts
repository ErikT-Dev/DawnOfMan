import type { PlayerView } from "../shared/PlayerView";
import { myUnits } from "./myUnits";
import { ownIdeas } from "./ownIdeas";

export function isTurnDone(view: PlayerView): boolean {
  return (
    view.own.actionChecks.endTurn.kind === "possible" &&
    ownIdeas(view) === 0 &&
    myUnits(view).every(({ isTapped, isNew }) => isTapped || isNew)
  );
}
