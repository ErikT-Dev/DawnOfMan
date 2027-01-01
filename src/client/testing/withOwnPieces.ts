import type { OwnPiece } from "../../shared/OwnPiece";
import type { PlayerView } from "../../shared/PlayerView";
import { mySettlements } from "../mySettlements";
import { myUnits } from "../myUnits";

export function withOwnPieces(view: PlayerView): PlayerView {
  if (view.own.pieces.length > 0) {
    return view;
  }
  const units = myUnits(view);
  const pieces: ReadonlyArray<OwnPiece> = [
    ...units.map(({ kind, at }, index): OwnPiece => ({
      kind: "unit",
      id: index + 1,
      unitKind: kind,
      at,
    })),
    ...mySettlements(view).map(({ level, at }, index): OwnPiece => ({
      kind: "settlement",
      id: units.length + index + 1,
      level,
      at,
    })),
  ];
  return { ...view, own: { ...view.own, pieces } };
}
