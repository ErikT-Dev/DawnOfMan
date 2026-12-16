import type { EventCard } from "../shared/EventCard";
import { CARD_ROW_SIZE } from "./CARD_ROW_SIZE";
import type { DealtCards } from "./DealtCards";
import { DISCOVERY_DECKS } from "../shared/DISCOVERY_DECKS";
import type { GivenMatch } from "./GivenMatch";
import type { Tribe } from "./Tribe";

const CALM_EVENTS: ReadonlyArray<EventCard> = ["Empty", "Empty", "Empty"];

function checkHeldCards(tribes: ReadonlyArray<Tribe>): void {
  tribes.forEach((tribe) => {
    tribe.cards.forEach(({ card, discovered }) => {
      const data = DISCOVERY_DECKS.flat().find((candidate) => candidate.card === card);
      const unknownTech = discovered.find((tech) => !(data?.techs.some(({ name }) => name === tech) ?? false));
      if (data === undefined || unknownTech !== undefined) {
        throw new Error(`card ${String(card)} is not in data/cards.yaml with ${String(unknownTech)}`);
      }
    });
  });
}

function checkGivenDecks(decks: GivenMatch["decks"]): void {
  Object.entries(decks ?? {}).forEach(([age, cards]) => {
    const ageCards = DISCOVERY_DECKS[Number(age)] ?? [];
    const misplaced = cards?.find((card) => !ageCards.some((candidate) => candidate.card === card));
    if (misplaced !== undefined) {
      throw new Error(`card ${String(misplaced)} is not an age ${age} card`);
    }
  });
}

function checkPlacedOnce(placed: ReadonlyArray<number>): void {
  const twice = placed.find((card, index) => placed.indexOf(card) !== index);
  if (twice !== undefined) {
    throw new Error(`card ${String(twice)} is given in more than one place`);
  }
}

function withoutOnce(
  cards: ReadonlyArray<EventCard>,
  removed: ReadonlyArray<EventCard>,
): ReadonlyArray<EventCard> {
  return removed.reduce<ReadonlyArray<EventCard>>((left, card) => {
    const index = left.indexOf(card);
    if (index === -1) {
      throw new Error(`the event card ${card} is given more often than the event cards hold it`);
    }
    return [...left.slice(0, index), ...left.slice(index + 1)];
  }, cards);
}

function eventsFromGiven(
  start: DealtCards,
  given: GivenMatch,
): Pick<DealtCards, "events" | "eventDeck" | "eventDiscards"> {
  const events = given.events ?? CALM_EVENTS;
  const notInSpots = withoutOnce([...start.events, ...start.eventDeck], events);
  const eventDeck = given.eventDeck ?? notInSpots;
  return { events, eventDeck, eventDiscards: withoutOnce(notInSpots, eventDeck) };
}

export function cardsFromGiven(
  start: DealtCards,
  given: GivenMatch,
  tribes: ReadonlyArray<Tribe>,
): DealtCards {
  checkHeldCards(tribes);
  checkGivenDecks(given.decks);
  const givenDecks = given.decks ?? {};
  const placed = [
    ...(given.cardRow ?? []),
    ...(given.discards ?? []),
    ...tribes.flatMap((tribe) => tribe.cards.map(({ card }) => card)),
    ...Object.values(givenDecks).flatMap((cards) => cards ?? []),
  ];
  checkPlacedOnce(placed);
  const deckInPlay = given.deckInPlay ?? start.deckInPlay;
  const decks = start.decks.map(
    (deck, age) =>
      givenDecks[String(age)] ??
      [...(age === start.deckInPlay ? start.cardRow : []), ...deck].filter(
        (card) => !placed.includes(card),
      ),
  );
  const cardRow = given.cardRow ?? (decks[deckInPlay] ?? []).slice(0, CARD_ROW_SIZE);
  const dealtFromDeck = given.cardRow === undefined ? cardRow.length : 0;
  return {
    decks: decks.map((deck, age) => (age === deckInPlay ? deck.slice(dealtFromDeck) : deck)),
    cardRow,
    deckInPlay,
    discards: given.discards ?? start.discards,
    cardsTaken: given.cardsTaken ?? start.cardsTaken,
    ...eventsFromGiven(start, given),
    eventShuffleSeed: start.eventShuffleSeed,
  };
}
