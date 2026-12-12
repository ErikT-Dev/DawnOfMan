import * as v from "valibot";
import { HEX_KEY_SCHEMA } from "../shared/HEX_KEY_SCHEMA";
import { LAND_TYPES } from "../shared/LAND_TYPES";
import { TRIBE_VIEW_SCHEMA } from "../shared/TRIBE_VIEW_SCHEMA";
import { ACCOUNT_ID_SCHEMA } from "./ACCOUNT_ID_SCHEMA";
import type { SavedRoomState } from "./SavedRoomState";
import { SEAT_SCHEMA } from "./SEAT_SCHEMA";

const COUNT_SCHEMA = v.pipe(v.number(), v.integer(), v.minValue(0));

const GAME_STATE_SCHEMA = v.object({
  round: COUNT_SCHEMA,
  turn: SEAT_SCHEMA,
  hexes: v.array(
    v.object({
      at: HEX_KEY_SCHEMA,
      hex: COUNT_SCHEMA,
      land: v.picklist(LAND_TYPES),
      isFaceUp: v.boolean(),
    }),
  ),
  tribes: v.array(TRIBE_VIEW_SCHEMA),
});

export const SAVED_ROOM_STATE_SCHEMA: v.GenericSchema<unknown, SavedRoomState> = v.object({
  game: GAME_STATE_SCHEMA,
  players: v.array(
    v.object({ seat: SEAT_SCHEMA, account: ACCOUNT_ID_SCHEMA, stateVersion: COUNT_SCHEMA }),
  ),
});
