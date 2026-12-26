import { useState } from "react";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { isDiscoveredHex } from "./isDiscoveredHex";
import { ownUnitAt } from "./ownUnitAt";
import type { SelectedHex } from "./SelectedHex";
import type { TileCover } from "./TileCover";

export function useSelectedHex(
  view: PlayerView,
  { isTileCovered, uncoverTile }: TileCover,
): SelectedHex {
  const [chosen, setChosen] = useState<HexKey | null>(null);
  const selected = chosen !== null && isDiscoveredHex(view, chosen) ? chosen : null;
  return {
    selected,
    selectedUnit: ownUnitAt(view, selected),
    setSelected: setChosen,
    openTile: (at) => {
      uncoverTile();
      if (at !== null || !isTileCovered) {
        setChosen(at);
      }
    },
  };
}
