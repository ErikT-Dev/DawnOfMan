import type { Seat } from "../../../shared/Seat";
import type { UnitView } from "../../../shared/UnitView";
import type { MapModelPart } from "../MapModelPart";
import type { MapPaintings } from "./MapPaintings";
import { piecePaintingNameOf } from "./piecePaintingNameOf";

export function unitPaintingOf(
  paintings: MapPaintings | null,
  seat: Seat,
  { kind, isTapped }: UnitView,
): MapModelPart | null {
  return kind === "Human" && !isTapped
    ? (paintings?.[piecePaintingNameOf("human", seat)] ?? null)
    : null;
}
