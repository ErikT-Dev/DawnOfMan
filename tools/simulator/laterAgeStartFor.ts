import { AGE_UNLOCKS } from "../../src/rules/AGE_UNLOCKS.ts";
import { beginMorning } from "../../src/rules/beginMorning.ts";
import { CARD_ROW_SIZE } from "../../src/rules/CARD_ROW_SIZE.ts";
import { createMatch } from "../../src/rules/createMatch.ts";
import { createSeededRng } from "../../src/rules/createSeededRng.ts";
import { createStateFromGiven } from "../../src/rules/createStateFromGiven.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { GivenTribe } from "../../src/rules/GivenTribe.ts";
import type { PlayerCount } from "../../src/rules/PlayerCount.ts";
import { cardTechsOf } from "../../src/shared/cardTechsOf.ts";
import { choiceOptionsOf } from "../../src/shared/choiceOptionsOf.ts";
import type { HeldCard } from "../../src/shared/HeldCard.ts";
import { LOCKED_PARTS } from "../../src/shared/LOCKED_PARTS.ts";
import type { LockedPart } from "../../src/shared/LockedPart.ts";
import { masteringsOf } from "../../src/shared/masteringsOf.ts";
import type { Seat } from "../../src/shared/Seat.ts";
import { LATER_AGE_START } from "./LATER_AGE_START.ts";
import { STOCKED_TRIBE } from "./STOCKED_TRIBE.ts";

type SeatCards = {
  readonly seat: Seat;
  readonly held: HeldCard;
  readonly complete: ReadonlyArray<number>;
};

function hasNoChoice(card: number): boolean {
  return cardTechsOf(card).every(({ effect }) => choiceOptionsOf(effect).length === 0);
}

function completesByDiscovery(card: number): boolean {
  return (
    hasNoChoice(card) && cardTechsOf(card).every((tech) => masteringsOf(tech, undefined) === 0)
  );
}

function cardsOfAge(dealt: GameState, age: number): ReadonlyArray<number> {
  const deck = dealt.decks[age] ?? [];
  return age === dealt.deckInPlay ? [...dealt.cardRow, ...deck] : deck;
}

function pickCard(cards: ReadonlyArray<number>, index: number, age: number): number {
  const card = cards[index];
  if (card === undefined) {
    throw new Error(`age ${String(age)} has too few cards for the later age start`);
  }
  return card;
}

function seatCardsOf(dealt: GameState, deckInPlay: number, seat: Seat): SeatCards {
  const index = Math.floor((seat - 1) / 2);
  const heldAge = deckInPlay + (seat % 2);
  const card = pickCard(cardsOfAge(dealt, heldAge).filter(completesByDiscovery), index, heldAge);
  const discovered = cardTechsOf(card)
    .slice(0, LATER_AGE_START.techsDiscovered)
    .map(({ name }) => name);
  const completeAge = deckInPlay - 1;
  const complete =
    completeAge < 0
      ? []
      : [pickCard(cardsOfAge(dealt, completeAge).filter(hasNoChoice), seat - 1, completeAge)];
  return { seat, held: { card, discovered, mastered: [], chosen: {} }, complete };
}

function unlockedOf(deckInPlay: number, cards: SeatCards): ReadonlyArray<LockedPart> {
  const byAges = AGE_UNLOCKS.slice(1, deckInPlay).flat();
  const byTechs = [
    ...cardTechsOf(cards.held.card).filter(({ name }) => cards.held.discovered.includes(name)),
    ...cards.complete.flatMap(cardTechsOf),
  ].flatMap(({ unlocks }) => unlocks);
  return LOCKED_PARTS.filter((part) => byAges.includes(part) || byTechs.includes(part));
}

function laterAgeTribe(deckInPlay: number, cards: SeatCards): GivenTribe {
  return {
    resources: STOCKED_TRIBE.resources,
    resourceLimit: STOCKED_TRIBE.resourceLimit,
    cards: [cards.held],
    complete: cards.complete,
    unlocked: unlockedOf(deckInPlay, cards),
    masteredAges: [...Array(Math.max(0, deckInPlay - 1)).keys()].map((index) => index + 1),
  };
}

export function laterAgeStartFor(players: PlayerCount, seed: number): GameState {
  const dealt = createMatch(players, seed, 0).state;
  const decksInPlay = LATER_AGE_START.decksInPlay;
  const deckInPlay = decksInPlay[Math.floor(createSeededRng(seed)() * decksInPlay.length)] ?? 0;
  const seatCards = dealt.tribes.map(({ seat }) => seatCardsOf(dealt, deckInPlay, seat));
  const placed = seatCards.flatMap(({ held, complete }) => [held.card, ...complete]);
  const earlier = [...Array(deckInPlay + 1).keys()].flatMap((age) =>
    cardsOfAge(dealt, age).filter((card) => !placed.includes(card)),
  );
  const inPlay = cardsOfAge(dealt, deckInPlay).filter((card) => !placed.includes(card));
  const cardRow = inPlay.slice(0, CARD_ROW_SIZE);
  const deck = inPlay.slice(CARD_ROW_SIZE, CARD_ROW_SIZE + LATER_AGE_START.cardsLeftInDeckInPlay);
  const given = createStateFromGiven({
    players,
    seed,
    tribes: Object.fromEntries(
      seatCards.map((cards) => [cards.seat, laterAgeTribe(deckInPlay, cards)]),
    ),
    decks: Object.fromEntries(
      [...Array(deckInPlay + 1).keys()].map((age) => [String(age), age === deckInPlay ? deck : []]),
    ),
    cardRow,
    discards: earlier.filter((card) => !cardRow.includes(card) && !deck.includes(card)),
  });
  return beginMorning({ ...given, deckInPlay });
}
