import type { Seat } from "../../../shared/Seat";
import type { UnitView } from "../../../shared/UnitView";
import type { MapModelPart } from "../MapModelPart";
import type { MapPaintings } from "./MapPaintings";
import { unitPaintingNameOf } from "./unitPaintingNameOf";

export function unitPaintingOf(
  paintings: MapPaintings | null,
  seat: Seat,
  unit: UnitView,
): MapModelPart | null {
  return paintings?.[unitPaintingNameOf(unit, seat)] ?? null;
}
