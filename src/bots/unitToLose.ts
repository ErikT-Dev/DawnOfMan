import type { HexKey } from "../shared/HexKey";
import type { TribeView } from "../shared/TribeView";
import type { UnitView } from "../shared/UnitView";

const HUMANS_FOR_CREATING = 2;

function losingOrder(unit: UnitView, humans: number): number {
  switch (unit.kind) {
    case "Warrior":
      return 0;
    case "Human":
      return humans > HUMANS_FOR_CREATING ? 1 : 3;
    case "Leader":
      return 2;
  }
}

export function unitToLose(tribe: TribeView): HexKey | undefined {
  const humans = tribe.units.filter((unit) => unit.kind === "Human").length;
  return [...tribe.units].sort(
    (first, second) => losingOrder(first, humans) - losingOrder(second, humans),
  )[0]?.at;
}
