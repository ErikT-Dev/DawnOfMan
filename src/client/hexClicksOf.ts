import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { chooseHex } from "./chooseHex";
import type { GameChoices } from "./GameChoices";

type ClickedGame = Pick<
  GameChoices,
  "selected" | "scouting" | "isChoosingForAction" | "tileChoosing"
> & {
  readonly view: PlayerView;
  readonly select: (at: HexKey | null) => void;
};

export function hexClicksOf(game: ClickedGame): Pick<GameChoices, "chooseHex" | "selectHex"> {
  const { view, selected, scouting, isChoosingForAction, tileChoosing, select } = game;
  return {
    chooseHex: (at) => {
      const choice = chooseHex({ view, selected, ...tileChoosing }, at);
      if (choice.kind === "pick") {
        tileChoosing.pick(choice.at);
      } else if (choice.kind === "select" && scouting === null) {
        select(isChoosingForAction ? at : choice.at);
      } else {
        tileChoosing.letGo();
      }
    },
    selectHex: (at) => {
      select(at === selected && !isChoosingForAction ? null : at);
    },
  };
}
