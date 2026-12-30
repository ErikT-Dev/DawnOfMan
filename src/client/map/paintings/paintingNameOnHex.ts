import type { HexView } from "../../../shared/HexView";
import { exhaustedPaintingNameOf } from "./exhaustedPaintingNameOf";

export function paintingNameOnHex(hex: HexView | undefined, painting: string): string {
  return hex?.kind === "face_up" && hex.exhaustedBy !== null
    ? exhaustedPaintingNameOf(painting)
    : painting;
}
