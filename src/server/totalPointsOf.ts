import type { TribeResult } from "../shared/TribeResult";

export function totalPointsOf({
  victoryPoints,
  endPoints,
}: Pick<TribeResult, "victoryPoints" | "endPoints">): number {
  return Object.values(endPoints).reduce((sum, points) => sum + points, victoryPoints);
}
