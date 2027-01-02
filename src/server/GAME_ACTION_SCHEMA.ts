import * as v from "valibot";
import type { GameAction } from "../rules/GameAction";
import { ATTACK_INTENT_ENTRIES } from "../shared/ATTACK_INTENT_ENTRIES";
import { BUILD_INTENT_ENTRIES } from "../shared/BUILD_INTENT_ENTRIES";
import { CHANGE_ORDER_INTENT_ENTRIES } from "../shared/CHANGE_ORDER_INTENT_ENTRIES";
import { CREATE_INTENT_ENTRIES } from "../shared/CREATE_INTENT_ENTRIES";
import { DOMESTICATE_INTENT_ENTRIES } from "../shared/DOMESTICATE_INTENT_ENTRIES";
import { ADOPT_TRADITION_INTENT_ENTRIES } from "../shared/ADOPT_TRADITION_INTENT_ENTRIES";
import { RECEIVE_SPIRIT_GUIDANCE_INTENT_ENTRIES } from "../shared/RECEIVE_SPIRIT_GUIDANCE_INTENT_ENTRIES";
import { ESCAPE_INTENT_ENTRIES } from "../shared/ESCAPE_INTENT_ENTRIES";
import { EXHAUST_INTENT_ENTRIES } from "../shared/EXHAUST_INTENT_ENTRIES";
import { FORAGE_INTENT_ENTRIES } from "../shared/FORAGE_INTENT_ENTRIES";
import { HEX_KEY_SCHEMA } from "../shared/HEX_KEY_SCHEMA";
import { HUNT_INTENT_ENTRIES } from "../shared/HUNT_INTENT_ENTRIES";
import { LOSE_UNIT_INTENT_ENTRIES } from "../shared/LOSE_UNIT_INTENT_ENTRIES";
import { MAKE_ROOM_INTENT_ENTRIES } from "../shared/MAKE_ROOM_INTENT_ENTRIES";
import { REBUILD_INTENT_ENTRIES } from "../shared/REBUILD_INTENT_ENTRIES";
import { RECOVER_INTENT_ENTRIES } from "../shared/RECOVER_INTENT_ENTRIES";
import { START_SCOUTING_INTENT_ENTRIES } from "../shared/START_SCOUTING_INTENT_ENTRIES";
import { UNCOVER_INTENT_ENTRIES } from "../shared/UNCOVER_INTENT_ENTRIES";
import { FINISH_SCOUTING_INTENT_ENTRIES } from "../shared/FINISH_SCOUTING_INTENT_ENTRIES";
import { SPEND_EXPERIENCE_INTENT_ENTRIES } from "../shared/SPEND_EXPERIENCE_INTENT_ENTRIES";
import { STEAL_CARD_INTENT_ENTRIES } from "../shared/STEAL_CARD_INTENT_ENTRIES";
import { DISCOVER_INTENT_ENTRIES } from "../shared/DISCOVER_INTENT_ENTRIES";
import { MASTER_INTENT_ENTRIES } from "../shared/MASTER_INTENT_ENTRIES";
import { PAY_INTENT_ENTRIES } from "../shared/PAY_INTENT_ENTRIES";
import { USE_ABILITY_INTENT_ENTRIES } from "../shared/USE_ABILITY_INTENT_ENTRIES";
import { CHOOSE_LATER_INTENT_ENTRIES } from "../shared/CHOOSE_LATER_INTENT_ENTRIES";
import { TAKE_CARD_INTENT_ENTRIES } from "../shared/TAKE_CARD_INTENT_ENTRIES";
import { TRADE_INTENT_ENTRIES } from "../shared/TRADE_INTENT_ENTRIES";
import { TRAIN_INTENT_ENTRIES } from "../shared/TRAIN_INTENT_ENTRIES";
import { SEAT_SCHEMA } from "./SEAT_SCHEMA";

const LOGGED_ENTRIES = {
  by: SEAT_SCHEMA,
  receivedAt: v.pipe(v.number(), v.integer(), v.minValue(0)),
};

export const GAME_ACTION_SCHEMA: v.GenericSchema<unknown, GameAction> = v.variant("type", [
  v.object({
    type: v.literal("move"),
    from: HEX_KEY_SCHEMA,
    to: HEX_KEY_SCHEMA,
    ...LOGGED_ENTRIES,
  }),
  v.object({ ...START_SCOUTING_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...UNCOVER_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...FINISH_SCOUTING_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...CREATE_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...TRAIN_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...FORAGE_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...EXHAUST_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...RECOVER_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...HUNT_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...ATTACK_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...TRADE_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...BUILD_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...REBUILD_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...DOMESTICATE_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...ADOPT_TRADITION_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...RECEIVE_SPIRIT_GUIDANCE_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...TAKE_CARD_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...STEAL_CARD_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...DISCOVER_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...MASTER_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...USE_ABILITY_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...PAY_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...CHOOSE_LATER_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ type: v.literal("influence_to_craft"), ...LOGGED_ENTRIES }),
  v.object({ ...SPEND_EXPERIENCE_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ type: v.literal("clear_marks"), ...LOGGED_ENTRIES }),
  v.object({ type: v.literal("undo"), ...LOGGED_ENTRIES }),
  v.object({ ...MAKE_ROOM_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...LOSE_UNIT_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...ESCAPE_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ ...CHANGE_ORDER_INTENT_ENTRIES, ...LOGGED_ENTRIES }),
  v.object({ type: v.literal("end_turn"), ...LOGGED_ENTRIES }),
  v.object({ type: v.literal("time_out"), ...LOGGED_ENTRIES }),
  v.object({ type: v.literal("close_match"), ...LOGGED_ENTRIES }),
  v.object({ type: v.literal("continue_match"), ...LOGGED_ENTRIES }),
  v.object({ type: v.literal("leave_match"), seats: v.array(SEAT_SCHEMA), ...LOGGED_ENTRIES }),
]);
