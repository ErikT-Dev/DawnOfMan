import type { GameState } from "./GameState";
import { INHOSPITABLE_HEALTH_LOSS } from "./INHOSPITABLE_HEALTH_LOSS";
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
  return loseHealth(tribe, unitsOnInhospitableHexes * INHOSPITABLE_HEALTH_LOSS);
}
