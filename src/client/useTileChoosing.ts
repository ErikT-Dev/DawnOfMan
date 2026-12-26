import { useState } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PickedTile } from "./PickedTile";
import type { TileChoice } from "./TileChoice";
import type { TileChoosing } from "./TileChoosing";
import { useEscapeKey } from "./useEscapeKey";

export function useTileChoosing(
  choice: TileChoice | null,
  send: (intent: GameIntent) => void,
): TileChoosing {
  const [chosen, setChosen] = useState<PickedTile | null>(null);
  const picked =
    choice?.id === chosen?.choiceId
      ? (choice?.tiles.find((tile) => tile.at === chosen?.at) ?? null)
      : null;
  function letGo(): void {
    setChosen(null);
  }
  useEscapeKey(picked === null ? null : letGo);
  return {
    choice,
    picked,
    pick: (at) => {
      const tile = choice?.tiles.find((candidate) => candidate.at === at);
      if (tile?.action === null) {
        send(tile.intent);
      } else {
        setChosen(choice === null ? null : { choiceId: choice.id, at });
      }
    },
    take: () => {
      if (picked !== null) {
        letGo();
        send(picked.intent);
      }
    },
    letGo,
  };
}
