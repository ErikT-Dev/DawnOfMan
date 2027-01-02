import { cardsFromGiven } from "./cardsFromGiven";
import { dealMatch } from "./dealMatch";
import { EMPTY_UNDO_RECORD } from "./EMPTY_UNDO_RECORD";
import { EXHAUSTION_COUNTERS } from "./EXHAUSTION_COUNTERS";
import type { GameState } from "./GameState";
import type { GivenHex } from "./GivenHex";
import type { GivenMatch } from "./GivenMatch";
import type { GivenTribe } from "./GivenTribe";
import { HEXES } from "./HEXES";
import { influenceCountOf } from "./influenceCountOf";
import type { MapHex } from "./MapHex";
import { openHexesAtStart } from "./openHexesAtStart";
import type { Tribe } from "./Tribe";
import { tribeFromGiven } from "./tribeFromGiven";

const DEFAULT_SEED = 1;
const GIVEN_TURN_STARTED_AT = 0;

function mapHexFrom(given: GivenHex): MapHex {
  const data = HEXES.find((candidate) => candidate.hex === given.hex);
  if (data === undefined) {
    throw new Error(`hex ${String(given.hex)} is not in data/hexes.yaml`);
  }
  return {
    ...data,
    at: given.at,
    isFaceUp: given.faceDown !== true,
    exhaustedBy: given.exhaustedBy ?? null,
    isRecovered: given.isRecovered === true,
  };
}

function checkSeatsInMatch(state: GameState, seats: ReadonlyArray<number>): void {
  const missing = seats.find((seat) => !state.tribes.some((tribe) => tribe.seat === seat));
  if (missing !== undefined) {
    throw new Error(`seat ${String(missing)} is not in a match of ${String(state.tribes.length)}`);
  }
}

function withCounts(
  tribe: Tribe,
  given: GivenTribe,
  tribes: ReadonlyArray<Tribe>,
  hexes: ReadonlyArray<MapHex>,
): Tribe {
  const influenceCount = influenceCountOf(tribe, tribes);
  const countersOnMap = hexes.filter((hex) => hex.exhaustedBy === tribe.seat).length;
  return {
    ...tribe,
    influenceCount,
    influence: given.influence ?? influenceCount,
    exhaustionCounters: given.exhaustionCounters ?? EXHAUSTION_COUNTERS - countersOnMap,
  };
}

function clocksFromGiven({
  pending,
  clockMs = 0,
}: GivenMatch): Pick<GameState, "waitingChoice" | "turnClock" | "choiceClockStartedAt"> {
  return pending === undefined
    ? {
        waitingChoice: null,
        turnClock: { usedMs: clockMs, runningSince: GIVEN_TURN_STARTED_AT },
        choiceClockStartedAt: null,
      }
    : {
        waitingChoice: pending,
        turnClock: { usedMs: clockMs, runningSince: null },
        choiceClockStartedAt: GIVEN_TURN_STARTED_AT,
      };
}

export function createStateFromGiven(given: GivenMatch): GameState {
  const { state: start, openingSeed } = dealMatch(
    given.players ?? 2,
    given.seed ?? DEFAULT_SEED,
    GIVEN_TURN_STARTED_AT,
  );
  const givenTribes = given.tribes ?? {};
  const isMapGiven = given.hexes !== undefined;
  checkSeatsInMatch(start, [
    given.turn ?? 1,
    given.pending?.by ?? 1,
    ...Object.keys(givenTribes).map(Number),
  ]);
  const heldTribes = start.tribes.map((tribe) =>
    tribeFromGiven(tribe, givenTribes[tribe.seat] ?? {}, isMapGiven),
  );
  const cards = cardsFromGiven(start, given, heldTribes);
  const hexes =
    given.hexes?.map(mapHexFrom) ??
    openHexesAtStart({ ...start, events: cards.events }, openingSeed).hexes;
  const round = given.round ?? 1;
  const turn = given.turn ?? 1;
  const tribes = heldTribes.map((tribe) =>
    withCounts(tribe, givenTribes[tribe.seat] ?? {}, heldTribes, hexes),
  );
  return {
    round,
    turn,
    hexes,
    tribes,
    ...cards,
    queuedChoices: [],
    attackAwaitingEscape: null,
    scouting: null,
    endOfTurnStepsLeft: null,
    winners: null,
    ...clocksFromGiven(given),
    timedOutSeats: [],
    choiceClockUsedMs: 0,
    turnFreeAgainMs: 0,
    closedAt: null,
    randomChoiceSeed: start.randomChoiceSeed,
    clockScale: start.clockScale,
    undoRecord: EMPTY_UNDO_RECORD,
  };
}
