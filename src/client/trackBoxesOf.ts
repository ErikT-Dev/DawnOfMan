import type { TribeView } from "../shared/TribeView";
import { UPGRADE_KINDS } from "../shared/UPGRADE_KINDS";
import { ofLimit } from "./ofLimit";
import type { TrackBox } from "./TrackBox";

function third(name: string, value: string | number): TrackBox {
  return { name, value: String(value), width: "third" };
}

function half(name: string, value: string | number): TrackBox {
  return { name, value: String(value), width: "half" };
}

function upgradeBoxes({ upgrades }: TribeView): ReadonlyArray<TrackBox> {
  const held = UPGRADE_KINDS.filter((kind) => upgrades[kind] > 0)
    .map((kind) => `${String(upgrades[kind])} ${kind}`)
    .join(", ");
  return held === "" ? [] : [{ name: "Hex upgrades", value: held, width: "full" }];
}

export function trackBoxesOf(tribe: TribeView): ReadonlyArray<TrackBox> {
  return [
    third("Action", ofLimit(tribe.action, tribe.actionCount)),
    third("Influence", ofLimit(tribe.influence, tribe.influenceCount)),
    third("Craft", tribe.craft),
    half("Strength", tribe.strength),
    half("Strength in effect", tribe.strengthInEffect),
    half("Experience", tribe.experience),
    ...upgradeBoxes(tribe),
  ];
}
