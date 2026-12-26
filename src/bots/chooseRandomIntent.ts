import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { answerWaitingChoice } from "./answerWaitingChoice";
import { chooseCardIntent } from "./chooseCardIntent";
import { chooseTrackIntent } from "./chooseTrackIntent";
import { chooseUnitIntent } from "./chooseUnitIntent";
import { nextScoutingStep } from "./nextScoutingStep";

const END_TURN_SHARE = 0.1;
const TRACK_BEFORE_END_SHARE = 0.5;

function ownTribe(view: PlayerView): TribeView | undefined {
  return view.tribes.find((candidate) => candidate.seat === view.seat);
}

function trackIntentOrEndTurn(tribe: TribeView | undefined, random: () => number): GameIntent {
  const track = random() < TRACK_BEFORE_END_SHARE ? chooseTrackIntent(tribe, random) : undefined;
  return track ?? { type: "end_turn" };
}

export function chooseRandomIntent(view: PlayerView, random: () => number): GameIntent {
  const tribe = ownTribe(view);
  const answer = answerWaitingChoice(view, tribe, random) ?? nextScoutingStep(view, random);
  if (answer !== undefined) {
    return answer;
  }
  if (tribe === undefined || random() < END_TURN_SHARE) {
    return trackIntentOrEndTurn(tribe, random);
  }
  return (
    chooseCardIntent(view, tribe, random) ??
    chooseUnitIntent(view, tribe, random) ?? { type: "end_turn" }
  );
}
