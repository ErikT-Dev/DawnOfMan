import type { OwnPiece } from "../../src/shared/OwnPiece.ts";

export function pieceForThen(piece: OwnPiece): string {
  return `${piece.kind === "unit" ? piece.unitKind : piece.level} at ${piece.at}`;
}
