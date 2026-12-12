import type { HexView } from "../shared/HexView";
import { landColourToken } from "./landColourToken";

export function hexColourToken(hex: HexView): string {
  return hex.kind === "face_up" ? landColourToken(hex.land) : "--colour-hex-face-down";
}
