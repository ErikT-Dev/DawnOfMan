import { CARD_ROW_SIZE } from "./CARD_ROW_SIZE";
import type { DealtCards } from "./DealtCards";

type CardRowCards = Pick<DealtCards, "decks" | "deckInPlay" | "cardRow" | "discards" | "cardsTaken">;

function refilled(cards: CardRowCards, deckInPlay: number, row: ReadonlyArray<number>): CardRowCards {
  const deck = cards.decks[deckInPlay] ?? [];
  const dealt = deck.slice(0, CARD_ROW_SIZE - row.length);
  return {
    ...cards,
    deckInPlay,
    cardRow: [...row, ...dealt],
    decks: cards.decks.map((cardsOfAge, age) =>
      age === deckInPlay ? cardsOfAge.slice(dealt.length) : cardsOfAge,
    ),
  };
}

export function cardRowAfterTaking(cards: CardRowCards, card: number): CardRowCards {
  const cardsTaken = cards.cardsTaken + 1;
  const left = cards.cardRow.filter((candidate) => candidate !== card);
  const nextAge = cards.deckInPlay + 1;
  const isDeckEmpty = (cards.decks[cards.deckInPlay] ?? []).length === 0;
  if (isDeckEmpty && nextAge < cards.decks.length) {
    return refilled({ ...cards, cardsTaken, discards: [...cards.discards, ...left] }, nextAge, []);
  }
  const discarded = cardsTaken % 2 === 0 ? left.slice(0, 1) : [];
  return refilled(
    { ...cards, cardsTaken, discards: [...cards.discards, ...discarded] },
    cards.deckInPlay,
    left.slice(discarded.length),
  );
}
