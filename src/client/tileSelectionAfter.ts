import type { PlayerView } from "../shared/PlayerView";
import { canUnitActOn } from "./canUnitActOn";
import { firstUnitOfTurn } from "./firstUnitOfTurn";
import { isOwnTurn } from "./isOwnTurn";
import { isSameOwnTurn } from "./isSameOwnTurn";
import { nextUnitInLine } from "./nextUnitInLine";
import { selectionAfterUndo } from "./selectionAfterUndo";
import type { TileSelection } from "./TileSelection";
import { tileSelectionAt } from "./tileSelectionAt";
import { tileSelectionPickedAt } from "./tileSelectionPickedAt";

type SelectedUnit = Extract<TileSelection, { readonly kind: "unit" }>;

function selectionInTurnOf(
  selection: TileSelection | null,
  before: PlayerView | null,
  view: PlayerView,
): TileSelection | null {
  if (before !== null && isSameOwnTurn(before, view)) {
    return selection;
  }
  if (isOwnTurn(view)) {
    return { kind: "first_unit" };
  }
  return before !== null && isOwnTurn(before) ? null : selection;
}

function firstSelectionOf(view: PlayerView): TileSelection | null {
  if (view.waitingChoice !== null) {
    return { kind: "first_unit" };
  }
  const first = firstUnitOfTurn(view);
  return first === null ? null : tileSelectionPickedAt(view, first.at);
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
    return tileSelectionPickedAt(view, next.at);
  }
  return unit === undefined ? null : { ...followed, couldAct: false };
}

export function tileSelectionAfter(
  lastSelection: TileSelection | null,
  before: PlayerView | null,
  view: PlayerView,
): TileSelection | null {
  const afterUndo = before === null ? null : selectionAfterUndo(lastSelection, before, view);
  if (afterUndo !== null) {
    return afterUndo;
  }
  const selection = selectionInTurnOf(lastSelection, before, view);
  const { scouting } = view.own;
  if (scouting !== null) {
    const scout = tileSelectionAt(view, scouting.unit);
    return scout.kind === "unit" ? { ...scout, couldAct: true } : scout;
  }
  switch (selection?.kind) {
    case "first_unit":
      return firstSelectionOf(view);
    case "unit":
      return unitSelectionAfter(selection, view);
    case "tile":
      return tileSelectionAt(view, selection.at);
    case undefined:
      return null;
  }
}
