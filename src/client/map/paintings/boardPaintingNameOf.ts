import type { Seat } from "../../../shared/Seat";
import { piecePaintingNameOf } from "./piecePaintingNameOf";

export function boardPaintingNameOf(occupant: Seat | null): string {
  return occupant === null ? "board" : piecePaintingNameOf("board", occupant);
}
