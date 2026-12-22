import { beginMorning } from "./beginMorning";
import { createMatchSetup } from "./createMatchSetup";
import type { MatchStart } from "./MatchStart";
import type { PlayerCount } from "./PlayerCount";

export function createMatch(players: PlayerCount, seed: number, startedAt: number): MatchStart {
  const setup = createMatchSetup(players, seed, startedAt);
  return { ...setup, state: beginMorning(setup.state) };
}
