import { useState } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { TileSearch } from "./TileSearch";
import type { TileSearchName } from "./TileSearchName";
import { tilesWithAnyOf } from "./tilesWithAnyOf";

export function useTileSearch(view: PlayerView): TileSearch {
  const [wanted, setWanted] = useState<ReadonlyArray<TileSearchName>>([]);
  return {
    wanted,
    tiles: tilesWithAnyOf(view, wanted),
    toggle: (name) => {
      setWanted(
        wanted.includes(name) ? wanted.filter((other) => other !== name) : [...wanted, name],
      );
    },
    clear: () => {
      setWanted([]);
    },
  };
}
