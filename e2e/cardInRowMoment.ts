import { apply } from "../src/rules/apply";
import type { GameState } from "../src/rules/GameState";
import type { Tribe } from "../src/rules/Tribe";
import { AGE_0_CARDS } from "../src/shared/AGE_0_CARDS";
import type { AgeCard } from "../src/shared/AgeCard";
import type { CardTech } from "../src/shared/CardTech";
import type { GameIntent } from "../src/shared/GameIntent";
import type { Seat } from "../src/shared/Seat";
import type { BotStep } from "./BotStep";
import type { CardToUse } from "./CardToUse";
import type { MatchMoment } from "./MatchMoment";

const MOST_BOT_STEPS = 600;

type TechUse = {
  readonly isWanted: (tech: CardTech) => boolean;
  readonly intentFor: (tech: CardTech, tribe: Tribe) => GameIntent;
  readonly gainOf: (tribe: Tribe) => number;
};

function tribeOf(state: GameState, seat: Seat): Tribe {
  const tribe = state.tribes.find((candidate) => candidate.seat === seat);
  if (tribe === undefined) {
    throw new Error(`no tribe has seat ${String(seat)}`);
  }
  return tribe;
}

function afterIntents(
  start: GameState,
  seat: Seat,
  intents: ReadonlyArray<GameIntent>,
): GameState | null {
  let state = start;
  for (const intent of intents) {
    const result = apply(state, { ...intent, by: seat, receivedAt: Date.now() });
    if (!result.ok) {
      return null;
    }
    state = result.value;
  }
  return state;
}

function cardToUse(
  { before: { state }, player: { seat } }: BotStep,
  { card, techs }: AgeCard,
  { isWanted, intentFor, gainOf }: TechUse,
): CardToUse | null {
  const tech = techs.find(isWanted);
  const other = techs.find((candidate) => candidate !== tech);
  if (tech === undefined || other === undefined || !state.cardRow.includes(card)) {
    return null;
  }
  const discovered = afterIntents(state, seat, [
    { type: "take_card", card },
    { type: "discover", techs: [tech.name, other.name] },
  ]);
  if (discovered === null) {
    return null;
  }
  const tribe = tribeOf(discovered, seat);
  const used = afterIntents(discovered, seat, [intentFor(tech, tribe)]);
  const isGain = used !== null && gainOf(tribeOf(used, seat)) > gainOf(tribe);
  return isGain ? { card, tech: tech.name, otherTech: other.name } : null;
}

export function cardInRowMoment(use: TechUse): MatchMoment<CardToUse> {
  const wantedCards = AGE_0_CARDS.filter(({ techs }) => techs.some(use.isWanted));
  return {
    find: (next) =>
      next.before.state.waitingChoice === null && next.before.state.scouting === null
        ? (wantedCards.map((card) => cardToUse(next, card, use)).find((found) => found !== null) ??
          null)
        : null,
    staysPossible: ({ cardRow, decks }) => {
      const cardsLeft = [...cardRow, ...decks.flat()];
      return wantedCards.some(({ card }) => cardsLeft.includes(card));
    },
    mostSteps: MOST_BOT_STEPS,
  };
}
