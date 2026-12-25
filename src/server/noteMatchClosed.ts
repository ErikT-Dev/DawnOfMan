import type { ClosedMatch } from "./ClosedMatch";
import type { DayActions } from "./DayActions";
import { FREE_PLAYERS_IN_ROOM } from "./FREE_PLAYERS_IN_ROOM";
import { noteDayActions } from "./noteDayActions";
import { NOTE_MATCH_POINTS } from "./NOTE_MATCH_POINTS";
import { refreshFreedPlayers } from "./refreshFreedPlayers";

const SAVE_ROOM = `UPDATE rooms SET state = 'saved', closed_at = ?2, round = ?3,
match_players = coalesce(match_players, players), players = '[]', accepted = '[]'
WHERE id = ?1 AND state = 'running'`;

export async function noteMatchClosed(
  env: Env,
  roomId: string,
  { closedAt, round, points }: ClosedMatch,
  dayActions: DayActions,
): Promise<void> {
  const [freed] = await env.DB.batch([
    env.DB.prepare(FREE_PLAYERS_IN_ROOM).bind(roomId),
    env.DB.prepare(NOTE_MATCH_POINTS).bind(roomId, JSON.stringify(points)),
    env.DB.prepare(SAVE_ROOM).bind(roomId, closedAt, round),
    ...noteDayActions(env.DB, roomId, dayActions),
  ]);
  await refreshFreedPlayers(env, freed);
}
