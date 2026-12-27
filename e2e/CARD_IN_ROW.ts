import { cardTechsOf } from "../src/shared/cardTechsOf";
import type { MatchMoment } from "./MatchMoment";

const MOST_BOT_STEPS = 600;

export const CARD_IN_ROW: MatchMoment<string> = {
  find: ({ before: { state } }) => {
    const [card] = state.cardRow;
    return card === undefined || state.waitingChoice !== null || state.scouting !== null
      ? null
      : (cardTechsOf(card)[0]?.name ?? null);
  },
  staysPossible: ({ cardRow, decks }) => cardRow.length + decks.flat().length > 0,
  mostSteps: MOST_BOT_STEPS,
};
