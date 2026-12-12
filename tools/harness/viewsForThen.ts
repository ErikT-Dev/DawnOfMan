import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import { decksForThen } from "./decksForThen.ts";
import { tribesForThen } from "./tribesForThen.ts";

function viewFieldForThen(view: PlayerView, field: string, expected: unknown): unknown {
  switch (field) {
    case "tribes":
      return tribesForThen(view.tribes, expected);
    case "round":
      return view.round;
    case "turn":
      return view.turn;
    case "card_row":
      return view.cardRow;
    case "discards":
      return view.discards;
    case "events":
      return view.events;
    case "deck_in_play":
      return view.deckInPlay;
    case "cards_taken":
      return view.cardsTaken;
    case "decks":
      return decksForThen(view.decksLeft, expected);
    case "event_deck":
      return "eventDeck" in view ? view : "hidden";
    case "seed":
      return JSON.stringify(view).includes('"seed"') ? view : "hidden";
    default:
      throw new Error(`the game driver does not handle then view.${field} yet`);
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
