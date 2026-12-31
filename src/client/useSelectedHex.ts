import { useState } from "react";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { GamePick } from "./GamePick";
import { isDiscoveredHex } from "./isDiscoveredHex";
import { ownUnitAt } from "./ownUnitAt";
import type { SelectedHex } from "./SelectedHex";
import type { TileCover } from "./TileCover";
import type { TileSelection } from "./TileSelection";
import { tileSelectionAfter } from "./tileSelectionAfter";
import { tileSelectionAt } from "./tileSelectionAt";

function selectedTileOf(view: PlayerView, selection: TileSelection | null): HexKey | null {
  if (selection === null || selection.kind === "first_unit") {
    return null;
  }
  if (selection.kind === "unit") {
    return view.own.pieces.find(({ id }) => id === selection.id)?.at ?? null;
  }
  return isDiscoveredHex(view, selection.at) ? selection.at : null;
}

function versionOfPick(selection: TileSelection | null): number | null {
  return selection?.kind === "unit" ? selection.pickedInVersion : null;
}

function gamePickOf(selection: TileSelection | null, at: HexKey | null): GamePick | null {
  const version = versionOfPick(selection);
  return version === null || at === null ? null : { at, version };
}

export function useSelectedHex(
  view: PlayerView,
  { isTileCovered, uncoverTile, uncoverTileUnlessChatIsOpen }: TileCover,
): SelectedHex {
  const [chosen, setChosen] = useState(() => tileSelectionAfter(null, null, view));
  const [lastView, setLastView] = useState(view);
  if (view !== lastView) {
    setLastView(view);
    const next = tileSelectionAfter(chosen, lastView, view);
    setChosen(next);
    if (versionOfPick(next) !== null && versionOfPick(next) !== versionOfPick(chosen)) {
      uncoverTileUnlessChatIsOpen();
    }
  }
  const selected = selectedTileOf(view, chosen);
  return {
    selected,
    selectedUnit: ownUnitAt(view, selected),
    gamePick: gamePickOf(chosen, selected),
    openTile: (at) => {
      uncoverTile();
      if (at !== null || !isTileCovered) {
        setChosen(at === null ? null : tileSelectionAt(view, at));
      }
    },
  };
}
