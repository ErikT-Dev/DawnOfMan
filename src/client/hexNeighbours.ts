import type { HexKey } from "../shared/HexKey";
import { readHexKey } from "./readHexKey";

const NEIGHBOUR_STEPS = [
  [1, 0],
  [1, -1],
  [0, -1],
  [-1, 0],
  [-1, 1],
  [0, 1],
] as const;

export function hexNeighbours(at: HexKey): ReadonlyArray<HexKey> {
  const [q, r] = readHexKey(at);
  return NEIGHBOUR_STEPS.map(([stepQ, stepR]): HexKey => `${q + stepQ},${r + stepR}`);
}
