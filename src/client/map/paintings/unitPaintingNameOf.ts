import { PLAYER_COLOURS } from "../../../shared/PLAYER_COLOURS";
import type { Seat } from "../../../shared/Seat";
import type { UnitView } from "../../../shared/UnitView";
import { unitModelNameOf } from "../unitModelNameOf";

export function unitPaintingNameOf(unit: Pick<UnitView, "kind" | "isTapped">, seat: Seat): string {
  return `${unitModelNameOf(unit)}-${PLAYER_COLOURS[seat]}`;
}
