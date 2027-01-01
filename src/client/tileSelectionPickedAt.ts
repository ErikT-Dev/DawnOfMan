import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { TileSelection } from "./TileSelection";
import { tileSelectionAt } from "./tileSelectionAt";

export function tileSelectionPickedAt(view: PlayerView, at: HexKey): TileSelection {
  const selection = tileSelectionAt(view, at);
  return selection.kind === "unit"
    ? { ...selection, pickedInVersion: view.stateVersion }
    : selection;
}
