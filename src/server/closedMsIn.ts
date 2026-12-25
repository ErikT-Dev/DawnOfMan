import * as v from "valibot";
import type { RoomSql } from "./RoomSql";

const CLOSINGS = `SELECT action ->> 'type' AS type, action ->> 'receivedAt' AS at FROM action_log
WHERE action ->> 'type' IN ('close_match', 'continue_match') ORDER BY position`;

const CLOSINGS_SCHEMA = v.array(
  v.object({ type: v.picklist(["close_match", "continue_match"]), at: v.number() }),
);

export function closedMsIn(sql: RoomSql, endedAt: number): number {
  const closings = v.parse(CLOSINGS_SCHEMA, sql.exec(CLOSINGS).toArray());
  return closings.reduce(
    (closedMs, { type, at }, index) =>
      type === "close_match" ? closedMs + (closings[index + 1]?.at ?? endedAt) - at : closedMs,
    0,
  );
}
