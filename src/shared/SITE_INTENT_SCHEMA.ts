import * as v from "valibot";
import { ROOM_SIZES } from "./ROOM_SIZES";
import { SESSION_TOKEN_ENTRY } from "./SESSION_TOKEN_ENTRY";
import type { SiteIntent } from "./SiteIntent";

const ENVELOPE_ENTRIES = {
  protocolVersion: v.number(),
  token: v.exactOptional(SESSION_TOKEN_ENTRY),
};

export const SITE_INTENT_SCHEMA: v.GenericSchema<unknown, SiteIntent> = v.variant("type", [
  v.object({ ...ENVELOPE_ENTRIES, type: v.literal("open_site") }),
  v.object({ protocolVersion: v.number(), type: v.literal("make_guest"), username: v.string() }),
  v.object({
    ...ENVELOPE_ENTRIES,
    type: v.literal("create_room"),
    isPublic: v.boolean(),
    size: v.picklist(ROOM_SIZES),
  }),
  v.object({ ...ENVELOPE_ENTRIES, type: v.literal("join_room"), code: v.string() }),
  v.object({
    ...ENVELOPE_ENTRIES,
    type: v.literal("answer_start"),
    answer: v.picklist(["yes", "no"]),
  }),
  v.object({ ...ENVELOPE_ENTRIES, type: v.literal("log_out") }),
]);
