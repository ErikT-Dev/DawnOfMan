import type { TribeView } from "../shared/TribeView";
import type { TrackBox } from "./TrackBox";
import { victoryPointsText } from "./victoryPointsText";

export function pointBoxesOf(tribe: TribeView, isMatchOver: boolean): ReadonlyArray<TrackBox> {
  return [
    { name: "Victory points", value: victoryPointsText(tribe, isMatchOver), width: "half" },
    { name: "Age", value: String(tribe.age), width: "half" },
  ];
}
