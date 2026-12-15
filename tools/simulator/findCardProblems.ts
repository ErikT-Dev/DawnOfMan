import { CARD_ROW_SIZE } from "../../src/rules/CARD_ROW_SIZE.ts";
import { DISCOVERY_DECKS } from "../../src/shared/DISCOVERY_DECKS.ts";
import { EVENT_SPOTS } from "../../src/rules/EVENT_SPOTS.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import { EVENT_CARDS } from "../../src/shared/EVENT_CARDS.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";

function sortedText(cards: ReadonlyArray<number | string>): string {
  return JSON.stringify([...cards].sort());
}

function discoveryProblems(state: GameState): ReadonlyArray<InvariantFinding> {
  const everywhere = [
    ...state.decks.flat(),
    ...state.cardRow,
    ...state.discards,
    ...state.tribes.flatMap((tribe) => tribe.cards.map(({ card }) => card)),
  ];
  const allCards = DISCOVERY_DECKS.flat().map(({ card }) => card);
  return sortedText(everywhere) === sortedText(allCards)
    ? []
    : [
        {
          id: "discovery-cards-conserved",
          problem: `${String(everywhere.length)} discovery cards are placed, not each of ${String(allCards.length)} once`,
        },
      ];
}

function cardRowProblems(state: GameState): ReadonlyArray<InvariantFinding> {
  const deckInPlay = state.decks[state.deckInPlay] ?? [];
  const isRowShortWithCardsLeft = state.cardRow.length < CARD_ROW_SIZE && deckInPlay.length > 0;
  return state.cardRow.length > CARD_ROW_SIZE || isRowShortWithCardsLeft
    ? [
        {
          id: "card-row-valid",
          problem: `the card row holds ${String(state.cardRow.length)} cards with ${String(deckInPlay.length)} left in the deck in play`,
        },
      ]
    : [];
}

function eventProblems(state: GameState): ReadonlyArray<InvariantFinding> {
  const everywhere = [...state.events, ...state.eventDeck];
  const isEverySpotFilled = state.events.length === EVENT_SPOTS;
  return sortedText(everywhere) === sortedText(EVENT_CARDS) && isEverySpotFilled
    ? []
    : [
        {
          id: "event-cards-conserved",
          problem: `the spots hold ${JSON.stringify(state.events)} and the event deck ${String(state.eventDeck.length)} cards`,
        },
      ];
}

export function findCardProblems(state: GameState): ReadonlyArray<InvariantFinding> {
  return [...discoveryProblems(state), ...cardRowProblems(state), ...eventProblems(state)];
}
