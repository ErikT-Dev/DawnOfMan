import type { PlayerView } from "../shared/PlayerView";
import type { UnitView } from "../shared/UnitView";
import { hexNameAt } from "./hexNameAt";

export function unitText(view: PlayerView, unit: UnitView): string {
  const tapped = unit.isTapped ? ", tapped" : "";
  const isNew = unit.isNew ? ", new" : "";
  return `${unit.kind} on ${hexNameAt(view, unit.at)}${tapped}${isNew}`;
}
