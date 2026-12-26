import type { PlayerView } from "../shared/PlayerView";
import type { LitTiles } from "./LitTiles";
import { useTileBonusChoice } from "./useTileBonusChoice";
import { useTileSearch } from "./useTileSearch";

export function useLitTiles(view: PlayerView): LitTiles {
  const bonusChoice = useTileBonusChoice(view.own.tileBonuses);
  const search = useTileSearch(view);
  return {
    foundTiles: search.wanted.length > 0 ? search.tiles : bonusChoice.foundTiles,
    tileSearch: {
      ...search,
      toggle: (name) => {
        bonusChoice.clear();
        search.toggle(name);
      },
    },
    tileBonusChoice: {
      ...bonusChoice,
      toggle: (bonus) => {
        search.clear();
        bonusChoice.toggle(bonus);
      },
    },
  };
}
