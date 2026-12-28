import type { TribeView } from "../shared/TribeView";

export function missingFoodFor(tribe: TribeView, foodChange: number): number {
  return Math.max(0, -(tribe.food + foodChange));
}
