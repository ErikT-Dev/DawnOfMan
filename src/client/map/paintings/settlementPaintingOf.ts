import type { Seat } from "../../../shared/Seat";
import type { Settlement } from "../../../shared/Settlement";
import type { MapPainting } from "./MapPainting";
import type { MapPaintings } from "./MapPaintings";
import { piecePaintingNameOf } from "./piecePaintingNameOf";

export function settlementPaintingOf(
  paintings: MapPaintings | null,
  seat: Seat,
  { level }: Settlement,
): MapPainting | null {
  return paintings?.[piecePaintingNameOf(level, seat)] ?? null;
}
