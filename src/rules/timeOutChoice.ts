import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { answerLoseUnit } from "./answerLoseUnit";
import { choiceDeadlineOf } from "./choiceDeadlineOf";
import { createSeededRng } from "./createSeededRng";
import type { GameState } from "./GameState";
import { hasOwnClock } from "./hasOwnClock";
import { nextSeedOf } from "./nextSeedOf";
import { pickedAtRandom } from "./pickedAtRandom";
import { randomEscape } from "./randomEscape";
import type { Rng } from "./Rng";
import { seatTribeOf } from "./seatTribeOf";
import type { TimeOutAction } from "./TimeOutAction";
import { withClocksSettled } from "./withClocksSettled";
import { withNextQueuedChoice } from "./withNextQueuedChoice";

function randomAnswer(state: GameState, action: TimeOutAction, rng: Rng): Result<GameState, ReasonCode> {
  const choice = state.waitingChoice;
  if (!hasOwnClock(choice)) {
    throw new Error("no choice waits to time out");
  }
  const { by } = action;
  if (choice.kind === "lose_unit") {
    const unit = pickedAtRandom(seatTribeOf(state, by).units, rng);
    return answerLoseUnit(state, { type: "lose_unit", by, at: unit.at });
  }
  return randomEscape(state, choice, rng);
}

export function timeOutChoice(state: GameState, action: TimeOutAction): GameState {
  const deadline = choiceDeadlineOf(state);
  if (deadline === null || action.by !== state.waitingChoice?.by || action.receivedAt < deadline) {
    throw new Error(`seat ${String(action.by)} has no choice that timed out`);
  }
  const rng = createSeededRng(state.randomChoiceSeed);
  const answered = randomAnswer(state, { ...action, receivedAt: deadline }, rng);
  if (!answered.ok) {
    throw new Error(`a random choice was refused: ${answered.error}`);
  }
  const chosen = withNextQueuedChoice({
    ...answered.value,
    randomChoiceSeed: nextSeedOf(rng),
    timedOutSeats: [...answered.value.timedOutSeats, action.by],
  });
  return withClocksSettled(state, chosen, deadline);
}
