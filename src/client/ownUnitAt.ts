import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { myUnits } from "./myUnits";

export function ownUnitAt(view: PlayerView, at: HexKey | null): HexKey | null {
  return myUnits(view).some((unit) => unit.at === at) ? at : null;
}
