import { EVENT_EFFECTS } from "./EVENT_EFFECTS";
import { gainFood } from "./gainFood";
import type { GameState } from "./GameState";
import { isEventSpotHex } from "./isEventSpotHex";
import type { Tribe } from "./Tribe";

export function gainFoodOnEasyGoingHexes(
  tribe: Tribe,
  state: Pick<GameState, "hexes" | "events">,
): Tribe {
  const hasUnitOnEasyGoingHex = tribe.units.some((unit) =>
    state.hexes.some((hex) => hex.at === unit.at && isEventSpotHex(state.events, "Easy going", hex)),
  );
  return hasUnitOnEasyGoingHex ? gainFood(tribe, EVENT_EFFECTS.easyGoingFood) : tribe;
}
