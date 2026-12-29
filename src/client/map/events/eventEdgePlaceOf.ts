import type { PaintedPlace } from "../paintings/PaintedPlace";

const WHOLE_TILE = 1;
const INSIDE_A_SETTLEMENT_OUTLINE = 0.91;

export function eventEdgePlaceOf(isSettled: boolean): PaintedPlace {
  return { right: 0, down: 0, size: isSettled ? INSIDE_A_SETTLEMENT_OUTLINE : WHOLE_TILE };
}
