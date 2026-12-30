import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";
import type { HexView } from "../../src/shared/HexView.ts";
import { liveTimeBankMsOf } from "../../src/shared/liveTimeBankMsOf.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import type { TribeView } from "../../src/shared/TribeView.ts";
import { decksForThen } from "./decksForThen.ts";
import { foodPricesForThen } from "./foodPricesForThen.ts";
import { hexesForThen } from "./hexesForThen.ts";
import { scoutingForThen } from "./scoutingForThen.ts";
import { stealPricesForThen } from "./stealPricesForThen.ts";
import { tileBonusesForThen } from "./tileBonusesForThen.ts";
import { tribesForThen } from "./tribesForThen.ts";
import { whyNotForThen } from "./whyNotForThen.ts";

const MS_PER_SECOND = 1000;

function shownTribesOf(view: PlayerView, now: number): ReadonlyArray<TribeView> {
  return view.tribes.map((tribe) => ({
    ...tribe,
    timeBankMs:
      Math.floor(liveTimeBankMsOf(tribe, view.clock, now) / MS_PER_SECOND) * MS_PER_SECOND,
  }));
}

function viewHexForThen(hex: HexView): Readonly<Record<string, unknown>> {
  return hex.kind === "face_up"
    ? {
        at: hex.at,
        shown: true,
        face_down: false,
        hex: hex.hex,
        land: hex.land,
        forage: hex.forage,
        exhausted_by: hex.exhaustedBy ?? "none",
        recovered: hex.isRecovered,
        event: hex.eventSpot ?? "none",
      }
    : {
        at: hex.at,
        shown: true,
        face_down: true,
        hex: "hidden",
        land: "hidden",
        forage: "hidden",
        event: "hidden",
      };
}

function plainViewValues(view: PlayerView): Readonly<Record<string, unknown>> {
  return {
    round: view.round,
    turn: view.turn,
    card_row: view.cardRow,
    discards: view.discards,
    events: view.events,
    deck_in_play: view.deckInPlay,
    cards_taken: view.cardsTaken,
    can_act: view.own.actionChecks.units.flatMap(({ unit, canAct }) => (canAct ? [unit] : [])),
    can_scout: Object.fromEntries(
      view.own.tileChoices.units.map(({ unit, scout }) => [unit, scout]),
    ),
    free_moves: view.own.eventHints.freeMoves,
    plenty_adds: view.own.eventHints.plentyExtras,
    on_inhospitable: view.own.eventHints.onInhospitable,
    board_actions: {
      boxes: view.own.boardActions.boxes,
      clear_marks: view.own.boardActions.clearMarks,
      influence_to_craft: view.own.boardActions.influenceToCraft,
    },
  };
}

function viewFieldForThen(
  view: PlayerView,
  now: number,
  field: string,
  expected: unknown,
): unknown {
  switch (field) {
    case "tribes":
      return tribesForThen(
        shownTribesOf(view, now),
        (seat) => (seat === view.seat ? view.own.pieces : "hidden"),
        expected,
      );
    case "hexes":
      return hexesForThen(view.hexes, expected, viewHexForThen, (at) => ({ at, shown: false }));
    case "decks":
      return decksForThen(view.decksLeft, expected);
    case "steal_prices":
      return stealPricesForThen(view.own.stealPrices, expected);
    case "prices":
      return foodPricesForThen(view.own.foodPrices, expected);
    case "tile_bonuses":
      return tileBonusesForThen(view.own.tileBonuses, expected);
    case "scouting":
      return scoutingForThen(view.own.scouting, expected);
    case "why_not":
      return whyNotForThen(view.own, expected);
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
  now: number,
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
                viewFieldForThen(view, now, field, value),
              ]),
            ),
      ];
    }),
  );
}
