import type { HexKey } from "../shared/HexKey";
import { readHexKey } from "./readHexKey";

const HEX_WIDTH = Math.sqrt(3);
const HEX_ROW_HEIGHT = 1.5;

export function hexCentre(at: HexKey): readonly [number, number] {
  const [q, r] = readHexKey(at);
  return [HEX_WIDTH * (q + r / 2), HEX_ROW_HEIGHT * r];
}
