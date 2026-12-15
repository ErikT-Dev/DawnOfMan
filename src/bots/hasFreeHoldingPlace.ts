import type { TribeView } from "../shared/TribeView";

export function hasFreeHoldingPlace(tribe: TribeView): boolean {
  return tribe.cards.length < tribe.holdingPlaces;
}
