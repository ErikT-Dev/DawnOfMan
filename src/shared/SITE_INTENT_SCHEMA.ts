import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "./ACCOUNT_ID_SCHEMA";
import { HEX_COLOR_ENTRY } from "./HEX_COLOR_ENTRY";
import { HISTORY_PLACE_SCHEMA } from "./HISTORY_PLACE_SCHEMA";
import { HUMAN_CHECK_ENTRY } from "./HUMAN_CHECK_ENTRY";
import { ROOM_SIZES } from "./ROOM_SIZES";
import { SESSION_TOKEN_ENTRY } from "./SESSION_TOKEN_ENTRY";
import type { SiteIntent } from "./SiteIntent";

const ENVELOPE_ENTRIES = {
  protocolVersion: v.number(),
  token: v.exactOptional(SESSION_TOKEN_ENTRY),
};

export const SITE_INTENT_SCHEMA: v.GenericSchema<unknown, SiteIntent> = v.variant("type", [
  v.object({ ...ENVELOPE_ENTRIES, type: v.literal("open_site") }),
  v.object({
    protocolVersion: v.number(),
    type: v.literal("make_guest"),
    username: v.string(),
    humanCheck: HUMAN_CHECK_ENTRY,
  }),
  v.object({
    ...ENVELOPE_ENTRIES,
    type: v.literal("sign_up"),
    username: v.exactOptional(v.string()),
    email: v.string(),
    password: v.string(),
    humanCheck: HUMAN_CHECK_ENTRY,
  }),
  v.object({
    protocolVersion: v.number(),
    type: v.literal("confirm_email"),
    linkToken: v.string(),
  }),
  v.object({ ...ENVELOPE_ENTRIES, type: v.literal("resend_confirmation") }),
  v.object({
    ...ENVELOPE_ENTRIES,
    type: v.literal("change_email"),
    email: v.string(),
    humanCheck: HUMAN_CHECK_ENTRY,
  }),
  v.object({ ...ENVELOPE_ENTRIES, type: v.literal("change_username"), username: v.string() }),
  v.object({
    ...ENVELOPE_ENTRIES,
    type: v.literal("change_icon"),
    icon: v.object({
      picture: v.string(),
      color: HEX_COLOR_ENTRY,
      background: HEX_COLOR_ENTRY,
    }),
  }),
  v.object({
    protocolVersion: v.number(),
    type: v.literal("request_reset"),
    email: v.string(),
    humanCheck: HUMAN_CHECK_ENTRY,
  }),
  v.object({
    protocolVersion: v.number(),
    type: v.literal("reset_password"),
    linkToken: v.string(),
    password: v.string(),
  }),
  v.object({
    protocolVersion: v.number(),
    type: v.literal("log_in"),
    usernameOrEmail: v.string(),
    password: v.string(),
    humanCheck: HUMAN_CHECK_ENTRY,
  }),
  v.object({
    ...ENVELOPE_ENTRIES,
    type: v.literal("create_room"),
    isPublic: v.boolean(),
    size: v.picklist(ROOM_SIZES),
    humanCheck: HUMAN_CHECK_ENTRY,
  }),
  v.object({ ...ENVELOPE_ENTRIES, type: v.literal("join_room"), code: v.string() }),
  v.object({ ...ENVELOPE_ENTRIES, type: v.literal("leave_room"), code: v.string() }),
  v.object({
    ...ENVELOPE_ENTRIES,
    type: v.literal("set_room_size"),
    code: v.string(),
    size: v.picklist(ROOM_SIZES),
  }),
  v.object({
    ...ENVELOPE_ENTRIES,
    type: v.literal("answer_start"),
    answer: v.picklist(["yes", "no"]),
  }),
  v.object({ ...ENVELOPE_ENTRIES, type: v.literal("continue_game"), code: v.string() }),
  v.object({ ...ENVELOPE_ENTRIES, type: v.literal("call_close_vote"), code: v.string() }),
  v.object({
    ...ENVELOPE_ENTRIES,
    type: v.literal("answer_close_vote"),
    code: v.string(),
    answer: v.picklist(["yes", "no"]),
  }),
  v.object({ ...ENVELOPE_ENTRIES, type: v.literal("leave_match"), code: v.string() }),
  v.object({
    protocolVersion: v.number(),
    type: v.literal("open_history"),
    player: ACCOUNT_ID_SCHEMA,
    after: v.nullable(HISTORY_PLACE_SCHEMA),
  }),
  v.object({
    protocolVersion: v.number(),
    type: v.literal("open_record"),
    recordId: v.string(),
  }),
  v.object({ ...ENVELOPE_ENTRIES, type: v.literal("log_out") }),
  v.object({
    ...ENVELOPE_ENTRIES,
    type: v.literal("delete_account"),
    password: v.string(),
    humanCheck: HUMAN_CHECK_ENTRY,
  }),
]);
