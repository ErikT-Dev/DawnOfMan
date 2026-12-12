import * as v from "valibot";

const PLAYERS_SCHEMA = v.pipe(
  v.string(),
  v.parseJson(),
  v.array(v.object({ account: v.string(), username: v.string() })),
);

export const ROOM_ROW_SCHEMA = v.object({
  id: v.string(),
  code: v.string(),
  size: v.number(),
  public: v.number(),
  state: v.string(),
  players: PLAYERS_SCHEMA,
});
