import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import { decksForThen } from "./decksForThen.ts";
import { hexesForThen } from "./hexesForThen.ts";
import { tribesForThen } from "./tribesForThen.ts";

function plainViewValues(view: PlayerView): Readonly<Record<string, unknown>> {
  return {
    round: view.round,
    turn: view.turn,
    card_row: view.cardRow,
    discards: view.discards,
    events: view.events,
    deck_in_play: view.deckInPlay,
    cards_taken: view.cardsTaken,
  };
}

function viewFieldForThen(view: PlayerView, field: string, expected: unknown): unknown {
  switch (field) {
    case "tribes":
      return tribesForThen(view.tribes, expected);
    case "hexes":
      return hexesForThen(view.hexes, expected);
    case "decks":
      return decksForThen(view.decksLeft, expected);
    case "event_deck":
      return "eventDeck" in view ? view : "hidden";
    case "seed":
      return JSON.stringify(view).includes('"seed"') ? view : "hidden";
    default: {
      const values = plainViewValues(view);
      if (!(field in values)) {
        throw new Error(`the game driver does not handle then view.${field} yet`);
      }
      return values[field];
    }
  }
}

export function viewsForThen(
  views: ReadonlyMap<number, PlayerView>,
  expected: unknown,
): Readonly<Record<string, unknown>> {
  const expectedViews = isRecord(expected) ? expected : {};
  return Object.fromEntries(
    Object.entries(expectedViews).map(([seat, expectedView]) => {
      const view = views.get(Number(seat));
      const expectedFields = isRecord(expectedView) ? expectedView : {};
      return [
        seat,
        view === undefined
          ? undefined
          : Object.fromEntries(
              Object.entries(expectedFields).map(([field, value]) => [
                field,
                viewFieldForThen(view, field, value),
              ]),
            ),
      ];
    }),
  );
}
