import type { TribeView } from "../shared/TribeView";
import { UPKEEP_PAYMENTS } from "../shared/UPKEEP_PAYMENTS";

type BoardRow = readonly [name: string, value: string];

function ofLimit(value: number, limit: number): string {
  return `${String(value)} of ${String(limit)}`;
}

function listOrNone(items: ReadonlyArray<string | number>, none: string): string {
  return items.length === 0 ? none : items.map(String).join(", ");
}

function upkeepCostText(tribe: TribeView): string {
  const parts = UPKEEP_PAYMENTS.filter((payment) => tribe.upkeepCost[payment] > 0).map(
    (payment) => `${String(tribe.upkeepCost[payment])} ${payment}`,
  );
  return listOrNone(parts, "Nothing");
}

export function tribeBoardRows(tribe: TribeView): ReadonlyArray<BoardRow> {
  return [
    ["Victory points", String(tribe.victoryPoints)],
    ["Food", ofLimit(tribe.food, tribe.foodLimit)],
    ["Health", ofLimit(tribe.health, tribe.healthLimit)],
    ["Action", ofLimit(tribe.action, tribe.actionCount)],
    ["Influence", ofLimit(tribe.influence, tribe.influenceCount)],
    ["Influence unspent", String(tribe.unspentInfluence)],
    ["Strength", String(tribe.strength)],
    ["Strength in effect", String(tribe.strengthInEffect)],
    ["Upkeep level", String(tribe.upkeepLevel)],
    ["Upkeep cost", upkeepCostText(tribe)],
    ["Experience", String(tribe.experience)],
    ["Marked boxes", listOrNone(tribe.markedBoxes, "None")],
    ["Craft", String(tribe.craft)],
    ["Exhaustion counters", `${String(tribe.exhaustionCounters)} in supply`],
    ["Age", String(tribe.age)],
    ["Home terrain", tribe.homeTerrain ?? "Not chosen"],
    ["Unlocked", listOrNone(tribe.unlocked, "Nothing yet")],
  ];
}
