import { createSeededRng } from "../src/rules/createSeededRng";
import type { RoomMatch } from "../src/server/RoomMatch";
import type { BotStep } from "./BotStep";
import type { MatchMoment } from "./MatchMoment";
import { nextBotStep } from "./nextBotStep";

const MOST_PLANS = 20;

type Plan<Found> = {
  readonly steps: ReadonlyArray<BotStep>;
  readonly last: BotStep;
  readonly found: Found;
};

function planWithBots<Found>(
  start: RoomMatch,
  moment: MatchMoment<Found>,
  botSeed: number,
): Plan<Found> | null {
  const rules = {
    random: createSeededRng(botSeed),
    now: Date.now(),
    isAllowed: moment.staysPossible,
  };
  const steps: BotStep[] = [];
  let room = start;
  while (room.state.winners === null && steps.length <= moment.mostSteps) {
    const next = nextBotStep(room, rules);
    const found = moment.find(next);
    if (found !== null) {
      return { steps, last: next, found };
    }
    steps.push(next);
    room = next.room;
  }
  return null;
}

export function planUntil<Found>(start: RoomMatch, moment: MatchMoment<Found>): Plan<Found> {
  for (let botSeed = 1; botSeed <= MOST_PLANS; botSeed += 1) {
    const plan = planWithBots(start, moment, botSeed);
    if (plan !== null) {
      return plan;
    }
  }
  throw new Error("the bots found no way to the moment the test needs");
}
