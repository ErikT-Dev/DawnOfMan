import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";
import type { ScoutingView } from "../../src/shared/ScoutingView.ts";
import { inExpectedOrder } from "./inExpectedOrder.ts";

function inOrderOf(actual: ReadonlyArray<string>, expected: unknown): ReadonlyArray<string> {
  const places: ReadonlyArray<unknown> = Array.isArray(expected) ? expected : [];
  return inExpectedOrder(actual, places.map(String));
}

export function scoutingForThen(scouting: ScoutingView | null, expected: unknown): unknown {
  if (scouting === null) {
    return "none";
  }
  const places = isRecord(expected) ? expected : {};
  return {
    unit: scouting.unit,
    opened: scouting.opened,
    can_uncover: inOrderOf(scouting.canUncover, places["can_uncover"]),
    can_enter: inOrderOf(scouting.canEnter, places["can_enter"]),
  };
}
