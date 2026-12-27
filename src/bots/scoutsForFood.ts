import type { PlayerView } from "../shared/PlayerView";
import type { StartScoutingIntent } from "../shared/StartScoutingIntent";
import type { TribeView } from "../shared/TribeView";
import { givesFoodWhenForaged } from "./givesFoodWhenForaged";
import { scoutIntents } from "./scoutIntents";

export function scoutsForFood(
  view: PlayerView,
  tribe: TribeView,
): ReadonlyArray<StartScoutingIntent> {
  const scouts = scoutIntents(view, tribe);
  const onward = scouts.filter(({ unit }) => !givesFoodWhenForaged(view, unit));
  return onward.length > 0 ? onward : scouts;
}
