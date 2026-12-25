import type { MatchRecord } from "./MatchRecord";
import { matchRecordIdOf } from "./matchRecordIdOf";

const KEEP_RECORD = `INSERT OR IGNORE INTO match_records (id, ended_at, record)
SELECT ?2, ?3, ?4 FROM rooms WHERE id = ?1 AND state = 'ended' AND is_test = 0`;

const KEEP_HISTORIES = `INSERT OR IGNORE INTO match_histories (account_id, ended_at, record_id)
SELECT accounts.id, match_records.ended_at, match_records.id FROM match_records
JOIN accounts ON accounts.id IN (SELECT value FROM json_each(?2))
WHERE match_records.id = ?1`;

export async function keepMatchRecord(
  db: D1Database,
  roomId: string,
  record: MatchRecord,
): Promise<ReadonlyArray<D1PreparedStatement>> {
  if (!record.players.some(({ result }) => result === "won")) {
    return [];
  }
  const { startedAt, endedAt, players } = record;
  const id = await matchRecordIdOf(roomId, startedAt);
  const accounts = players.map(({ account }) => account);
  return [
    db.prepare(KEEP_RECORD).bind(roomId, id, endedAt, JSON.stringify(record)),
    db.prepare(KEEP_HISTORIES).bind(id, JSON.stringify(accounts)),
  ];
}
