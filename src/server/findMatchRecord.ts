import * as v from "valibot";
import type { MatchRecordView } from "../shared/MatchRecordView";
import { findHistoryPlayers } from "./findHistoryPlayers";
import { MATCH_RECORD_SCHEMA } from "./MATCH_RECORD_SCHEMA";
import { totalPointsOf } from "./totalPointsOf";

export async function findMatchRecord(
  db: D1Database,
  recordId: string,
): Promise<MatchRecordView | null> {
  const kept = await db
    .prepare("SELECT record FROM match_records WHERE id = ?")
    .bind(recordId)
    .first("record");
  if (kept === null) {
    return null;
  }
  const { players, ...match } = v.parse(MATCH_RECORD_SCHEMA, kept);
  const shown = await findHistoryPlayers(
    db,
    players.map(({ account }) => account),
  );
  return {
    recordId,
    ...match,
    players: players.map(({ account, ...result }) => ({
      ...result,
      player: shown.get(account) ?? null,
      totalPoints: totalPointsOf(result),
    })),
  };
}
