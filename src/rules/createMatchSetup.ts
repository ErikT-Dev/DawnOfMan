import { dealMatch } from "./dealMatch";
import type { MatchStart } from "./MatchStart";
import { openHexesAtStart } from "./openHexesAtStart";
import type { PlayerCount } from "./PlayerCount";
import { REAL_CLOCK_SCALE } from "./REAL_CLOCK_SCALE";

export function createMatchSetup(
  players: PlayerCount,
  seed: number,
  startedAt: number,
  clockScale: number = REAL_CLOCK_SCALE,
): MatchStart {
  const { state, turnOrder, openingSeed } = dealMatch(players, seed, startedAt, clockScale);
  return { state: openHexesAtStart(state, openingSeed), turnOrder };
}
