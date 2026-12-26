import { useState } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { chooseHex } from "./chooseHex";
import type { GameChoices } from "./GameChoices";
import type { GameStore } from "./GameStore";
import { moveChoiceOf } from "./moveChoiceOf";
import { nextScoutStep } from "./nextScoutStep";
import { ownUnitAt } from "./ownUnitAt";
import { scoutIntentFor } from "./scoutIntentFor";
import { useSelectedHex } from "./useSelectedHex";
import { useTileChoosing } from "./useTileChoosing";

export function useGameChoices(store: GameStore, view: PlayerView): GameChoices {
  const { selected, selectedUnit, setSelected } = useSelectedHex(view);
  const [scoutFrom, setScoutFrom] = useState<HexKey | null>(null);
  const scoutStep = nextScoutStep(view, ownUnitAt(view, scoutFrom));
  function send(intent: GameIntent): void {
    store.sendIntent(intent);
    setSelected(null);
    setScoutFrom(null);
  }
  const tileChoosing = useTileChoosing(
    scoutStep === null ? moveChoiceOf(view, selectedUnit) : null,
    send,
  );
  function select(at: HexKey | null): void {
    tileChoosing.letGo();
    setSelected(at);
  }
  function chooseMapHex(at: HexKey): void {
    if (scoutStep !== null) {
      const intent = scoutIntentFor(scoutStep, at);
      if (intent !== null) {
        send(intent);
      }
      return;
    }
    const choice = chooseHex({ view, selected, ...tileChoosing }, at);
    switch (choice.kind) {
      case "pick":
        tileChoosing.pick(choice.at);
        break;
      case "select":
        select(choice.at);
        break;
      case "let_go":
        tileChoosing.letGo();
        break;
    }
  }
  return {
    selected,
    scoutStep,
    tileChoosing,
    chooseHex: chooseMapHex,
    selectHex: (at) => {
      select(at === selected ? null : at);
    },
    send,
    startScout: () => {
      setScoutFrom(selectedUnit);
    },
    stayAfterScout: () => {
      send({ type: "finish_scouting" });
    },
    cancelScout: () => {
      setScoutFrom(null);
    },
  };
}
