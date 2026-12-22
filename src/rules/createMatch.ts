import { beginMorning } from "./beginMorning";
import { createMatchSetup } from "./createMatchSetup";
import type { MatchStart } from "./MatchStart";
import type { PlayerCount } from "./PlayerCount";
import { REAL_CLOCK_SCALE } from "./REAL_CLOCK_SCALE";

export function createMatch(
  players: PlayerCount,
  seed: number,
  startedAt: number,
  clockScale: number = REAL_CLOCK_SCALE,
): MatchStart {
  const setup = createMatchSetup(players, seed, startedAt, clockScale);
  return { ...setup, state: beginMorning(setup.state) };
}
