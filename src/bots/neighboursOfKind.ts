import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { hexIndexOf } from "./hexIndexOf";

const AXIAL_DIRECTIONS = [
  [1, 0],
  [1, -1],
  [0, -1],
  [-1, 0],
  [-1, 1],
  [0, 1],
] as const;

export function neighboursOfKind(
  at: HexKey,
  view: PlayerView,
  kind: "face_up" | "face_down",
): ReadonlyArray<HexKey> {
  const [q = 0, r = 0] = at.split(",").map(Number);
  return AXIAL_DIRECTIONS.map(([stepQ, stepR]): HexKey => `${q + stepQ},${r + stepR}`).filter(
    (key) => hexIndexOf(view).get(key)?.kind === kind,
  );
}
