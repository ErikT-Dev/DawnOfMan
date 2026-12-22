import type { UnitView } from "../../shared/UnitView";

export function unitModelNameOf(unit: UnitView): string {
  const kind = unit.kind.toLowerCase();
  return unit.isTapped ? `${kind}-tapped` : kind;
}
