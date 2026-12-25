import { isDeepStrictEqual } from "node:util";
import { readMatchRow } from "../../src/server/readMatchRow.ts";
import type { RoomMatch } from "../../src/server/RoomMatch.ts";
import type { RoomSql } from "../../src/server/RoomSql.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";
import { replayNewActions } from "./replayNewActions.ts";
import type { SavedReplay } from "./SavedReplay.ts";

type StepSaveCheck = {
  readonly findings: ReadonlyArray<InvariantFinding>;
  readonly replay: SavedReplay;
};

export function findStepSaveProblems(
  sql: RoomSql,
  room: RoomMatch,
  replay: SavedReplay,
): StepSaveCheck {
  const saved = readMatchRow(sql).state;
  const loads = isDeepStrictEqual(saved, {
    game: room.state,
    players: room.players,
    dayActions: room.dayActions,
  })
    ? []
    : [{ id: "saved-state-loads", problem: "the saved match loads into a different state" }];
  const replayed = replayNewActions(sql, replay);
  if (!replayed.ok) {
    return {
      findings: [
        ...loads,
        { id: "replay-is-exact", problem: `the replay fails: ${replayed.error}` },
      ],
      replay,
    };
  }
  const replays = isDeepStrictEqual(replayed.value.state, room.state)
    ? []
    : [
        {
          id: "replay-is-exact",
          problem: "replaying the seed and the action log gives another state",
        },
      ];
  return { findings: [...loads, ...replays], replay: replayed.value };
}
