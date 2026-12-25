import * as v from "valibot";
import { SAVED_GAME_LASTS_MS } from "./SAVED_GAME_LASTS_MS";

const SAVED_GAMES_PER_RUN = 100;

const FIND_EXPIRED_SAVED_GAMES = `SELECT id FROM rooms
WHERE state = 'saved' AND closed_at <= ?1 ORDER BY closed_at LIMIT ?2`;

const EXPIRED_SAVED_GAMES_SCHEMA = v.array(v.object({ id: v.string() }));

export async function deleteExpiredSavedGames(env: Env, now: number): Promise<void> {
  const { results } = await env.DB.prepare(FIND_EXPIRED_SAVED_GAMES)
    .bind(now - SAVED_GAME_LASTS_MS, SAVED_GAMES_PER_RUN)
    .all();
  for (const { id } of v.parse(EXPIRED_SAVED_GAMES_SCHEMA, results)) {
    try {
      await env.ROOMS.getByName(id).deleteIfExpired();
    } catch (error) {
      console.error("An expired saved game was not deleted.", error);
    }
  }
}
