import type { HexKey } from "../shared/HexKey";
import { axialOf } from "./axialOf";

export function hexDistance(from: HexKey, to: HexKey): number {
  const [fromQ, fromR] = axialOf(from);
  const [toQ, toR] = axialOf(to);
  const stepsQ = toQ - fromQ;
  const stepsR = toR - fromR;
  return Math.max(Math.abs(stepsQ), Math.abs(stepsR), Math.abs(stepsQ + stepsR));
}
