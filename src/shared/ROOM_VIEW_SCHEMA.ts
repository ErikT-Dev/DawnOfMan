import * as v from "valibot";
import { PLAYER_ICON_SCHEMA } from "./PLAYER_ICON_SCHEMA";
import { ROOM_SIZES } from "./ROOM_SIZES";
import type { RoomView } from "./RoomView";

const ROOM_PLAYER_VIEW_SCHEMA = v.object({
  chatId: v.nullable(v.number()),
  username: v.string(),
  icon: PLAYER_ICON_SCHEMA,
  isYou: v.boolean(),
  isOwner: v.boolean(),
  hasAccepted: v.boolean(),
});

export const ROOM_VIEW_SCHEMA: v.GenericSchema<unknown, RoomView> = v.object({
  code: v.string(),
  size: v.picklist(ROOM_SIZES),
  isPublic: v.boolean(),
  state: v.picklist(["waiting", "running", "ended"]),
  players: v.array(ROOM_PLAYER_VIEW_SCHEMA),
  matchPlayers: v.array(v.object({ username: v.string(), icon: PLAYER_ICON_SCHEMA })),
  startQuestionEndsAt: v.nullable(v.number()),
  rematchQuestionEndsAt: v.nullable(v.number()),
  closeVote: v.nullable(
    v.object({
      calledBy: v.string(),
      askedCount: v.number(),
      yesCount: v.number(),
      endsAt: v.number(),
      mustAnswer: v.boolean(),
    }),
  ),
  serverTime: v.number(),
});
