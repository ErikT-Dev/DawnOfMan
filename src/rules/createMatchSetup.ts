import { SEATS } from "../shared/SEATS";
import type { Seat } from "../shared/Seat";
import { actionCountOf } from "./actionCountOf";
import { createIsland } from "./createIsland";
import { createSeededRng } from "./createSeededRng";
import { dealCards } from "./dealCards";
import type { MatchStart } from "./MatchStart";
import { nextSeedOf } from "./nextSeedOf";
import type { PlayerCount } from "./PlayerCount";
import { shuffled } from "./shuffled";
import type { StartHexes } from "./StartHexes";
import { TRIBE_START } from "./TRIBE_START";
import type { Tribe } from "./Tribe";

function startingTribe(seat: Seat, startHexes: StartHexes): Tribe {
  const units = startHexes.map((at) => ({
    kind: "Human" as const,
    at,
    movesUsed: 0,
    isTapped: false,
    isNew: false,
  }));
  const actionCount = actionCountOf({ ...TRIBE_START, units });
  return { ...TRIBE_START, seat, units, actionCount, action: actionCount };
}

export function createMatchSetup(
  players: PlayerCount,
  seed: number,
  startedAt: number,
): MatchStart {
  const rng = createSeededRng(seed);
  const turnOrder = shuffled([...Array(players).keys()], rng);
  const island = createIsland(players, rng);
  const tribes = SEATS.slice(0, players).flatMap((seat, index) => {
    const startHexes = island.startHexes[index];
    return startHexes === undefined ? [] : [startingTribe(seat, startHexes)];
  });
  return {
    state: { round: 1, turn: 1, hexes: island.hexes, tribes, ...dealCards(rng), waitingChoice: null, queuedChoices: [], attackAwaitingEscape: null, endOfTurnStepsLeft: null, winners: null, turnClock: { usedMs: 0, runningSince: startedAt }, timedOutSeats: [], choiceClockStartedAt: null, randomChoiceSeed: nextSeedOf(rng) },
    turnOrder,
  };
}
