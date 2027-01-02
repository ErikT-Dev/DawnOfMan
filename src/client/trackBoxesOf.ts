import type { TribeView } from "../shared/TribeView";
import { ofLimit } from "./ofLimit";
import type { TrackBox } from "./TrackBox";

export function trackBoxesOf(tribe: TribeView): ReadonlyArray<TrackBox> {
  return [
    { name: "Action", value: ofLimit(tribe.action, tribe.actionCount), width: "third" },
    { name: "Influence", value: ofLimit(tribe.influence, tribe.influenceCount), width: "third" },
    { name: "Craft", value: String(tribe.craft), width: "third" },
  ];
}
