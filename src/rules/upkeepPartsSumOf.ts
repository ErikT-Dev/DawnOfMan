import type { UpkeepPart } from "../shared/UpkeepPart";

export function upkeepPartsSumOf(parts: ReadonlyArray<UpkeepPart>): number {
  return parts.reduce((sum, { adds }) => sum + adds, 0);
}
