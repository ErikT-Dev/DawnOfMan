import type { ClosedMatch } from "./ClosedMatch";
import { FREE_PLAYERS_IN_ROOM } from "./FREE_PLAYERS_IN_ROOM";
import { refreshFreedPlayers } from "./refreshFreedPlayers";

const NOTE_POINTS = `UPDATE unfinished_matches SET victory_points = (
  SELECT counted.value ->> 'points' FROM json_each(?2) AS counted
  WHERE counted.value ->> 'account' = unfinished_matches.account_id
)
WHERE room_id = ?1 AND account_id IN (SELECT value ->> 'account' FROM json_each(?2))`;

const SAVE_ROOM = `UPDATE rooms SET state = 'saved', closed_at = ?2, round = ?3,
match_players = coalesce(match_players, players), players = '[]', accepted = '[]'
WHERE id = ?1 AND state = 'running'`;

export async function noteMatchClosed(
  env: Env,
  roomId: string,
  { closedAt, round, points }: ClosedMatch,
): Promise<void> {
  const [freed] = await env.DB.batch([
    env.DB.prepare(FREE_PLAYERS_IN_ROOM).bind(roomId),
    env.DB.prepare(NOTE_POINTS).bind(roomId, JSON.stringify(points)),
    env.DB.prepare(SAVE_ROOM).bind(roomId, closedAt, round),
  ]);
  await refreshFreedPlayers(env, freed);
}
