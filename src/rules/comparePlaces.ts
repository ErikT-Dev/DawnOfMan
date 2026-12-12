import type { HexKey } from "../shared/HexKey";
import { axialOf } from "./axialOf";

export function comparePlaces(first: HexKey, second: HexKey): number {
  const [firstQ, firstR] = axialOf(first);
  const [secondQ, secondR] = axialOf(second);
  return firstQ === secondQ ? firstR - secondR : firstQ - secondQ;
}
