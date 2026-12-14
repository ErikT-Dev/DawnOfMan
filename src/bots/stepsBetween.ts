import type { HexKey } from "../shared/HexKey";

function cubeOf(at: HexKey): readonly [number, number, number] {
  const [q = 0, r = 0] = at.split(",").map(Number);
  return [q, r, -q - r];
}

export function stepsBetween(from: HexKey, to: HexKey): number {
  const fromCube = cubeOf(from);
  const toCube = cubeOf(to);
  return Math.max(...fromCube.map((value, axis) => Math.abs(value - (toCube[axis] ?? 0))));
}
