import type { EscapeChoice } from "../shared/EscapeChoice";
import type { Seat } from "../shared/Seat";
import { createSeededRng } from "./createSeededRng";
import type { GameState } from "./GameState";
import { nextSeedOf } from "./nextSeedOf";
import { randomEscape } from "./randomEscape";
import { unitLossOf } from "./unitLossOf";
import { withNextQueuedChoice } from "./withNextQueuedChoice";

function withAttackCalledOff(state: GameState, seats: ReadonlyArray<Seat>): GameState {
  const awaiting = state.attackAwaitingEscape;
  if (awaiting === null || !seats.includes(awaiting.attack.by)) {
    return state;
  }
  return {
    ...state,
    waitingChoice: unitLossOf(state, awaiting.attackedSeat, awaiting.isUnitLossDue),
    attackAwaitingEscape: null,
  };
}

function escapedAtRandom(state: GameState, choice: EscapeChoice): GameState {
  const rng = createSeededRng(state.randomChoiceSeed);
  const escaped = randomEscape(state, choice, rng);
  if (!escaped.ok) {
    throw new Error(`a random escape was refused: ${escaped.error}`);
  }
  return { ...escaped.value, randomChoiceSeed: nextSeedOf(rng) };
}

export function withChoicesOfLeaversSettled(
  state: GameState,
  seats: ReadonlyArray<Seat>,
): GameState {
  const calledOff = withAttackCalledOff(state, seats);
  const choice = calledOff.waitingChoice;
  const settled =
    choice?.kind === "escape" && seats.includes(choice.by)
      ? escapedAtRandom(calledOff, choice)
      : calledOff;
  const { waitingChoice } = settled;
  const isLeaversChoice = waitingChoice !== null && seats.includes(waitingChoice.by);
  return withNextQueuedChoice({
    ...settled,
    waitingChoice: isLeaversChoice ? null : waitingChoice,
    queuedChoices: settled.queuedChoices.filter(({ by }) => !seats.includes(by)),
  });
}
