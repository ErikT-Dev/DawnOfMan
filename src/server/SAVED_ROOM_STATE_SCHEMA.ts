import * as v from "valibot";
import { EMPTY_UNDO_RECORD } from "../rules/EMPTY_UNDO_RECORD";
import { END_OF_TURN_STEP_NAMES } from "../rules/END_OF_TURN_STEP_NAMES";
import { UNDO_STOP_REASONS } from "../rules/UNDO_STOP_REASONS";
import { ATTACK_INTENT_ENTRIES } from "../shared/ATTACK_INTENT_ENTRIES";
import { EVENT_CARDS } from "../shared/EVENT_CARDS";
import { EXTRA_TYPES } from "../shared/EXTRA_TYPES";
import { FORAGE_TYPES } from "../shared/FORAGE_TYPES";
import { HEX_KEY_SCHEMA } from "../shared/HEX_KEY_SCHEMA";
import { LAND_TYPES } from "../shared/LAND_TYPES";
import { WAITING_CHOICE_SCHEMA } from "../shared/WAITING_CHOICE_SCHEMA";
import { TRIBE_SCHEMA } from "./TRIBE_SCHEMA";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import type { SavedRoomState } from "./SavedRoomState";
import { SEAT_SCHEMA } from "./SEAT_SCHEMA";

const COUNT_SCHEMA = v.pipe(v.number(), v.integer(), v.minValue(0));

const ATTACK_AWAITING_ESCAPE_SCHEMA = v.object({
  attack: v.object({ ...ATTACK_INTENT_ENTRIES, by: SEAT_SCHEMA }),
  attackedSeat: SEAT_SCHEMA,
  isUnitLossDue: v.boolean(),
  isAttackerUnitLossDue: v.boolean(),
});

const HEXES_SCHEMA = v.array(
  v.object({
    at: HEX_KEY_SCHEMA,
    hex: COUNT_SCHEMA,
    land: v.picklist(LAND_TYPES),
    forage: v.picklist(FORAGE_TYPES),
    extra: v.picklist(EXTRA_TYPES),
    isFaceUp: v.boolean(),
    exhaustedBy: v.nullable(SEAT_SCHEMA),
    isRecovered: v.boolean(),
  }),
);

const UNDO_RECORD_SCHEMA = v.object({
  steps: v.array(v.object({ tribe: TRIBE_SCHEMA, hexes: HEXES_SCHEMA })),
  stopReason: v.nullable(v.picklist(UNDO_STOP_REASONS)),
  takenBackCount: COUNT_SCHEMA,
});

const GAME_STATE_SCHEMA = v.object({
  round: COUNT_SCHEMA,
  turn: SEAT_SCHEMA,
  hexes: HEXES_SCHEMA,
  tribes: v.array(TRIBE_SCHEMA),
  decks: v.array(v.array(COUNT_SCHEMA)),
  deckInPlay: COUNT_SCHEMA,
  cardRow: v.array(COUNT_SCHEMA),
  discards: v.array(COUNT_SCHEMA),
  cardsTaken: COUNT_SCHEMA,
  events: v.array(v.picklist(EVENT_CARDS)),
  eventDeck: v.array(v.picklist(EVENT_CARDS)),
  eventDiscards: v.array(v.picklist(EVENT_CARDS)),
  eventShuffleSeed: COUNT_SCHEMA,
  waitingChoice: WAITING_CHOICE_SCHEMA,
  queuedChoices: v.array(v.nonNullable(WAITING_CHOICE_SCHEMA)),
  attackAwaitingEscape: v.nullable(ATTACK_AWAITING_ESCAPE_SCHEMA),
  scouting: v.nullable(v.object({ unit: HEX_KEY_SCHEMA, opened: v.array(HEX_KEY_SCHEMA) })),
  endOfTurnStepsLeft: v.nullable(v.array(v.picklist(END_OF_TURN_STEP_NAMES))),
  winners: v.nullable(v.array(SEAT_SCHEMA)),
  turnClock: v.object({ usedMs: COUNT_SCHEMA, runningSince: v.nullable(COUNT_SCHEMA) }),
  turnFreeAgainMs: v.optional(COUNT_SCHEMA, 0),
  timedOutSeats: v.array(SEAT_SCHEMA),
  choiceClockStartedAt: v.nullable(COUNT_SCHEMA),
  choiceClockUsedMs: v.optional(COUNT_SCHEMA, 0),
  closedAt: v.optional(v.nullable(COUNT_SCHEMA), null),
  randomChoiceSeed: COUNT_SCHEMA,
  clockScale: v.number(),
  undoRecord: v.optional(UNDO_RECORD_SCHEMA, EMPTY_UNDO_RECORD),
});

export const SAVED_ROOM_STATE_SCHEMA: v.GenericSchema<unknown, SavedRoomState> = v.object({
  game: GAME_STATE_SCHEMA,
  players: v.array(
    v.object({ seat: SEAT_SCHEMA, account: ACCOUNT_ID_SCHEMA, stateVersion: COUNT_SCHEMA }),
  ),
  dayActions: v.exactOptional(
    v.object({ dayEndsAt: v.number(), actions: v.record(v.string(), COUNT_SCHEMA) }),
  ),
});
