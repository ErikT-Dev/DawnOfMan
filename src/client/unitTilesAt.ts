import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { UnitTileChoices } from "../shared/UnitTileChoices";

export function unitTilesAt(view: PlayerView, at: HexKey): UnitTileChoices | undefined {
  return view.own.tileChoices.units.find(({ unit }) => unit === at);
}
