import type { HexKey } from "../shared/HexKey";

const STEPS_TO_NEIGHBOURS = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]] as const;

export function hexNeighbours(at: HexKey): ReadonlyArray<HexKey> {
  const [q = 0, r = 0] = at.split(",").map(Number);
  return STEPS_TO_NEIGHBOURS.map(([stepQ, stepR]): HexKey => `${q + stepQ},${r + stepR}`);
}
