import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { givesFoodWhenForaged } from "./givesFoodWhenForaged";
import { scoutIntents } from "./scoutIntents";

export function scoutsForFood(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  const scouts = scoutIntents(view, tribe).flatMap((intent) =>
    intent.type === "scout" ? [intent] : [],
  );
  const onward = scouts.filter(
    ({ unit, moveTo }) => moveTo !== undefined && !givesFoodWhenForaged(view, unit),
  );
  return onward.length > 0 ? onward : scouts.filter(({ moveTo }) => moveTo === undefined);
}
