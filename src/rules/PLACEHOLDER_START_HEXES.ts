import type { HexKey } from "../shared/HexKey";
import type { Seat } from "../shared/Seat";

export const PLACEHOLDER_START_HEXES: Readonly<Record<Seat, readonly [HexKey, HexKey]>> = {
  1: ["-4,4", "3,2"],
  2: ["4,-2", "0,-5"],
  3: ["-2,-2", "-2,5"],
  4: ["-4,1", "3,-5"],
};
