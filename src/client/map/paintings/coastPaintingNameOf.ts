import type { CoastLayer } from "../CoastLayer";
import type { TileSide } from "../TileSide";

export function coastPaintingNameOf(layer: CoastLayer, side: TileSide, version: number): string {
  return `${layer}-${side}-${String(version)}`;
}
