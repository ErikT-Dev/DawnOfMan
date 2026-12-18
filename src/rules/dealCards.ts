import { EVENT_CARDS } from "../shared/EVENT_CARDS";
import { CARD_ROW_SIZE } from "./CARD_ROW_SIZE";
import type { DealtCards } from "./DealtCards";
import { DISCOVERY_DECKS } from "../shared/DISCOVERY_DECKS";
import { EVENT_SPOTS } from "./EVENT_SPOTS";
import { nextSeedOf } from "./nextSeedOf";
import type { Rng } from "./Rng";
import { shuffled } from "./shuffled";

const FIRST_AGE = 0;

export function dealCards(rng: Rng): DealtCards {
  const shuffledDecks = DISCOVERY_DECKS.map((deck) =>
    shuffled(
      deck.map(({ card }) => card),
      rng,
    ),
  );
  const eventCards = shuffled(EVENT_CARDS, rng);
  return {
    decks: shuffledDecks.map((deck, age) => (age === FIRST_AGE ? deck.slice(CARD_ROW_SIZE) : deck)),
    deckInPlay: FIRST_AGE,
    cardRow: shuffledDecks.flatMap((deck, age) =>
      age === FIRST_AGE ? deck.slice(0, CARD_ROW_SIZE) : [],
    ),
    discards: [],
    cardsTaken: 0,
    events: eventCards.slice(0, EVENT_SPOTS),
    eventDeck: eventCards.slice(EVENT_SPOTS),
    eventDiscards: [],
    eventShuffleSeed: nextSeedOf(rng),
  };
}
