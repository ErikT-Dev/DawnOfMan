import type { HexView } from "../shared/HexView";
import { hexEffectOf } from "./hexEffectOf";
import type { MapHex } from "./MapHex";

export function hexViewOf(hex: MapHex): HexView {
  if (!hex.isFaceUp) {
    return { kind: "face_down", at: hex.at };
  }
  return {
    kind: "face_up",
    at: hex.at,
    hex: hex.hex,
    land: hex.land,
    forage: hex.forage,
    extra: hex.extra,
    effect: hexEffectOf(hex.hex),
    exhaustedBy: hex.exhaustedBy,
    isRecovered: hex.isRecovered,
  };
}
