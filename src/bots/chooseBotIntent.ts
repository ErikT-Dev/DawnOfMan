import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { choosePlannedIntent } from "./choosePlannedIntent";
import { chooseRandomIntent } from "./chooseRandomIntent";
import { unitToLose } from "./unitToLose";

const PLANNED_SHARE = 0.99;
const WASTEFUL_FALLBACKS: ReadonlyArray<GameIntent["type"]> = ["exhaust", "recover", "attack"];

function fallbackIntent(view: PlayerView, random: () => number): GameIntent {
  const intent = chooseRandomIntent(view, random);
  return WASTEFUL_FALLBACKS.includes(intent.type) ? { type: "end_turn" } : intent;
}

function plannedAnswer(view: PlayerView, tribe: TribeView): GameIntent | undefined {
  if (view.waitingChoice?.kind !== "lose_unit") {
    return undefined;
  }
  const at = unitToLose(tribe);
  return at === undefined ? undefined : { type: "lose_unit", at };
}

export function chooseBotIntent(view: PlayerView, random: () => number): GameIntent {
  const tribe = view.tribes.find((candidate) => candidate.seat === view.seat);
  const isAnswerWaiting = view.waitingChoice?.by === view.seat || view.own.scouting !== null;
  if (tribe !== undefined && isAnswerWaiting) {
    return plannedAnswer(view, tribe) ?? chooseRandomIntent(view, random);
  }
  if (tribe === undefined || random() >= PLANNED_SHARE) {
    return chooseRandomIntent(view, random);
  }
  const planned = choosePlannedIntent(view, tribe, random);
  return planned ?? fallbackIntent(view, random);
}
