import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import type { UnitView } from "../shared/UnitView";
import { movableUnits } from "./movableUnits";
import { neighboursOfKind } from "./neighboursOfKind";

function scoutsFrom(unit: UnitView, view: PlayerView): ReadonlyArray<GameIntent> {
  return neighboursOfKind(unit.at, view, "face_down").flatMap(
    (first): ReadonlyArray<GameIntent> => {
      const [second] = neighboursOfKind(first, view, "face_down");
      const reveal: ReadonlyArray<HexKey> = second === undefined ? [first] : [first, second];
      return [
        { type: "scout", unit: unit.at, reveal, moveTo: first },
        { type: "scout", unit: unit.at, reveal },
      ];
    },
  );
}

export function scoutIntents(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  if (tribe.food < 1 || tribe.influence < 1) {
    return [];
  }
  return movableUnits(tribe).flatMap((unit) => scoutsFrom(unit, view));
}
