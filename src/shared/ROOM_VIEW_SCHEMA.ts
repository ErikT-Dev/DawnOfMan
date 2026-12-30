import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "./ACCOUNT_ID_SCHEMA";
import { PUBLIC_ROOM_PLAYER_SCHEMA } from "./PUBLIC_ROOM_PLAYER_SCHEMA";
import { PLAYER_ICON_SCHEMA } from "./PLAYER_ICON_SCHEMA";
import { ROOM_SIZES } from "./ROOM_SIZES";
import type { RoomView } from "./RoomView";

const ROOM_PLAYER_VIEW_SCHEMA = v.object({
  chatId: v.nullable(v.number()),
  account: v.nullable(ACCOUNT_ID_SCHEMA),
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
  matchPlayers: v.array(PUBLIC_ROOM_PLAYER_SCHEMA),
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
  calledCloseVoteInRound: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
  recordId: v.nullable(v.string()),
  isHeldBack: v.boolean(),
  serverTime: v.number(),
});
