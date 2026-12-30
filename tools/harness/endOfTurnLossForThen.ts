import type { TribeView } from "../../src/shared/TribeView.ts";

export function endOfTurnLossForThen({ endOfTurnLoss: loss }: TribeView): unknown {
  return loss === null
    ? "none"
    : { food: loss.food, health: loss.health, unit: loss.willLoseUnit };
}
