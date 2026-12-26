import type { PlayerView } from "../shared/PlayerView";
import type { StartScoutingIntent } from "../shared/StartScoutingIntent";
import type { TribeView } from "../shared/TribeView";
import { movableUnits } from "./movableUnits";
import { neighboursOfKind } from "./neighboursOfKind";

export function scoutIntents(
  view: PlayerView,
  tribe: TribeView,
): ReadonlyArray<StartScoutingIntent> {
  if (tribe.food < 1 || tribe.influence < 1) {
    return [];
  }
  return movableUnits(tribe).flatMap(({ at: unit }) =>
    neighboursOfKind(unit, view, "face_down").map((at): StartScoutingIntent => ({
      type: "start_scouting",
      unit,
      at,
    })),
  );
}
