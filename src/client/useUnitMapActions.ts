import { useState } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { needsPlentyChoice } from "./needsPlentyChoice";
import type { PendingAction } from "./PendingAction";
import type { UnitMapActions } from "./UnitMapActions";
import { unitMapButtonsOf } from "./unitMapButtonsOf";
import { useRepeatedClick } from "./useRepeatedClick";

const UNIT_INTENTS: ReadonlyArray<GameIntent["type"]> = [
  "move",
  "forage",
  "hunt",
  "start_scouting",
];

export function useUnitMapActions(
  view: PlayerView,
  pending: ReadonlyArray<PendingAction>,
  unit: HexKey | null,
  send: (intent: GameIntent) => void,
): UnitMapActions {
  const [asked, setAsked] = useState<HexKey | null>(null);
  const isRepeatedClick = useRepeatedClick();
  const isActing = pending.some(({ intent }) => UNIT_INTENTS.includes(intent.type));
  const buttons = unitMapButtonsOf(view, isActing ? null : unit);
  const canStillForage = buttons.some(({ action, at }) => action === "forage" && at === asked);
  if (asked !== null && !canStillForage) {
    setAsked(null);
  }
  function sendOnce(intent: GameIntent): void {
    if (!isRepeatedClick.current) {
      setAsked(null);
      send(intent);
    }
  }
  function hasQuestion(at: HexKey): boolean {
    return needsPlentyChoice(view, at) || view.own.overflowingForages.includes(at);
  }
  return {
    buttons,
    take: ({ action, unit: actor, at }) => {
      if (action === "scout") {
        sendOnce({ type: "start_scouting", unit: actor, at });
      } else if (action === "forage" && hasQuestion(at)) {
        setAsked(at);
      } else {
        sendOnce({ type: action, at });
      }
    },
    foragingAsked: canStillForage ? asked : null,
    forage: sendOnce,
    cancelForaging: () => {
      setAsked(null);
    },
  };
}
