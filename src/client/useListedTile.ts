import { useState } from "react";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { GamePick } from "./GamePick";
import { hexNeighbours } from "./hexNeighbours";
import { SENTENCE_HEIGHT } from "./SENTENCE_HEIGHT";
import { settlementOnHex } from "./settlementOnHex";
import type { TilesInView } from "./TilesInView";
import { unitOnHex } from "./unitOnHex";

type ListedTile = {
  readonly pointed: HexKey | null;
  readonly tilesInView: TilesInView | null;
  readonly point: (at: HexKey | null) => void;
  readonly show: (at: HexKey) => void;
};

type ShownTile = {
  readonly at: HexKey;
  readonly time: number;
};

function hasPiece(view: PlayerView, at: HexKey): boolean {
  return unitOnHex(view, at) !== null || settlementOnHex(view, at) !== null;
}

export function useListedTile(
  view: PlayerView,
  asked: TilesInView | null,
  gamePick: GamePick | null,
): ListedTile {
  const [pointed, setPointed] = useState<HexKey | null>(null);
  const [shown, setShown] = useState<ShownTile | null>(null);
  const [timesShown, setTimesShown] = useState(0);
  const askedId = asked?.id ?? null;
  const [lastAskedId, setLastAskedId] = useState(askedId);
  if (askedId !== lastAskedId) {
    setLastAskedId(askedId);
    if (askedId !== null) {
      setShown(null);
    }
  }
  function show(at: HexKey): void {
    setShown({ at, time: timesShown });
    setTimesShown(timesShown + 1);
  }
  const pickedInVersion = gamePick?.version ?? null;
  const [lastPickedInVersion, setLastPickedInVersion] = useState<number | null>(null);
  if (pickedInVersion !== lastPickedInVersion) {
    setLastPickedInVersion(pickedInVersion);
    if (gamePick !== null) {
      show(gamePick.at);
    }
  }
  return {
    pointed: pointed !== null && hasPiece(view, pointed) ? pointed : null,
    tilesInView:
      shown === null
        ? asked
        : {
            id: `list ${String(shown.time)}`,
            tiles: [shown.at, ...hexNeighbours(shown.at)],
            coveredHeight: SENTENCE_HEIGHT,
          },
    point: setPointed,
    show,
  };
}
