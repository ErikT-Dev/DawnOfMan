import type { HexKey } from "../../shared/HexKey";
import type { HexView } from "../../shared/HexView";
import type { LandType } from "../../shared/LandType";
import { landSlugOf } from "../landSlugOf";
import { readHexKey } from "../readHexKey";

const SEA_VARIANTS = 2;
const LAND_VARIANTS = 3;

function variantCountOf(land: LandType): number {
  return land === "Sea" ? SEA_VARIANTS : LAND_VARIANTS;
}

function stableHashOf(at: HexKey): number {
  const [q, r] = readHexKey(at);
  const mixed = Math.imul(q, 73856093) ^ Math.imul(r, 19349663);
  const spread = Math.imul(mixed ^ (mixed >>> 16), 0x45d9f3b);
  return (spread ^ (spread >>> 16)) >>> 0;
}

export function tileModelNameOf(hex: HexView): string | null {
  if (hex.kind !== "face_up") {
    return null;
  }
  const variant = 1 + (stableHashOf(hex.at) % variantCountOf(hex.land));
  return `${landSlugOf(hex.land)}-${String(variant)}`;
}
