import type { PlayerView } from "../shared/PlayerView";
import { canUnitActOn } from "./canUnitActOn";
import { isSameOwnTurn } from "./isSameOwnTurn";
import type { TileSelection } from "./TileSelection";
import { tileSelectionPickedAt } from "./tileSelectionPickedAt";
import { unitThatActedBeforeUndo } from "./unitThatActedBeforeUndo";

export function selectionAfterUndo(
  selection: TileSelection | null,
  before: PlayerView,
  view: PlayerView,
): TileSelection | null {
  if (!isSameOwnTurn(before, view) || view.takenBackCount <= before.takenBackCount) {
    return null;
  }
  const acted = unitThatActedBeforeUndo(before, view);
  if (acted !== null) {
    return tileSelectionPickedAt(view, acted);
  }
  const { pieces } = view.own;
  const unit =
    selection?.kind === "unit" ? pieces.find(({ id }) => id === selection.id) : undefined;
  return selection?.kind !== "unit" || unit === undefined
    ? null
    : {
        ...selection,
        line: pieces.map(({ id }) => id),
        couldAct: canUnitActOn(view, unit.at),
      };
}
