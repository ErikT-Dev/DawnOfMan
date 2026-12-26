import type { ConquestChoice } from "../shared/ConquestChoice";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { settlementOnHex } from "./settlementOnHex";
import { unitTilesAt } from "./unitTilesAt";

export function attackPlaces(
  view: PlayerView,
  unit: HexKey,
  settlement: ConquestChoice | null,
): ReadonlyArray<HexKey> {
  return (unitTilesAt(view, unit)?.attack ?? []).filter(
    (at) => (settlementOnHex(view, at) === null) === (settlement === null),
  );
}
