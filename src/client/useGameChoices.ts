import { useState } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { chooseHex } from "./chooseHex";
import { chooseScoutHex } from "./chooseScoutHex";
import type { GameChoices } from "./GameChoices";
import type { GameStore } from "./GameStore";
import { isSelectableHex } from "./isSelectableHex";
import { myUnits } from "./myUnits";
import type { ScoutPlan } from "./ScoutPlan";

export function useGameChoices(store: GameStore, view: PlayerView): GameChoices {
  const [chosen, setChosen] = useState<HexKey | null>(null);
  const [scouting, setScouting] = useState<ScoutPlan | null>(null);
  const units = myUnits(view);
  const selected = chosen !== null && isSelectableHex(view, chosen) ? chosen : null;
  const selectedUnit = units.some((unit) => unit.at === selected) ? selected : null;
  const scoutPlan =
    scouting !== null && units.some((unit) => unit.at === scouting.unit) ? scouting : null;
  function send(intent: GameIntent): void {
    store.sendIntent(intent);
    setChosen(null);
    setScouting(null);
  }
  function chooseScoutingHex(plan: ScoutPlan, at: HexKey): void {
    const choice = chooseScoutHex(view, plan, at);
    if (choice?.kind === "send") {
      send(choice.intent);
    } else if (choice?.kind === "plan") {
      setScouting(choice.plan);
    }
  }
  function chooseMapHex(at: HexKey): void {
    if (scoutPlan !== null) {
      chooseScoutingHex(scoutPlan, at);
      return;
    }
    const choice = chooseHex(view, selected, at);
    if (choice.kind === "move") {
      send(choice.intent);
      return;
    }
    setChosen(choice.kind === "select" ? choice.at : null);
  }
  return {
    selected,
    scoutPlan,
    chooseHex: chooseMapHex,
    send,
    startScout: () => {
      setScouting(selectedUnit === null ? null : { unit: selectedUnit, reveal: [] });
    },
    stayAfterScout: () => {
      if (scoutPlan !== null) {
        send({ type: "scout", unit: scoutPlan.unit, reveal: scoutPlan.reveal });
      }
    },
    cancelScout: () => {
      setScouting(null);
    },
  };
}
