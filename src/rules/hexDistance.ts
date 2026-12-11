import type { HexKey } from "../shared/HexKey";

function readAxial(at: HexKey): readonly [number, number] {
  const [q, r] = at.split(",").map(Number);
  return [q ?? 0, r ?? 0];
}

export function hexDistance(from: HexKey, to: HexKey): number {
  const [fromQ, fromR] = readAxial(from);
  const [toQ, toR] = readAxial(to);
  const stepsQ = toQ - fromQ;
  const stepsR = toR - fromR;
  return Math.max(Math.abs(stepsQ), Math.abs(stepsR), Math.abs(stepsQ + stepsR));
}
