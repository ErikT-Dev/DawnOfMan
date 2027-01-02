import { SEATS } from "../shared/SEATS";
import type { Seat } from "../shared/Seat";
import { actionCountOf } from "./actionCountOf";
import { createIsland } from "./createIsland";
import { createSeededRng } from "./createSeededRng";
import { dealCards } from "./dealCards";
import type { DealtMatch } from "./DealtMatch";
import { nextSeedOf } from "./nextSeedOf";
import type { PlayerCount } from "./PlayerCount";
import { EMPTY_UNDO_RECORD } from "./EMPTY_UNDO_RECORD";
import { REAL_CLOCK_SCALE } from "./REAL_CLOCK_SCALE";
import { scaledMs } from "./scaledMs";
import { shuffled } from "./shuffled";
import type { StartHexes } from "./StartHexes";
import { TIME_BANK_START_MS } from "./TIME_BANK_START_MS";
import { TRIBE_START } from "./TRIBE_START";
import type { Tribe } from "./Tribe";
import { withPiecesNumbered } from "./withPiecesNumbered";

function startingTribe(seat: Seat, startHexes: StartHexes, clockScale: number): Tribe {
  const units = startHexes.map((at) => ({
    kind: "Human" as const,
    at,
    movesUsed: 0,
    isTapped: false,
    isNew: false,
  }));
  const pieces = withPiecesNumbered(units, []);
  const actionCount = actionCountOf({ ...TRIBE_START, ...pieces });
  const timeBankMs = scaledMs({ clockScale }, TIME_BANK_START_MS);
  return { ...TRIBE_START, seat, ...pieces, actionCount, action: actionCount, timeBankMs };
}

export function dealMatch(
  players: PlayerCount,
  seed: number,
  startedAt: number,
  clockScale: number = REAL_CLOCK_SCALE,
): DealtMatch {
  const rng = createSeededRng(seed);
  const turnOrder = shuffled([...Array(players).keys()], rng);
  const island = createIsland(players, rng);
  const tribes = SEATS.slice(0, players).flatMap((seat, index) => {
    const startHexes = island.startHexes[index];
    return startHexes === undefined ? [] : [startingTribe(seat, startHexes, clockScale)];
  });
  return {
    state: { round: 1, turn: 1, hexes: island.hexes, tribes, ...dealCards(rng), waitingChoice: null, queuedChoices: [], attackAwaitingEscape: null, scouting: null, endOfTurnStepsLeft: null, winners: null, turnClock: { usedMs: 0, runningSince: startedAt }, timedOutSeats: [], choiceClockStartedAt: null, choiceClockUsedMs: 0, turnFreeAgainMs: 0, closedAt: null, randomChoiceSeed: nextSeedOf(rng), clockScale, undoRecord: EMPTY_UNDO_RECORD },
    turnOrder,
    openingSeed: nextSeedOf(rng),
  };
}
