import type { TribeView } from "../shared/TribeView";
import { UPGRADE_KINDS } from "../shared/UPGRADE_KINDS";
import { UPKEEP_PAYMENTS } from "../shared/UPKEEP_PAYMENTS";
import { ofLimit } from "./ofLimit";
import type { TrackBox } from "./TrackBox";

function half(name: string, value: string | number): TrackBox {
  return { name, value: String(value), width: "half" };
}

function upkeepBoxes({ upkeepLevel, upkeepCost }: TribeView): ReadonlyArray<TrackBox> {
  const cost = UPKEEP_PAYMENTS.filter((payment) => upkeepCost[payment] > 0)
    .map((payment) => `${String(upkeepCost[payment])} ${payment}`)
    .join(", ");
  const level = { name: "Upkeep level", value: String(upkeepLevel) };
  return cost === ""
    ? [{ ...level, width: "full" }]
    : [
        { ...level, width: "third" },
        { name: "Upkeep cost", value: cost, width: "twoThirds" },
      ];
}

function upgradeBoxes({ upgrades }: TribeView): ReadonlyArray<TrackBox> {
  const held = UPGRADE_KINDS.filter((kind) => upgrades[kind] > 0)
    .map((kind) => `${String(upgrades[kind])} ${kind}`)
    .join(", ");
  return held === "" ? [] : [{ name: "Hex upgrades", value: held, width: "full" }];
}

export function trackBoxesOf(tribe: TribeView): ReadonlyArray<TrackBox> {
  return [
    half("Action", ofLimit(tribe.action, tribe.actionCount)),
    half("Influence", ofLimit(tribe.influence, tribe.influenceCount)),
    half("Strength", tribe.strength),
    half("Strength in effect", tribe.strengthInEffect),
    ...upkeepBoxes(tribe),
    half("Experience", tribe.experience),
    half("Craft", tribe.craft),
    ...upgradeBoxes(tribe),
  ];
}
