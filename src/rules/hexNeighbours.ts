import type { HexKey } from "../shared/HexKey";
import { axialOf } from "./axialOf";

const STEPS_TO_NEIGHBOURS = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]] as const;

export function hexNeighbours(at: HexKey): ReadonlyArray<HexKey> {
  const [q, r] = axialOf(at);
  return STEPS_TO_NEIGHBOURS.map(([stepQ, stepR]): HexKey => `${q + stepQ},${r + stepR}`);
}
