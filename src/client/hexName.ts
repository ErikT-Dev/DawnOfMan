import type { HexView } from "../shared/HexView";

export function hexName(hex: HexView): string {
  return hex.kind === "face_up" ? `Hex ${String(hex.hex)}, ${hex.land}` : `Face-down hex ${hex.at}`;
}
