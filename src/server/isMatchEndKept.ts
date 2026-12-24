import { hasTable } from "./hasTable";
import type { RoomSql } from "./RoomSql";

const KEPT_END = `SELECT 1 FROM saved_match JOIN match_replays AS kept
ON kept.seed = saved_match.seed AND kept.setup = saved_match.setup`;

export function isMatchEndKept(sql: RoomSql): boolean {
  return hasTable(sql, "match_replays") && sql.exec(KEPT_END).toArray().length > 0;
}
