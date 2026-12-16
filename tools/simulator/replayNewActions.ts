import { apply } from "../../src/rules/apply.ts";
import { loggedActionFromRow } from "../../src/server/loggedActionFromRow.ts";
import type { RoomSql } from "../../src/server/RoomSql.ts";
import type { Result } from "../../src/shared/Result.ts";
import type { SavedReplay } from "./SavedReplay.ts";

export function replayNewActions(sql: RoomSql, replay: SavedReplay): Result<SavedReplay, string> {
  const logged = sql
    .exec(
      "SELECT action_id AS actionId, action FROM action_log WHERE position >= ? ORDER BY position",
      replay.actions,
    )
    .toArray()
    .map(loggedActionFromRow);
  let { state } = replay;
  for (const [offset, { action }] of logged.entries()) {
    const result = apply(state, action);
    if (!result.ok) {
      return {
        ok: false,
        error: `action ${String(replay.actions + offset + 1)} was rejected: ${result.error}`,
      };
    }
    state = result.value;
  }
  return { ok: true, value: { state, actions: replay.actions + logged.length } };
}
