import * as v from "valibot";

const ROOM_SCHEMA = v.object({
  code: v.string(),
  size: v.number(),
  state: v.string(),
  players: v.array(
    v.object({ username: v.string(), isOwner: v.boolean(), hasAccepted: v.boolean() }),
  ),
  matchPlayers: v.array(v.object({ username: v.string() })),
  startQuestionEndsAt: v.nullable(v.number()),
  serverTime: v.number(),
});

const SITE_VIEW_REPLY_SCHEMA = v.object({
  type: v.literal("site_view"),
  view: v.object({ username: v.string(), room: v.nullable(ROOM_SCHEMA) }),
});

type RoomOfReply = Omit<v.InferOutput<typeof ROOM_SCHEMA>, "players" | "matchPlayers"> & {
  readonly matchPlayers: ReadonlyArray<string>;
  readonly owner: string | undefined;
  readonly players: ReadonlyArray<string>;
  readonly accepted: ReadonlyArray<string>;
};

export function roomOfReply(reply: unknown): RoomOfReply {
  const { room } = v.parse(SITE_VIEW_REPLY_SCHEMA, reply).view;
  if (room === null) {
    throw new Error("the reply shows no room");
  }
  const { players, matchPlayers, ...rest } = room;
  return {
    ...rest,
    matchPlayers: matchPlayers.map(({ username }) => username),
    owner: players.find(({ isOwner }) => isOwner)?.username,
    players: players.map(({ username }) => username),
    accepted: players.filter(({ hasAccepted }) => hasAccepted).map(({ username }) => username),
  };
}
