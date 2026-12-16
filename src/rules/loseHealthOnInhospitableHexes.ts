import { EVENT_EFFECTS } from "./EVENT_EFFECTS";
import type { GameState } from "./GameState";
import { isEventSpotHex } from "./isEventSpotHex";
import { loseHealth } from "./loseHealth";
import type { Tribe } from "./Tribe";

export function loseHealthOnInhospitableHexes(
  tribe: Tribe,
  state: Pick<GameState, "hexes" | "events">,
): Tribe {
  const unitsOnInhospitableHexes = tribe.units.filter((unit) =>
    state.hexes.some((hex) => hex.at === unit.at && isEventSpotHex(state.events, "Inhospitable", hex)),
  ).length;
  return loseHealth(tribe, unitsOnInhospitableHexes * EVENT_EFFECTS.inhospitableHealthLoss);
}
