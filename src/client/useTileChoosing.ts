import { useState } from "react";
import type { PickedTile } from "./PickedTile";
import type { TileChoice } from "./TileChoice";
import type { TileChoosing } from "./TileChoosing";
import type { TileStep } from "./TileStep";
import { useEscapeKey } from "./useEscapeKey";
import { useRepeatedClick } from "./useRepeatedClick";

export function useTileChoosing(
  choice: TileChoice | null,
  isByGame: boolean,
  takeStep: (step: TileStep) => void,
): TileChoosing {
  const [chosen, setChosen] = useState<PickedTile | null>(null);
  const isRepeatedClick = useRepeatedClick();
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
    isByGame,
    picked,
    pick: (at) => {
      const tile = choice?.tiles.find((candidate) => candidate.at === at);
      if (tile?.action === null) {
        if (!isRepeatedClick.current) {
          takeStep(tile.step);
        }
      } else {
        setChosen(choice === null ? null : { choiceId: choice.id, at });
      }
    },
    take: () => {
      if (picked !== null) {
        letGo();
        takeStep(picked.step);
      }
    },
    letGo,
  };
}
