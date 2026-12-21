import type { TribeView } from "../shared/TribeView";

function countText(count: number, singular: string, plural: string): string {
  return `${String(count)} ${count === 1 ? singular : plural}`;
}

export function tribeCardLine(tribe: TribeView): string {
  return [
    countText(tribe.units.length, "unit", "units"),
    countText(tribe.settlements.length, "settlement", "settlements"),
    countText(tribe.endPoints, "end point", "end points"),
  ].join(" · ");
}
