import { env } from "cloudflare:workers";

export async function savedRoomRow(id: string): Promise<Record<string, unknown> | null> {
  return env.DB.prepare(
    `SELECT state, size, json_array_length(players) AS players,
json_array_length(match_players) AS matchPlayers, closed_at AS closedAt,
(SELECT count(*) FROM accounts WHERE room_id = rooms.id) AS inRoom FROM rooms WHERE id = ?`,
  )
    .bind(id)
    .first();
}
