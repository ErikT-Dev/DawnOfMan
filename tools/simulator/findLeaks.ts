import { comparePlaces } from "../../src/rules/comparePlaces.ts";
import type { ServerMessage } from "../../src/shared/ServerMessage.ts";
import { findOrderLeaks } from "./findOrderLeaks.ts";
import { findShorelineLeaks } from "./findShorelineLeaks.ts";
import type { HiddenFromSeat } from "./HiddenFromSeat.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";

const ID = "views-hide-hidden-information";
const SHORELINE_ID = "views-hide-the-shoreline";
const ORDER_START_LENGTH = 3;

function faceDownHexesShown(message: ServerMessage, hidden: HiddenFromSeat): ReadonlyArray<string> {
  if (message.type !== "view") {
    return [];
  }
  const faceDown = new Set(hidden.state.hexes.filter((hex) => !hex.isFaceUp).map(({ at }) => at));
  const places = message.view.hexes.map(({ at }) => at);
  const isListedByPlace = places.every(
    (at, index) => index === 0 || comparePlaces(places[index - 1] ?? at, at) <= 0,
  );
  const fieldsShown = message.view.hexes.flatMap((shown) => {
    const shownFields = Object.keys(shown).filter((field) => field !== "kind" && field !== "at");
    return faceDown.has(shown.at) && shownFields.length > 0
      ? [`the ${shownFields.join(" and ")} of the face-down hex ${shown.at}`]
      : [];
  });
  return isListedByPlace
    ? fieldsShown
    : [...fieldsShown, "the hexes in an order other than by place"];
}

function orderStartTexts(cards: ReadonlyArray<number | string>): ReadonlyArray<string> {
  if (cards.length < ORDER_START_LENGTH) {
    return [];
  }
  const start = JSON.stringify(cards.slice(0, ORDER_START_LENGTH)).slice(0, -1);
  return [`${start},`, `${start}]`];
}

function deckCardsShown(
  message: ServerMessage,
  text: string,
  hidden: HiddenFromSeat,
): ReadonlyArray<string> {
  if (message.type.startsWith("chat")) {
    return [];
  }
  const { state } = hidden;
  const orders = [...state.decks, state.eventDeck].filter((deck) =>
    orderStartTexts(deck).some((start) => text.includes(start)),
  );
  if (message.type !== "view") {
    return orders.map(() => "a deck's order");
  }
  const { view } = message;
  const deckCards = new Set(state.decks.flat());
  const shownCards = [
    ...view.cardRow,
    ...view.discards,
    ...view.tribes.flatMap((tribe) => tribe.cards.map(({ card }) => card)),
  ];
  return [
    ...orders.map(() => "a deck's order"),
    ...shownCards
      .filter((card) => deckCards.has(card))
      .map((card) => `the deck card ${String(card)}`),
  ];
}

export function findLeaks(
  message: ServerMessage,
  hidden: HiddenFromSeat,
): ReadonlyArray<InvariantFinding> {
  const text = JSON.stringify(message);
  const leaks = [
    ...(text.includes('"seed"') ? [`the seed ${String(hidden.seed)}`] : []),
    ...hidden.otherTokens
      .filter((token) => text.includes(token))
      .map(() => "another player's token"),
    ...faceDownHexesShown(message, hidden),
    ...deckCardsShown(message, text, hidden),
    ...findOrderLeaks(message, text, hidden.seat),
  ];
  return [
    ...leaks.map((leak) => ({ id: ID, leak })),
    ...findShorelineLeaks(message, text, hidden.state).map((leak) => ({ id: SHORELINE_ID, leak })),
  ].map(({ id, leak }) => ({
    id,
    problem: `a ${message.type} message to seat ${String(hidden.seat)} holds ${leak}`,
  }));
}
