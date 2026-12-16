import { PLAYER_COUNTS } from "../../src/rules/PLAYER_COUNTS.ts";
import type { PlayedMatch } from "./PlayedMatch.ts";
import { SIMULATION_COUNTS } from "./SIMULATION_COUNTS.ts";
import { simulateMatch } from "./simulateMatch.ts";

export function playMatchesToEnd(
  isPhaseEnd: boolean,
  roundLimit: number,
): ReadonlyArray<PlayedMatch> {
  const perCount = isPhaseEnd
    ? SIMULATION_COUNTS.phaseEndMatchesToEndPerPlayerCount
    : SIMULATION_COUNTS.matchesToEndPerPlayerCount;
  return PLAYER_COUNTS.flatMap((players) =>
    [...Array(perCount).keys()].map((index) => {
      const options = {
        seed: index + 1,
        players,
        start: "dealt",
        maxSteps: Number.POSITIVE_INFINITY,
        maxRounds: roundLimit,
        acceptedActions: Number.POSITIVE_INFINITY,
        hostileShare: SIMULATION_COUNTS.hostileShare,
        shouldCheckInvariants: true,
      } as const;
      return { options, match: simulateMatch(options) };
    }),
  );
}
