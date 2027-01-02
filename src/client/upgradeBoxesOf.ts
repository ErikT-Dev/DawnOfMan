import type { TribeView } from "../shared/TribeView";
import { UPGRADE_KINDS } from "../shared/UPGRADE_KINDS";
import type { TrackBox } from "./TrackBox";

export function upgradeBoxesOf({ upgrades }: TribeView): ReadonlyArray<TrackBox> {
  const held = UPGRADE_KINDS.filter((kind) => upgrades[kind] > 0)
    .map((kind) => `${String(upgrades[kind])} ${kind}`)
    .join(", ");
  return held === "" ? [] : [{ name: "Hex upgrades", value: held, width: "full" }];
}
