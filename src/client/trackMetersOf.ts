import type { TribeView } from "../shared/TribeView";
import { ofLimit } from "./ofLimit";
import type { TrackMeter } from "./TrackMeter";

type MeterAmounts = Pick<TrackMeter, "filled" | "limit" | "lost">;

function meter(
  name: TrackMeter["name"],
  amounts: MeterAmounts,
  warning: string | null,
): TrackMeter {
  return { name, value: ofLimit(amounts.filled, amounts.limit), ...amounts, warning };
}

function unitLossWarning(isOwnBoard: boolean): string {
  return isOwnBoard ? "You will lose a unit" : "Will lose a unit";
}

export function trackMetersOf(tribe: TribeView, isOwnBoard: boolean): ReadonlyArray<TrackMeter> {
  const loss = tribe.endOfTurnLoss;
  const food = { filled: tribe.food, limit: tribe.foodLimit, lost: loss?.food ?? 0 };
  const health = { filled: tribe.health, limit: tribe.healthLimit, lost: loss?.health ?? 0 };
  return [
    meter("Food", food, null),
    meter("Health", health, loss?.willLoseUnit === true ? unitLossWarning(isOwnBoard) : null),
  ];
}
