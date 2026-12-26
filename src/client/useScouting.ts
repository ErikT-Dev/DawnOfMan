import { useState } from "react";
import type { HexKey } from "../shared/HexKey";
import { isScoutingIntent } from "../shared/isScoutingIntent";
import type { PlayerView } from "../shared/PlayerView";
import { isFreeToAct } from "./isFreeToAct";
import type { PendingAction } from "./PendingAction";
import type { ScoutingChoice } from "./ScoutingChoice";
import { scoutingChoiceOf } from "./scoutingChoiceOf";
import { useEscapeKey } from "./useEscapeKey";
import { withoutTiles } from "./withoutTiles";

type Scouting = {
  readonly scouting: ScoutingChoice | null;
  readonly scoutFrom: (unit: HexKey | null) => void;
};

export function useScouting(view: PlayerView, pending: ReadonlyArray<PendingAction>): Scouting {
  const [startingFrom, setStartingFrom] = useState<HexKey | null>(null);
  if (startingFrom !== null && (view.own.scouting !== null || !isFreeToAct(view))) {
    setStartingFrom(null);
  }
  const current = scoutingChoiceOf(view, startingFrom);
  const isSent = pending.some(({ intent }) => isScoutingIntent(intent));
  const scouting = current !== null && isSent ? withoutTiles(current) : current;
  useEscapeKey(
    scouting?.canCancel === true
      ? () => {
          setStartingFrom(null);
        }
      : null,
  );
  return { scouting, scoutFrom: setStartingFrom };
}
