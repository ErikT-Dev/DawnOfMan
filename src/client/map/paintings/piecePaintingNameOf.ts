import { PLAYER_COLOURS } from "../../../shared/PLAYER_COLOURS";
import type { Seat } from "../../../shared/Seat";

type PaintedPiece = "human" | "settlement" | "board";

export function piecePaintingNameOf(piece: PaintedPiece, seat: Seat): string {
  return `${piece}-${PLAYER_COLOURS[seat]}`;
}
