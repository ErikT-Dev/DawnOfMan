import type { TribeView } from "../shared/TribeView";
import type { TrackBox } from "./TrackBox";

export function pointBoxesOf(tribe: TribeView): ReadonlyArray<TrackBox> {
  return [
    { name: "Victory points", value: String(tribe.victoryPoints), width: "third" },
    { name: "Age", value: String(tribe.age), width: "third" },
    { name: "End points", value: String(tribe.endPoints), width: "third" },
  ];
}
