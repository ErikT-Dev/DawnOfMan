import * as v from "valibot";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";
import { LAND_TYPES } from "./LAND_TYPES";
import { REASON_CODES } from "./REASON_CODES";
import { SEATS } from "./SEATS";
import type { ServerMessage } from "./ServerMessage";
import { UNIT_KINDS } from "./UNIT_KINDS";

const COUNT_SCHEMA = v.pipe(v.number(), v.integer(), v.minValue(0));

const ACTION_ID_SCHEMA = v.pipe(v.string(), v.minLength(1), v.brand("ActionId"));

const UNIT_VIEW_SCHEMA = v.object({
  kind: v.picklist(UNIT_KINDS),
  at: HEX_KEY_SCHEMA,
  movesUsed: COUNT_SCHEMA,
});

const PLAYER_VIEW_SCHEMA = v.object({
  seat: v.picklist(SEATS),
  stateVersion: COUNT_SCHEMA,
  round: COUNT_SCHEMA,
  turn: v.picklist(SEATS),
  hexes: v.array(v.object({ at: HEX_KEY_SCHEMA, hex: COUNT_SCHEMA, land: v.picklist(LAND_TYPES) })),
  tribes: v.array(
    v.object({ seat: v.picklist(SEATS), action: COUNT_SCHEMA, units: v.array(UNIT_VIEW_SCHEMA) }),
  ),
});

export const SERVER_MESSAGE_SCHEMA: v.GenericSchema<unknown, ServerMessage> = v.variant("type", [
  v.object({ type: v.literal("view"), protocolVersion: v.number(), view: PLAYER_VIEW_SCHEMA }),
  v.object({
    type: v.literal("accepted"),
    protocolVersion: v.number(),
    actionId: ACTION_ID_SCHEMA,
  }),
  v.object({
    type: v.literal("rejected"),
    protocolVersion: v.number(),
    actionId: v.nullable(ACTION_ID_SCHEMA),
    reason: v.picklist(REASON_CODES),
  }),
]);
