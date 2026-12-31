import { useState } from "react";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { isDiscoveredHex } from "./isDiscoveredHex";
import { ownUnitAt } from "./ownUnitAt";
import type { SelectedHex } from "./SelectedHex";
import type { TileCover } from "./TileCover";
import type { TileSelection } from "./TileSelection";
import { tileSelectionAfter } from "./tileSelectionAfter";
import { tileSelectionAt } from "./tileSelectionAt";

function selectedTileOf(view: PlayerView, selection: TileSelection | null): HexKey | null {
  if (selection?.kind === "unit") {
    return view.own.pieces.find(({ id }) => id === selection.id)?.at ?? null;
  }
  return selection !== null && isDiscoveredHex(view, selection.at) ? selection.at : null;
}

export function useSelectedHex(
  view: PlayerView,
  { isTileCovered, uncoverTile }: TileCover,
): SelectedHex {
  const [chosen, setChosen] = useState(() => tileSelectionAfter(null, view, view));
  const [lastView, setLastView] = useState(view);
  if (view !== lastView) {
    setLastView(view);
    setChosen(tileSelectionAfter(chosen, lastView, view));
  }
  const selected = selectedTileOf(view, chosen);
  return {
    selected,
    selectedUnit: ownUnitAt(view, selected),
    openTile: (at) => {
      uncoverTile();
      if (at !== null || !isTileCovered) {
        setChosen(at === null ? null : tileSelectionAt(view, at));
      }
    },
  };
}
