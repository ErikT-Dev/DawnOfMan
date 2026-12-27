const WHOLE_TILE = 0.865;
const INSIDE_SETTLEMENT_OUTLINE = 0.738;
const INSIDE_SELECTION = 0.638;

export function clearRimOf(isSettled: boolean, isSelected: boolean): number {
  if (isSelected) {
    return INSIDE_SELECTION;
  }
  return isSettled ? INSIDE_SETTLEMENT_OUTLINE : WHOLE_TILE;
}
