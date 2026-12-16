import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import { choosePlannedIntent } from "./choosePlannedIntent";
import { chooseRandomIntent } from "./chooseRandomIntent";

const PLANNED_SHARE = 0.95;

export function chooseBotIntent(view: PlayerView, random: () => number): GameIntent {
  const tribe = view.tribes.find((candidate) => candidate.seat === view.seat);
  const isAnswerWaiting = view.waitingChoice?.by === view.seat;
  const planned =
    tribe === undefined || isAnswerWaiting || random() >= PLANNED_SHARE
      ? undefined
      : choosePlannedIntent(view, tribe, random);
  return planned ?? chooseRandomIntent(view, random);
}
