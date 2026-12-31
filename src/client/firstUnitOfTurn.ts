import type { OwnPiece } from "../shared/OwnPiece";
import type { PlayerView } from "../shared/PlayerView";
import { canUnitActOn } from "./canUnitActOn";
import { myUnits } from "./myUnits";

export function firstUnitOfTurn(view: PlayerView): OwnPiece | null {
  const untappedTiles = myUnits(view).flatMap(({ at, isTapped }) => (isTapped ? [] : [at]));
  const untapped = view.own.pieces.filter(
    ({ kind, at }) => kind === "unit" && untappedTiles.includes(at),
  );
  return untapped.find(({ at }) => canUnitActOn(view, at)) ?? untapped[0] ?? null;
}
