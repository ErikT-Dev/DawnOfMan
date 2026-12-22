import type { HexKey } from "../../shared/HexKey";
import { readHexKey } from "../readHexKey";

export function stableHashOf(at: HexKey): number {
  const [q, r] = readHexKey(at);
  const mixed = Math.imul(q, 73856093) ^ Math.imul(r, 19349663);
  const spread = Math.imul(mixed ^ (mixed >>> 16), 0x45d9f3b);
  return (spread ^ (spread >>> 16)) >>> 0;
}
