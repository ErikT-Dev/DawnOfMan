import type { Domestication } from "../../../shared/Domestication";
import type { PaintedPlace } from "./PaintedPlace";

type FlagFoot = readonly [right: number, down: number];

const SMALL_FLAG = 0.6;

const FLAG_FEET: Readonly<Record<Domestication, readonly [FlagFoot, ...FlagFoot[]]>> = {
  animals: [
    [124, 2],
    [-124, 2],
    [62, -60],
    [-62, -60],
  ],
  grains: [
    [-124, 20],
    [124, 20],
    [-62, -62],
    [62, -62],
  ],
};

const FEET_BESIDE_A_SETTLEMENT: readonly [FlagFoot, ...FlagFoot[]] = [
  [110, 50],
  [82, 50],
  [134, 50],
  [58, 50],
];

export function flagPlaceOf(
  kind: Domestication,
  rank: number,
  isBesideASettlement: boolean,
): PaintedPlace {
  const feet = isBesideASettlement ? FEET_BESIDE_A_SETTLEMENT : FLAG_FEET[kind];
  const [right, down] = feet[rank] ?? feet[0];
  return { right, down, size: isBesideASettlement ? SMALL_FLAG : 1 };
}
