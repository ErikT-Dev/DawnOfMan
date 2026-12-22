import type { HexView } from "../../shared/HexView";
import { landSlugOf } from "../landSlugOf";

export function tileModelNameOf(hex: HexView): string | null {
  return hex.kind === "face_up" ? `${landSlugOf(hex.land)}-1` : null;
}
