import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "./ACCOUNT_ID_SCHEMA";
import { MATCH_HISTORY_SCHEMA } from "./MATCH_HISTORY_SCHEMA";
import { MATCH_RECORD_VIEW_SCHEMA } from "./MATCH_RECORD_VIEW_SCHEMA";
import { PLAYER_ICON_SCHEMA } from "./PLAYER_ICON_SCHEMA";
import { REJECTED_MESSAGE_SCHEMA } from "./REJECTED_MESSAGE_SCHEMA";
import { ROOM_VIEW_SCHEMA } from "./ROOM_VIEW_SCHEMA";
import { SAVED_GAMES_SCHEMA } from "./SAVED_GAMES_SCHEMA";
import { SESSION_TOKEN_ENTRY } from "./SESSION_TOKEN_ENTRY";
import type { SiteReply } from "./SiteReply";

const OWN_EMAIL_SCHEMA = v.object({
  address: v.nullable(v.string()),
  isConfirmed: v.boolean(),
  pending: v.nullable(v.string()),
});

const SITE_VIEW_SCHEMA = v.object({
  account: ACCOUNT_ID_SCHEMA,
  username: v.string(),
  icon: PLAYER_ICON_SCHEMA,
  isRegistered: v.boolean(),
  email: v.nullable(OWN_EMAIL_SCHEMA),
  room: v.nullable(ROOM_VIEW_SCHEMA),
  savedGames: SAVED_GAMES_SCHEMA,
});

export const SITE_REPLY_SCHEMA: v.GenericSchema<unknown, SiteReply> = v.variant("type", [
  v.object({
    type: v.literal("guest_made"),
    protocolVersion: v.number(),
    token: SESSION_TOKEN_ENTRY,
    view: SITE_VIEW_SCHEMA,
  }),
  v.object({
    type: v.literal("logged_in"),
    protocolVersion: v.number(),
    token: SESSION_TOKEN_ENTRY,
    view: SITE_VIEW_SCHEMA,
  }),
  v.object({ type: v.literal("site_view"), protocolVersion: v.number(), view: SITE_VIEW_SCHEMA }),
  v.object({
    type: v.literal("visitor_view"),
    protocolVersion: v.number(),
    suggestedUsername: v.string(),
  }),
  v.object({ type: v.literal("logged_out"), protocolVersion: v.number() }),
  v.object({ type: v.literal("email_confirmed"), protocolVersion: v.number() }),
  v.object({ type: v.literal("reset_requested"), protocolVersion: v.number() }),
  v.object({
    type: v.literal("match_history"),
    protocolVersion: v.number(),
    history: MATCH_HISTORY_SCHEMA,
  }),
  v.object({
    type: v.literal("match_record"),
    protocolVersion: v.number(),
    record: MATCH_RECORD_VIEW_SCHEMA,
  }),
  REJECTED_MESSAGE_SCHEMA,
]);
