import type { PlayerView } from "../shared/PlayerView";
import { canUnitActOn } from "./canUnitActOn";
import { nextUnitInLine } from "./nextUnitInLine";
import type { TileSelection } from "./TileSelection";
import { tileSelectionAt } from "./tileSelectionAt";

type SelectedUnit = Extract<TileSelection, { readonly kind: "unit" }>;

function isOwnTurn({ turn, seat, winners }: PlayerView): boolean {
  return turn === seat && winners === null;
}

function hasOwnTurnEnded(before: PlayerView, view: PlayerView): boolean {
  return isOwnTurn(before) && !(isOwnTurn(view) && view.round === before.round);
}

function unitSelectionAfter(selection: SelectedUnit, view: PlayerView): TileSelection | null {
  const { pieces } = view.own;
  const unit = pieces.find(({ id }) => id === selection.id);
  const line = unit === undefined ? selection.line : pieces.map(({ id }) => id);
  const followed = { ...selection, line };
  if (view.waitingChoice !== null) {
    return followed;
  }
  if (unit !== undefined && canUnitActOn(view, unit.at)) {
    return { ...followed, couldAct: true };
  }
  if (unit !== undefined && !selection.couldAct) {
    return followed;
  }
  const next = nextUnitInLine(view, followed);
  if (next !== null) {
    return tileSelectionAt(view, next.at);
  }
  return unit === undefined ? null : { ...followed, couldAct: false };
}

export function tileSelectionAfter(
  selection: TileSelection | null,
  before: PlayerView,
  view: PlayerView,
): TileSelection | null {
  if (hasOwnTurnEnded(before, view)) {
    return null;
  }
  const { scouting } = view.own;
  if (scouting !== null) {
    const scout = tileSelectionAt(view, scouting.unit);
    return scout.kind === "unit" ? { ...scout, couldAct: true } : scout;
  }
  if (selection?.kind === "unit") {
    return unitSelectionAfter(selection, view);
  }
  return selection === null ? null : tileSelectionAt(view, selection.at);
}
