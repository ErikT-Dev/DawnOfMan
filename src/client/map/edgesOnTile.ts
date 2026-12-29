import type { HexKey } from "../../shared/HexKey";
import type { PlayerView } from "../../shared/PlayerView";
import { settlementOnHex } from "../settlementOnHex";

export function edgesOnTile(
  view: PlayerView,
  at: HexKey,
  found: ReadonlyArray<HexKey> | null,
): number {
  const hex = view.hexes.find((candidate) => candidate.at === at);
  const spot = hex?.kind === "face_up" ? hex.eventSpot : null;
  return [
    settlementOnHex(view, at) !== null,
    spot === "Easy going" || spot === "Plenty",
    found?.includes(at) === true,
  ].filter(Boolean).length;
}
