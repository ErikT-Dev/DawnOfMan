import type { HexKey } from "../shared/HexKey";

export function readHexKey(at: HexKey): readonly [number, number] {
  const [q = 0, r = 0] = at.split(",").map(Number);
  return [q, r];
}
