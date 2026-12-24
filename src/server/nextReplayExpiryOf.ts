import * as v from "valibot";
import { hasTable } from "./hasTable";
import { REPLAY_LASTS_MS } from "./REPLAY_LASTS_MS";
import type { RoomSql } from "./RoomSql";

const OLDEST_ROW_SCHEMA = v.object({ endedAt: v.nullable(v.number()) });

export function nextReplayExpiryOf(sql: RoomSql): number | null {
  if (!hasTable(sql, "match_replays")) {
    return null;
  }
  const oldest = sql.exec("SELECT min(ended_at) AS endedAt FROM match_replays").one();
  const { endedAt } = v.parse(OLDEST_ROW_SCHEMA, oldest);
  return endedAt === null ? null : endedAt + REPLAY_LASTS_MS;
}
