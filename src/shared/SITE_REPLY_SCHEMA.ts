import * as v from "valibot";
import { PLAYER_ICON_SCHEMA } from "./PLAYER_ICON_SCHEMA";
import { REJECTED_MESSAGE_SCHEMA } from "./REJECTED_MESSAGE_SCHEMA";
import { ROOM_SIZES } from "./ROOM_SIZES";
import { SESSION_TOKEN_ENTRY } from "./SESSION_TOKEN_ENTRY";
import type { SiteReply } from "./SiteReply";

const ROOM_PLAYER_VIEW_SCHEMA = v.object({
  username: v.string(),
  icon: PLAYER_ICON_SCHEMA,
  isYou: v.boolean(),
  isOwner: v.boolean(),
  hasAccepted: v.boolean(),
});

const ROOM_VIEW_SCHEMA = v.object({
  code: v.string(),
  size: v.picklist(ROOM_SIZES),
  isPublic: v.boolean(),
  state: v.picklist(["waiting", "running"]),
  players: v.array(ROOM_PLAYER_VIEW_SCHEMA),
  startQuestionEndsAt: v.nullable(v.number()),
  serverTime: v.number(),
});

const OWN_EMAIL_SCHEMA = v.object({
  address: v.nullable(v.string()),
  isConfirmed: v.boolean(),
  pending: v.nullable(v.string()),
});

const SITE_VIEW_SCHEMA = v.object({
  username: v.string(),
  icon: PLAYER_ICON_SCHEMA,
  isRegistered: v.boolean(),
  email: v.nullable(OWN_EMAIL_SCHEMA),
  room: v.nullable(ROOM_VIEW_SCHEMA),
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
  REJECTED_MESSAGE_SCHEMA,
]);
