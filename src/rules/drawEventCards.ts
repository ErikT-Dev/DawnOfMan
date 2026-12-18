import { createSeededRng } from "./createSeededRng";
import { EVENT_SPOTS } from "./EVENT_SPOTS";
import type { GameState } from "./GameState";
import { nextSeedOf } from "./nextSeedOf";
import { shuffled } from "./shuffled";

type EventPiles = Pick<GameState, "events" | "eventDeck" | "eventDiscards" | "eventShuffleSeed">;

function withDeckToDrawFrom(piles: EventPiles): EventPiles {
  if (piles.eventDeck.length > 0) {
    return piles;
  }
  const rng = createSeededRng(piles.eventShuffleSeed);
  const eventDeck = shuffled(piles.eventDiscards, rng);
  return { ...piles, eventDeck, eventDiscards: [], eventShuffleSeed: nextSeedOf(rng) };
}

function drawOneEvent(piles: EventPiles): EventPiles {
  const refilled = withDeckToDrawFrom(piles);
  const [drawn, ...eventDeck] = refilled.eventDeck;
  if (drawn === undefined) {
    throw new Error("the event cards ran out while drawing");
  }
  return { ...refilled, events: [...refilled.events, drawn], eventDeck };
}

export function drawEventCards(state: GameState): GameState {
  const discarded: EventPiles = {
    events: [],
    eventDeck: state.eventDeck,
    eventDiscards: [...state.eventDiscards, ...state.events],
    eventShuffleSeed: state.eventShuffleSeed,
  };
  const drawn = Array.from({ length: EVENT_SPOTS }).reduce<EventPiles>(drawOneEvent, discarded);
  return { ...state, ...drawn };
}
