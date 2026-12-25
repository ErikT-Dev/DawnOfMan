import type { AccountId } from "../shared/AccountId";
import type { AccountSet } from "./AccountSet";
import type { ClosedMatch } from "./ClosedMatch";
import { COUNT_STILL_PLAYING } from "./COUNT_STILL_PLAYING";
import type { DayActions } from "./DayActions";
import { IS_STILL_PLAYABLE } from "./IS_STILL_PLAYABLE";
import { leaveUnlessPlaying } from "./leaveUnlessPlaying";
import { noteDayActions } from "./noteDayActions";
import { NOTE_MATCH_POINTS } from "./NOTE_MATCH_POINTS";
import { refreshFreedPlayers } from "./refreshFreedPlayers";

const KEEP_MATCH_PLAYERS = `UPDATE rooms SET match_players = players
WHERE id = ?1 AND state = 'running' AND match_players IS NULL`;

const FORGET_LEAVERS = `DELETE FROM unfinished_matches
WHERE room_id = ?1 AND account_id IN (SELECT value FROM json_each(?2))`;

const WAITING_LEAVERS = `SELECT accounts.id FROM accounts
JOIN rooms AS waiting_room ON waiting_room.id = accounts.room_id
WHERE waiting_room.id = ?1 ->> 'room' AND waiting_room.state IN ('waiting', 'saved')
AND accounts.id IN (SELECT value FROM json_each(?1, '$.accounts'))`;

const SHRINK_WAITING_ROOM = `UPDATE rooms SET size = (${COUNT_STILL_PLAYING})
WHERE id = ?1 AND state = 'waiting' AND closed_at IS NOT NULL AND ${IS_STILL_PLAYABLE}`;

const NOTE_ROUND = "UPDATE rooms SET round = ?2 WHERE id = ?1 AND closed_at IS NOT NULL";

const PLAYERS_OF_MATCH = `SELECT place.value ->> 'account' AS id
FROM rooms, json_each(coalesce(rooms.match_players, rooms.players)) AS place WHERE rooms.id = ?1`;

type Leavers = {
  readonly roomId: string;
  readonly accounts: ReadonlyArray<AccountId>;
  readonly closed: ClosedMatch | null;
  readonly dayActions: DayActions;
};

function waitingLeavers({ roomId: room, accounts }: Leavers): AccountSet {
  return { query: WAITING_LEAVERS, value: JSON.stringify({ room, accounts }) };
}

function noteClosedMatch(db: D1Database, { roomId, closed }: Leavers): D1PreparedStatement[] {
  return closed === null
    ? []
    : [
        db.prepare(NOTE_ROUND).bind(roomId, closed.round),
        db.prepare(NOTE_MATCH_POINTS).bind(roomId, JSON.stringify(closed.points)),
      ];
}

export async function noteMatchLeavers(env: Env, leavers: Leavers): Promise<void> {
  const { roomId, accounts } = leavers;
  const db = env.DB;
  const [players] = await db.batch([
    db.prepare(PLAYERS_OF_MATCH).bind(roomId),
    db.prepare(KEEP_MATCH_PLAYERS).bind(roomId),
    db.prepare(FORGET_LEAVERS).bind(roomId, JSON.stringify(accounts)),
    ...leaveUnlessPlaying(db, waitingLeavers(leavers)),
    db.prepare(SHRINK_WAITING_ROOM).bind(roomId),
    ...noteClosedMatch(db, leavers),
    ...noteDayActions(db, roomId, leavers.dayActions),
  ]);
  await refreshFreedPlayers(env, players);
}
