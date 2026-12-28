import type { PlayerView } from "../shared/PlayerView";
import { SCOUT_COST } from "../shared/SCOUT_COST";
import type { StartScoutingIntent } from "../shared/StartScoutingIntent";
import type { TribeView } from "../shared/TribeView";
import { canPayKeepingHealth } from "./canPayKeepingHealth";
import { movableUnits } from "./movableUnits";
import { neighboursOfKind } from "./neighboursOfKind";

export function scoutIntents(
  view: PlayerView,
  tribe: TribeView,
): ReadonlyArray<StartScoutingIntent> {
  if (!canPayKeepingHealth(tribe, [SCOUT_COST])) {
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
