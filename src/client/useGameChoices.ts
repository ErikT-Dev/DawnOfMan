import { useState } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { chooseHex } from "./chooseHex";
import type { GameChoices } from "./GameChoices";
import type { GameStore } from "./GameStore";
import { isDiscoveredHex } from "./isDiscoveredHex";
import { myUnits } from "./myUnits";
import { nextScoutStep } from "./nextScoutStep";
import { scoutIntentFor } from "./scoutIntentFor";

export function useGameChoices(store: GameStore, view: PlayerView): GameChoices {
  const [chosen, setChosen] = useState<HexKey | null>(null);
  const [scoutFrom, setScoutFrom] = useState<HexKey | null>(null);
  const units = myUnits(view);
  const selected = chosen !== null && isDiscoveredHex(view, chosen) ? chosen : null;
  const selectedUnit = units.some((unit) => unit.at === selected) ? selected : null;
  const scoutStep = nextScoutStep(
    view,
    units.some((unit) => unit.at === scoutFrom) ? scoutFrom : null,
  );
  function send(intent: GameIntent): void {
    store.sendIntent(intent);
    setChosen(null);
    setScoutFrom(null);
  }
  function chooseMapHex(at: HexKey): void {
    if (scoutStep !== null) {
      const intent = scoutIntentFor(scoutStep, at);
      if (intent !== null) {
        send(intent);
      }
      return;
    }
    const choice = chooseHex(view, selected, at);
    switch (choice.kind) {
      case "move":
        send(choice.intent);
        break;
      case "select":
        setChosen(choice.at);
        break;
      case "clear":
        setChosen(null);
        break;
      case "none":
        break;
    }
  }
  return {
    selected,
    scoutStep,
    chooseHex: chooseMapHex,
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
