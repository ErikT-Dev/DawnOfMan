import * as v from "valibot";
import { ACTION_ID_SCHEMA } from "./ACTION_ID_SCHEMA";
import { ATTACK_INTENT_ENTRIES } from "./ATTACK_INTENT_ENTRIES";
import type { ClientMessage } from "./ClientMessage";
import { CREATE_INTENT_ENTRIES } from "./CREATE_INTENT_ENTRIES";
import { ESCAPE_INTENT_ENTRIES } from "./ESCAPE_INTENT_ENTRIES";
import { EXHAUST_INTENT_ENTRIES } from "./EXHAUST_INTENT_ENTRIES";
import { FORAGE_INTENT_ENTRIES } from "./FORAGE_INTENT_ENTRIES";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";
import { HUNT_INTENT_ENTRIES } from "./HUNT_INTENT_ENTRIES";
import { LOSE_UNIT_INTENT_ENTRIES } from "./LOSE_UNIT_INTENT_ENTRIES";
import { MAKE_ROOM_INTENT_ENTRIES } from "./MAKE_ROOM_INTENT_ENTRIES";
import { MASTER_INTENT_ENTRIES } from "./MASTER_INTENT_ENTRIES";
import { RECOVER_INTENT_ENTRIES } from "./RECOVER_INTENT_ENTRIES";
import { SCOUT_INTENT_ENTRIES } from "./SCOUT_INTENT_ENTRIES";
import { SESSION_TOKEN_ENTRY } from "./SESSION_TOKEN_ENTRY";
import { SPEND_EXPERIENCE_INTENT_ENTRIES } from "./SPEND_EXPERIENCE_INTENT_ENTRIES";
import { STEAL_CARD_INTENT_ENTRIES } from "./STEAL_CARD_INTENT_ENTRIES";
import { DISCOVER_INTENT_ENTRIES } from "./DISCOVER_INTENT_ENTRIES";
import { TAKE_CARD_INTENT_ENTRIES } from "./TAKE_CARD_INTENT_ENTRIES";
import { TRADE_INTENT_ENTRIES } from "./TRADE_INTENT_ENTRIES";
import { TRAIN_INTENT_ENTRIES } from "./TRAIN_INTENT_ENTRIES";

const ENVELOPE_ENTRIES = {
  protocolVersion: v.number(),
  token: SESSION_TOKEN_ENTRY,
};

const ACTION_ENVELOPE_ENTRIES = {
  ...ENVELOPE_ENTRIES,
  actionId: ACTION_ID_SCHEMA,
  stateVersion: v.pipe(v.number(), v.integer(), v.minValue(0)),
};

export const CLIENT_MESSAGE_SCHEMA: v.GenericSchema<unknown, ClientMessage> = v.variant("type", [
  v.object({
    ...ACTION_ENVELOPE_ENTRIES,
    type: v.literal("move"),
    from: HEX_KEY_SCHEMA,
    to: HEX_KEY_SCHEMA,
  }),
  v.object({ ...ACTION_ENVELOPE_ENTRIES, ...SCOUT_INTENT_ENTRIES }),
  v.object({ ...ACTION_ENVELOPE_ENTRIES, ...CREATE_INTENT_ENTRIES }),
  v.object({ ...ACTION_ENVELOPE_ENTRIES, ...TRAIN_INTENT_ENTRIES }),
  v.object({ ...ACTION_ENVELOPE_ENTRIES, ...FORAGE_INTENT_ENTRIES }),
  v.object({ ...ACTION_ENVELOPE_ENTRIES, ...EXHAUST_INTENT_ENTRIES }),
  v.object({ ...ACTION_ENVELOPE_ENTRIES, ...RECOVER_INTENT_ENTRIES }),
  v.object({ ...ACTION_ENVELOPE_ENTRIES, ...HUNT_INTENT_ENTRIES }),
  v.object({ ...ACTION_ENVELOPE_ENTRIES, ...ATTACK_INTENT_ENTRIES }),
  v.object({ ...ACTION_ENVELOPE_ENTRIES, ...TRADE_INTENT_ENTRIES }),
  v.object({ ...ACTION_ENVELOPE_ENTRIES, ...TAKE_CARD_INTENT_ENTRIES }),
  v.object({ ...ACTION_ENVELOPE_ENTRIES, ...STEAL_CARD_INTENT_ENTRIES }),
  v.object({ ...ACTION_ENVELOPE_ENTRIES, ...DISCOVER_INTENT_ENTRIES }),
  v.object({ ...ACTION_ENVELOPE_ENTRIES, ...MASTER_INTENT_ENTRIES }),
  v.object({ ...ACTION_ENVELOPE_ENTRIES, type: v.literal("influence_to_craft") }),
  v.object({ ...ACTION_ENVELOPE_ENTRIES, ...SPEND_EXPERIENCE_INTENT_ENTRIES }),
  v.object({ ...ACTION_ENVELOPE_ENTRIES, type: v.literal("clear_marks") }),
  v.object({ ...ACTION_ENVELOPE_ENTRIES, ...MAKE_ROOM_INTENT_ENTRIES }),
  v.object({ ...ACTION_ENVELOPE_ENTRIES, ...LOSE_UNIT_INTENT_ENTRIES }),
  v.object({ ...ACTION_ENVELOPE_ENTRIES, ...ESCAPE_INTENT_ENTRIES }),
  v.object({ ...ACTION_ENVELOPE_ENTRIES, type: v.literal("end_turn") }),
  v.object({ ...ENVELOPE_ENTRIES, type: v.literal("resync") }),
  v.object({ ...ENVELOPE_ENTRIES, type: v.literal("send_chat"), text: v.string() }),
]);
