import type { RefObject } from "react";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { chooseHex } from "./chooseHex";
import type { GameChoices } from "./GameChoices";

type ClickedGame = Pick<
  GameChoices,
  "selected" | "scouting" | "isChoosingForAction" | "tileChoosing"
> & {
  readonly view: PlayerView;
  readonly isRepeatedClick: RefObject<boolean>;
  readonly select: (at: HexKey | null) => void;
  readonly show: (at: HexKey) => void;
};

type HexClicks = Pick<GameChoices, "chooseHex"> & {
  readonly selectListed: (at: HexKey) => void;
};

export function hexClicksOf(game: ClickedGame): HexClicks {
  const {
    view,
    selected,
    scouting,
    isChoosingForAction,
    tileChoosing,
    select,
    show,
    isRepeatedClick,
  } = game;
  return {
    chooseHex: (at) => {
      const choice = chooseHex({ view, selected, ...tileChoosing }, at);
      if (choice.kind === "pick") {
        tileChoosing.pick(choice.at);
      } else if (choice.kind === "select" && scouting === null) {
        if (!isRepeatedClick.current) {
          select(isChoosingForAction ? at : choice.at);
        }
      } else {
        tileChoosing.letGo();
      }
    },
    selectListed: (at) => {
      const isLetGo = scouting === null && !isChoosingForAction && at === selected;
      if (scouting === null) {
        select(isLetGo ? null : at);
      }
      if (!isLetGo) {
        show(at);
      }
    },
  };
}
