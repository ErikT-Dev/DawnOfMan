import type { OwnPiece } from "../shared/OwnPiece";
import type { TribePieces } from "./TribePieces";

export function ownPiecesOf({
  units,
  settlements,
  pieceOrder,
}: Pick<TribePieces, "units" | "settlements" | "pieceOrder">): ReadonlyArray<OwnPiece> {
  const pieces: ReadonlyArray<OwnPiece> = [
    ...units.map(({ id, kind, at }) => ({ kind: "unit", id, unitKind: kind, at }) as const),
    ...settlements.map(({ id, level, at }) => ({ kind: "settlement", id, level, at }) as const),
  ];
  return pieceOrder.flatMap((id) => pieces.filter((piece) => piece.id === id));
}
