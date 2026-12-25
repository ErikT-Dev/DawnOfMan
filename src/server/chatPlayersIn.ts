import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import type { ChatPlayer } from "./ChatPlayer";
import type { RoomSql } from "./RoomSql";

const PLAYERS_SCHEMA = v.array(
  v.object({
    id: v.number(),
    account: ACCOUNT_ID_SCHEMA,
    isHere: v.pipe(
      v.number(),
      v.transform((flag) => flag === 1),
    ),
  }),
);

export function chatPlayersIn(sql: RoomSql): ReadonlyArray<ChatPlayer> {
  return v.parse(
    PLAYERS_SCHEMA,
    sql.exec("SELECT id, account, is_here AS isHere FROM chat_players ORDER BY id").toArray(),
  );
}
