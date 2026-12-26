import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { chooseHex } from "./chooseHex";
import type { GameChoices } from "./GameChoices";
import type { GameStore } from "./GameStore";
import { moveChoiceOf } from "./moveChoiceOf";
import type { PendingAction } from "./PendingAction";
import { useScouting } from "./useScouting";
import { useSelectedHex } from "./useSelectedHex";
import { useTileChoosing } from "./useTileChoosing";

export function useGameChoices(
  store: GameStore,
  view: PlayerView,
  pending: ReadonlyArray<PendingAction>,
): GameChoices {
  const { selected, selectedUnit, setSelected } = useSelectedHex(view);
  const { scouting, scoutFrom } = useScouting(view, pending);
  function send(intent: GameIntent): void {
    store.sendIntent(intent);
    if (intent.type !== "start_scouting") {
      setSelected(null);
      scoutFrom(null);
    }
  }
  const tileChoosing = useTileChoosing(
    scouting === null ? moveChoiceOf(view, selectedUnit) : scouting.choice,
    send,
  );
  function select(at: HexKey | null): void {
    tileChoosing.letGo();
    setSelected(at);
  }
  function chooseMapHex(at: HexKey): void {
    const choice = chooseHex({ view, selected, ...tileChoosing }, at);
    if (choice.kind === "pick") {
      tileChoosing.pick(choice.at);
    } else if (choice.kind === "select" && scouting === null) {
      select(choice.at);
    } else {
      tileChoosing.letGo();
    }
  }
  return {
    selected: scouting?.unit ?? selected,
    scouting,
    tileChoosing,
    chooseHex: chooseMapHex,
    selectHex: (at) => {
      select(at === selected ? null : at);
    },
    send,
    startScout: () => {
      scoutFrom(selectedUnit);
    },
    cancelScout: () => {
      scoutFrom(null);
    },
  };
}
