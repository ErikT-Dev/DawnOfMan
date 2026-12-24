import * as v from "valibot";
import { ACTION_ID_SCHEMA } from "./ACTION_ID_SCHEMA";
import { CHAT_MESSAGE_VIEW_SCHEMA } from "./CHAT_MESSAGE_VIEW_SCHEMA";
import { CHAT_REFUSALS } from "./CHAT_REFUSALS";
import { CLOCK_VIEW_SCHEMA } from "./CLOCK_VIEW_SCHEMA";
import { EVENT_CARDS } from "./EVENT_CARDS";
import { EVENT_SPOT_NAMES } from "./EVENT_SPOT_NAMES";
import { EXTRA_TYPES } from "./EXTRA_TYPES";
import { FORAGE_TYPES } from "./FORAGE_TYPES";
import { HEX_EFFECT_SCHEMA } from "./HEX_EFFECT_SCHEMA";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";
import { LAND_TYPES } from "./LAND_TYPES";
import { LEARNINGS_SCHEMA } from "./LEARNINGS_SCHEMA";
import { REJECTED_MESSAGE_SCHEMA } from "./REJECTED_MESSAGE_SCHEMA";
import { ROOM_VIEW_SCHEMA } from "./ROOM_VIEW_SCHEMA";
import { SEASONS } from "./SEASONS";
import { SEATS } from "./SEATS";
import type { ServerMessage } from "./ServerMessage";
import { TRIBE_VIEW_SCHEMA } from "./TRIBE_VIEW_SCHEMA";
import { WAITING_CHOICE_SCHEMA } from "./WAITING_CHOICE_SCHEMA";

const COUNT_SCHEMA = v.pipe(v.number(), v.integer(), v.minValue(0));

const HEX_VIEW_SCHEMA = v.variant("kind", [
  v.object({
    kind: v.literal("face_up"),
    at: HEX_KEY_SCHEMA,
    hex: COUNT_SCHEMA,
    land: v.picklist(LAND_TYPES),
    forage: v.picklist(FORAGE_TYPES),
    extra: v.picklist(EXTRA_TYPES),
    effect: HEX_EFFECT_SCHEMA,
    exhaustedBy: v.nullable(v.picklist(SEATS)),
    isRecovered: v.boolean(),
    eventSpots: v.array(v.picklist(EVENT_SPOT_NAMES)),
    needsPlentyChoice: v.boolean(),
  }),
  v.object({ kind: v.literal("face_down"), at: HEX_KEY_SCHEMA }),
]);

const OWN_VIEW_SCHEMA = v.object({
  domesticationRange: COUNT_SCHEMA,
  hexes: v.array(
    v.object({
      at: HEX_KEY_SCHEMA,
      effect: HEX_EFFECT_SCHEMA,
      hasFoodTypeTech: v.boolean(),
    }),
  ),
  learnings: LEARNINGS_SCHEMA,
});

const PLAYER_VIEW_SCHEMA = v.object({
  seat: v.picklist(SEATS),
  stateVersion: COUNT_SCHEMA,
  round: COUNT_SCHEMA,
  season: v.picklist(SEASONS),
  turn: v.picklist(SEATS),
  hexes: v.array(HEX_VIEW_SCHEMA),
  tribes: v.array(TRIBE_VIEW_SCHEMA),
  deckInPlay: COUNT_SCHEMA,
  cardsTaken: COUNT_SCHEMA,
  cardRow: v.array(COUNT_SCHEMA),
  discards: v.array(COUNT_SCHEMA),
  decksLeft: v.array(COUNT_SCHEMA),
  events: v.array(v.picklist(EVENT_CARDS)),
  eventDeckLeft: COUNT_SCHEMA,
  winners: v.nullable(v.array(v.picklist(SEATS))),
  clock: v.nullable(CLOCK_VIEW_SCHEMA),
  gatheringOptions: v.array(v.string()),
  waitingChoice: WAITING_CHOICE_SCHEMA,
  own: OWN_VIEW_SCHEMA,
});

export const SERVER_MESSAGE_SCHEMA: v.GenericSchema<unknown, ServerMessage> = v.variant("type", [
  v.object({
    type: v.literal("view"),
    protocolVersion: v.number(),
    serverTime: v.number(),
    view: PLAYER_VIEW_SCHEMA,
  }),
  v.object({
    type: v.literal("room_view"),
    protocolVersion: v.number(),
    room: ROOM_VIEW_SCHEMA,
  }),
  v.object({
    type: v.literal("accepted"),
    protocolVersion: v.number(),
    actionId: ACTION_ID_SCHEMA,
  }),
  REJECTED_MESSAGE_SCHEMA,
  v.object({
    type: v.literal("chat"),
    protocolVersion: v.number(),
    message: CHAT_MESSAGE_VIEW_SCHEMA,
  }),
  v.object({
    type: v.literal("chat_history"),
    protocolVersion: v.number(),
    messages: v.array(CHAT_MESSAGE_VIEW_SCHEMA),
    muted: v.array(v.number()),
  }),
  v.object({
    type: v.literal("chat_sent"),
    protocolVersion: v.number(),
    actionId: ACTION_ID_SCHEMA,
    message: CHAT_MESSAGE_VIEW_SCHEMA,
  }),
  v.object({
    type: v.literal("chat_refused"),
    protocolVersion: v.number(),
    actionId: ACTION_ID_SCHEMA,
    reason: v.picklist(CHAT_REFUSALS),
    canSendAgainAfterMs: v.nullable(v.number()),
  }),
]);
