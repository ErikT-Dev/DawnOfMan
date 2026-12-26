import { useState } from "react";
import type { TileBonus } from "../shared/TileBonus";
import type { TileBonusChoice } from "./TileBonusChoice";
import { tileBonusName } from "./tileBonusName";

export function useTileBonusChoice(bonuses: ReadonlyArray<TileBonus>): TileBonusChoice {
  const [chosenName, setChosenName] = useState<string | null>(null);
  const chosen = bonuses.find((bonus) => tileBonusName(bonus) === chosenName) ?? null;
  return {
    chosen,
    foundTiles: chosen === null || chosen.at.length === 0 ? null : chosen.at,
    toggle: (bonus) => {
      setChosenName(bonus === chosen ? null : tileBonusName(bonus));
    },
    clear: () => {
      setChosenName(null);
    },
  };
}
