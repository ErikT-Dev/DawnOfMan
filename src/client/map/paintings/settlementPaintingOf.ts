import type { Seat } from "../../../shared/Seat";
import type { Settlement } from "../../../shared/Settlement";
import type { MapModelPart } from "../MapModelPart";
import type { MapPaintings } from "./MapPaintings";
import { piecePaintingNameOf } from "./piecePaintingNameOf";

export function settlementPaintingOf(
  paintings: MapPaintings | null,
  seat: Seat,
  { level }: Settlement,
): MapModelPart | null {
  return level === "settlement"
    ? (paintings?.[piecePaintingNameOf("settlement", seat)] ?? null)
    : null;
}
