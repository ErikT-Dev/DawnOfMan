import { COUNT_SITE_MATCHES_TODAY } from "./COUNT_SITE_MATCHES_TODAY";
import { siteMatchesPerDayOf } from "./siteMatchesPerDayOf";

const MAY_START = `(is_test = 1 OR (${COUNT_SITE_MATCHES_TODAY}) < ?3)`;

const OPEN_START_QUESTION = `UPDATE rooms SET
asked_at = CASE WHEN ${MAY_START} THEN ?2 END, held_back = NOT ${MAY_START}
WHERE id = ?1 AND state = 'waiting' AND asked_at IS NULL AND json_array_length(players) = size`;

export async function openStartQuestion(env: Env, roomId: string, now: number): Promise<void> {
  await env.DB.prepare(OPEN_START_QUESTION).bind(roomId, now, siteMatchesPerDayOf(env)).run();
}
