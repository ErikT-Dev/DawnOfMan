import * as v from "valibot";

const ROOM_SCHEMA = v.object({
  code: v.string(),
  size: v.number(),
  state: v.string(),
  players: v.array(v.string()),
  isAskingToStart: v.boolean(),
  accepted: v.array(v.string()),
});

const SITE_VIEW_REPLY_SCHEMA = v.object({
  type: v.literal("site_view"),
  view: v.object({ username: v.string(), room: v.nullable(ROOM_SCHEMA) }),
});

type RoomOfReply = v.InferOutput<typeof ROOM_SCHEMA>;

export function roomOfReply(reply: unknown): RoomOfReply {
  const { room } = v.parse(SITE_VIEW_REPLY_SCHEMA, reply).view;
  if (room === null) {
    throw new Error("the reply shows no room");
  }
  return room;
}
