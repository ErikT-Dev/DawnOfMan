import type { PaintedPlace } from "../paintings/PaintedPlace";

const WHOLE_TILE = 1;
const INSIDE_A_SETTLEMENT_OUTLINE = 0.91;
const INSIDE_THE_SELECTION = 0.76;

export function eventEdgePlaceOf(isSettled: boolean, isSelected: boolean): PaintedPlace {
  if (isSelected) {
    return { right: 0, down: 0, size: INSIDE_THE_SELECTION };
  }
  return { right: 0, down: 0, size: isSettled ? INSIDE_A_SETTLEMENT_OUTLINE : WHOLE_TILE };
}
