import * as v from "valibot";
import { nextReplayExpiryOf } from "./nextReplayExpiryOf";
import { REPLAY_LASTS_MS } from "./REPLAY_LASTS_MS";
import type { RoomSql } from "./RoomSql";

const FORGET_REPLAYS = `DELETE FROM replays
WHERE code IN (SELECT value FROM json_each(?1)) AND room_id = ?2 AND ended_at <= ?3`;

const EXPIRED_ROW_SCHEMA = v.object({ codes: v.string() });

export async function deleteExpiredReplays(
  db: D1Database,
  sql: RoomSql,
  roomId: string,
  now: number,
): Promise<void> {
  const expiry = nextReplayExpiryOf(sql);
  if (expiry === null || expiry > now) {
    return;
  }
  const endedUntil = now - REPLAY_LASTS_MS;
  const { codes } = v.parse(
    EXPIRED_ROW_SCHEMA,
    sql
      .exec(
        "SELECT json_group_array(DISTINCT code) AS codes FROM match_replays WHERE ended_at <= ?",
        endedUntil,
      )
      .one(),
  );
  await db.prepare(FORGET_REPLAYS).bind(codes, roomId, endedUntil).run();
  sql.exec("DELETE FROM match_replays WHERE ended_at <= ?", endedUntil);
}
