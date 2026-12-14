import type { HexKey } from "../shared/HexKey";
import type { Seat } from "../shared/Seat";
import type { EscapePath } from "./EscapePath";
import { escapeLineAway } from "./escapeLineAway";
import { freeEscapePaths } from "./freeEscapePaths";
import { gainHealth } from "./gainHealth";
import type { GameState } from "./GameState";
import { isEscapePathFree } from "./isEscapePathFree";
import { LOST_UNIT_HEALTH_GAIN } from "./LOST_UNIT_HEALTH_GAIN";
import type { Tribe } from "./Tribe";

function escapedTribe(tribe: Tribe, at: HexKey, path: EscapePath | undefined): Tribe {
  if (path === undefined) {
    const withoutLostUnit = { ...tribe, units: tribe.units.filter((unit) => unit.at !== at) };
    return gainHealth(withoutLostUnit, LOST_UNIT_HEALTH_GAIN);
  }
  const [, escapedTo] = path;
  return {
    ...tribe,
    units: tribe.units.map((unit) =>
      unit.at === at ? { ...unit, at: escapedTo, isTapped: true } : unit,
    ),
  };
}

export function escapeAttackedUnit(
  state: GameState,
  seat: Seat,
  at: HexKey,
  attackerAt: HexKey,
): GameState {
  const tribe = state.tribes.find((candidate) => candidate.seat === seat);
  if (tribe === undefined) {
    throw new Error(`seat ${String(seat)} has no tribe`);
  }
  const lineAway = escapeLineAway(attackerAt, at);
  const [path] = isEscapePathFree(state, tribe, at, lineAway)
    ? [lineAway]
    : freeEscapePaths(state, tribe, at, attackerAt);
  const tribes = state.tribes.map((candidate) =>
    candidate === tribe ? escapedTribe(candidate, at, path) : candidate,
  );
  return { ...state, tribes };
}
