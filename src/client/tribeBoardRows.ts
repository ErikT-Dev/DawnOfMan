import { TRADITIONS } from "../shared/TRADITIONS";
import type { TribeView } from "../shared/TribeView";
import { UPGRADE_KINDS } from "../shared/UPGRADE_KINDS";
import { UPKEEP_PAYMENTS } from "../shared/UPKEEP_PAYMENTS";
import type { GameIconName } from "./icons/GameIconName";
import type { TrackRow } from "./TrackRow";

function ofLimit(value: number, limit: number): string {
  return `${String(value)} of ${String(limit)}`;
}

function tile(name: string, value: string | number, icon: GameIconName | null = null): TrackRow {
  return { name, value: String(value), form: "tile", icon };
}

function line(name: string, value: string): TrackRow {
  return { name, value, form: "line", icon: null };
}

function meter(name: "Food" | "Health", filled: number, limit: number): TrackRow {
  return { name, value: ofLimit(filled, limit), form: { filled, limit }, icon: name };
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

export function tribeBoardRows(tribe: TribeView): ReadonlyArray<TrackRow> {
  return [
    { name: "Victory points", value: String(tribe.victoryPoints), form: "wideTile", icon: null },
    tile("End points", tribe.endPoints),
    meter("Food", tribe.food, tribe.foodLimit),
    meter("Health", tribe.health, tribe.healthLimit),
    tile("Action", ofLimit(tribe.action, tribe.actionCount), "Action"),
    tile("Influence", ofLimit(tribe.influence, tribe.influenceCount), "Influence"),
    tile("Influence unspent", tribe.unspentInfluence),
    tile("Strength", tribe.strength, "Strength"),
    tile("Strength in effect", tribe.strengthInEffect),
    tile("Hex upgrades", upgradesText(tribe)),
    tile("Upkeep level", tribe.upkeepLevel),
    { name: "Upkeep cost", value: upkeepCostText(tribe), form: "wideTile", icon: null },
    tile("Experience", tribe.experience),
    tile("Marked boxes", listOrNone(tribe.markedBoxes, "None")),
    tile("Craft", tribe.craft),
    line("Exhaustion counters", `${String(tribe.exhaustionCounters)} in supply`),
    tile("Age", tribe.age),
    line("Mastered ages", listOrNone(tribe.masteredAges, "None")),
    line("Holding places", `${String(tribe.cards.length)} of ${String(tribe.holdingPlaces)} used`),
    line("Home terrain", tribe.homeTerrain ?? "Not chosen"),
    line("Unlocked", listOrNone(tribe.unlocked, "Nothing yet")),
    line("Traditions", traditionsText(tribe)),
    line("Spirit guidance", listOrNone(tribe.spiritGuidance, "None")),
  ];
}
