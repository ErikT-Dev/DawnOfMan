import type { ExtraType } from "../shared/ExtraType";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { settlementOnHex } from "./settlementOnHex";
import { unitOnHex } from "./unitOnHex";

function extraText(extra: ExtraType): string {
  const name = extra.toLowerCase();
  return extra === "Waterbody" || extra === "Mountain" ? `a ${name}` : name;
}

export function tileName(view: PlayerView, at: HexKey): string {
  const hex = view.hexes.find((candidate) => candidate.at === at);
  if (hex?.kind !== "face_up") {
    return "undiscovered tile";
  }
  const pieces = [
    unitOnHex(view, at)?.unit.kind ?? "",
    settlementOnHex(view, at)?.settlement.level ?? "",
  ]
    .filter((piece) => piece !== "")
    .join(" and ");
  return pieces === ""
    ? `${hex.land} with ${extraText(hex.extra)}`
    : `${pieces.charAt(0).toUpperCase()}${pieces.slice(1)} in ${hex.land}`;
}
