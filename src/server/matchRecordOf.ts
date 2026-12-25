import { tribeResultsOf } from "../rules/tribeResultsOf";
import { closedMsIn } from "./closedMsIn";
import type { MatchRecord } from "./MatchRecord";
import { readMatchRow } from "./readMatchRow";
import type { RoomSql } from "./RoomSql";

export function matchRecordOf(sql: RoomSql, endedAt: number): MatchRecord {
  const { setup, state } = readMatchRow(sql);
  return {
    startedAt: setup.startedAt,
    endedAt,
    playedMs: endedAt - setup.startedAt - closedMsIn(sql, endedAt),
    rounds: state.game.round,
    players: tribeResultsOf(state.game).flatMap((result) =>
      state.players
        .filter(({ seat }) => seat === result.seat)
        .map(({ account }) => ({ account, ...result })),
    ),
  };
}
