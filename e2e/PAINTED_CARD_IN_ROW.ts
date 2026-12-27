import type { GameState } from "../src/rules/GameState";
import paintedTechs from "../src/client/paintedTechs.json" with { type: "json" };
import { AGE_0_CARDS } from "../src/shared/AGE_0_CARDS";
import { techFileName } from "../src/shared/techFileName";
import type { MatchMoment } from "./MatchMoment";

const PAINTED_CARDS = AGE_0_CARDS.filter(({ techs }) =>
  techs.every(({ name }) => paintedTechs.includes(techFileName(name))),
);
const MOST_BOT_STEPS = 600;

function paintedTechIn(cards: GameState["cardRow"]): string | null {
  const painted = PAINTED_CARDS.find(({ card }) => cards.includes(card));
  return painted?.techs[0]?.name ?? null;
}

export const PAINTED_CARD_IN_ROW: MatchMoment<string> = {
  find: ({ before: { state } }) =>
    state.waitingChoice === null && state.scouting === null ? paintedTechIn(state.cardRow) : null,
  staysPossible: ({ cardRow, decks }) => paintedTechIn([...cardRow, ...decks.flat()]) !== null,
  mostSteps: MOST_BOT_STEPS,
};
