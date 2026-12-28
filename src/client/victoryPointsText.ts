import type { TribeView } from "../shared/TribeView";

export function victoryPointsText(
  { victoryPoints, endPoints }: TribeView,
  isMatchOver: boolean,
): string {
  return isMatchOver
    ? String(victoryPoints + endPoints)
    : `${String(victoryPoints)} (+${String(endPoints)})`;
}
