import type { HexView } from "../shared/HexView";

export function hexName(hex: HexView): string {
  return `Hex ${hex.hex}, ${hex.land}`;
}
