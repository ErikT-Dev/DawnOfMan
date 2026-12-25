import { isDeepStrictEqual } from "node:util";
import { loadSavedMatch } from "../../src/server/loadSavedMatch.ts";
import type { RoomMatch } from "../../src/server/RoomMatch.ts";
import type { RoomSql } from "../../src/server/RoomSql.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";
import { replayMatch } from "./replayMatch.ts";
import type { SimulatedStart } from "./SimulatedStart.ts";

export function findSaveProblems(
  sql: RoomSql,
  room: RoomMatch,
  start: SimulatedStart,
): ReadonlyArray<InvariantFinding> {
  const saved = loadSavedMatch(sql);
  if (saved === null) {
    return [{ id: "saved-state-loads", problem: "the saved match does not load" }];
  }
  const loads = isDeepStrictEqual(saved.state, {
    game: room.state,
    players: room.players,
    dayActions: room.dayActions,
  })
    ? []
    : [{ id: "saved-state-loads", problem: "the saved match loads into a different state" }];
  const replayed = replayMatch(saved.seed, saved.setup, saved.actionLog, start);
  if (!replayed.ok) {
    return [...loads, { id: "replay-is-exact", problem: `the replay fails: ${replayed.error}` }];
  }
  const replays = isDeepStrictEqual(replayed.value, room.state)
    ? []
    : [
        {
          id: "replay-is-exact",
          problem: "replaying the seed and the action log gives another state",
        },
      ];
  return [...loads, ...replays];
}
