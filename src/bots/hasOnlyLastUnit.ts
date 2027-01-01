import type { TribeView } from "../shared/TribeView";

export function hasOnlyLastUnit(tribe: TribeView): boolean {
  return tribe.units.length === 1;
}
