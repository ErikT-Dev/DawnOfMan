import type { TribeView } from "../shared/TribeView";
import { countText } from "./countText";

export function tribeCardLine(tribe: TribeView): string {
  return [
    countText(tribe.units.length, "unit", "units"),
    countText(tribe.settlements.length, "settlement", "settlements"),
    countText(tribe.endPoints, "end point", "end points"),
  ].join(" · ");
}
