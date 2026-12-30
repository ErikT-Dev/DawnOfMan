import { PLAYER_COLOURS } from "../../../shared/PLAYER_COLOURS";
import type { Seat } from "../../../shared/Seat";
import type { SettlementLevel } from "../../../shared/SettlementLevel";

type PaintedPiece = SettlementLevel | "flag" | "board";

export function piecePaintingNameOf(piece: PaintedPiece, seat: Seat): string {
  return `${piece}-${PLAYER_COLOURS[seat]}`;
}
