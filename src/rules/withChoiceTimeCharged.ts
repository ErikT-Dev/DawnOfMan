import type { Seat } from "../shared/Seat";
import { CHOICE_FREE_TIME_MS } from "./CHOICE_FREE_TIME_MS";
import { choiceTimeUsedMsAt } from "./choiceTimeUsedMsAt";
import type { GameState } from "./GameState";
import { scaledMs } from "./scaledMs";
import { updateTribe } from "./updateTribe";

type ChoiceTime = {
  readonly clock: GameState;
  readonly by: Seat;
  readonly at: number;
};

export function withChoiceTimeCharged(
  charged: GameState,
  { clock, by, at }: ChoiceTime,
): GameState {
  const freeMs = scaledMs(clock, CHOICE_FREE_TIME_MS);
  const bankUsedMs =
    Math.max(0, choiceTimeUsedMsAt(clock, at) - freeMs) -
    Math.max(0, clock.choiceClockUsedMs - freeMs);
  return updateTribe(charged, by, (tribe) => ({
    ...tribe,
    timeBankMs: Math.max(0, tribe.timeBankMs - bankUsedMs),
  }));
}
