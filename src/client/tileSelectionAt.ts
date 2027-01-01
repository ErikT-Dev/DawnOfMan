import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { canUnitActOn } from "./canUnitActOn";
import type { TileSelection } from "./TileSelection";

export function tileSelectionAt(view: PlayerView, at: HexKey): TileSelection {
  const { pieces } = view.own;
  const unit = pieces.find((piece) => piece.kind === "unit" && piece.at === at);
  return unit === undefined
    ? { kind: "tile", at }
    : {
        kind: "unit",
        id: unit.id,
        couldAct: canUnitActOn(view, at),
        line: pieces.map(({ id }) => id),
        pickedInVersion: null,
      };
}
