import { TRADITIONS } from "../shared/TRADITIONS";
import type { TribeView } from "../shared/TribeView";
import { UPGRADE_KINDS } from "../shared/UPGRADE_KINDS";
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

function upgradesText(tribe: TribeView): string {
  const parts = UPGRADE_KINDS.filter((kind) => tribe.upgrades[kind] > 0).map(
    (kind) => `${String(tribe.upgrades[kind])} ${kind}`,
  );
  return listOrNone(parts, "None");
}

function traditionsText(tribe: TribeView): string {
  const parts = TRADITIONS.filter((tradition) => tribe.traditions[tradition] > 0).map(
    (tradition) =>
      tribe.traditions[tradition] === 1
        ? tradition
        : `${tradition} ${String(tribe.traditions[tradition])} times`,
  );
  return listOrNone(parts, "None");
}

export function tribeBoardRows(tribe: TribeView): ReadonlyArray<BoardRow> {
  return [
    ["Victory points", String(tribe.victoryPoints)],
    ["End points", String(tribe.endPoints)],
    ["Food", ofLimit(tribe.food, tribe.foodLimit)],
    ["Health", ofLimit(tribe.health, tribe.healthLimit)],
    ["Action", ofLimit(tribe.action, tribe.actionCount)],
    ["Influence", ofLimit(tribe.influence, tribe.influenceCount)],
    ["Influence unspent", String(tribe.unspentInfluence)],
    ["Strength", String(tribe.strength)],
    ["Strength in effect", String(tribe.strengthInEffect)],
    ["Hex upgrades", upgradesText(tribe)],
    ["Upkeep level", String(tribe.upkeepLevel)],
    ["Upkeep cost", upkeepCostText(tribe)],
    ["Experience", String(tribe.experience)],
    ["Marked boxes", listOrNone(tribe.markedBoxes, "None")],
    ["Craft", String(tribe.craft)],
    ["Exhaustion counters", `${String(tribe.exhaustionCounters)} in supply`],
    ["Age", String(tribe.age)],
    ["Mastered ages", listOrNone(tribe.masteredAges, "None")],
    ["Holding places", `${String(tribe.cards.length)} of ${String(tribe.holdingPlaces)} used`],
    ["Home terrain", tribe.homeTerrain ?? "Not chosen"],
    ["Unlocked", listOrNone(tribe.unlocked, "Nothing yet")],
    ["Traditions", traditionsText(tribe)],
    ["Spirit guidance", listOrNone(tribe.spiritGuidance, "None")],
  ];
}
