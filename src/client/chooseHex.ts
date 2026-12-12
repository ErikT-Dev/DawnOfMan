import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { HexChoice } from "./HexChoice";
import { myUnits } from "./myUnits";

export function chooseHex(view: PlayerView, selected: HexKey | null, at: HexKey): HexChoice {
  if (selected === at) {
    return { kind: "clear" };
  }
  if (myUnits(view).some((unit) => unit.at === at)) {
    return { kind: "select", at };
  }
  if (selected === null) {
    return { kind: "clear" };
  }
  return { kind: "move", intent: { type: "move", from: selected, to: at } };
}
