import type { AccountId } from "./AccountId";
import { findRoom } from "./findRoom";
import { finishStart } from "./finishStart";
import { START_QUESTION_LASTS_MS } from "./START_QUESTION_LASTS_MS";

const IS_LAST_TO_ACCEPT = "json_array_length(accepted) + 1 = json_array_length(players)";

const ACCEPT_START = `UPDATE rooms SET accepted = json_insert(accepted, '$[#]', ?2),
state = CASE WHEN ${IS_LAST_TO_ACCEPT} THEN 'running' ELSE state END,
asked_at = CASE WHEN ${IS_LAST_TO_ACCEPT} THEN NULL ELSE asked_at END
WHERE id = ?1 AND state = 'waiting' AND asked_at > ?3
AND EXISTS (SELECT 1 FROM json_each(rooms.players) AS place WHERE place.value ->> 'account' = ?2)
AND NOT EXISTS (SELECT 1 FROM json_each(rooms.accepted) AS acceptance WHERE acceptance.value = ?2)`;

const NOTE_UNFINISHED_MATCH = `INSERT OR IGNORE INTO unfinished_matches (account_id, room_id)
SELECT place.value ->> 'account', rooms.id FROM rooms, json_each(rooms.players) AS place
WHERE rooms.id = ?1 AND rooms.state = 'running' AND rooms.accepted <> '[]' AND rooms.is_test = 0`;

export async function acceptStart(
  env: Env,
  account: AccountId,
  roomId: string,
  now: number,
): Promise<boolean> {
  const [accepted] = await env.DB.batch([
    env.DB.prepare(ACCEPT_START).bind(roomId, account, now - START_QUESTION_LASTS_MS),
    env.DB.prepare(NOTE_UNFINISHED_MATCH).bind(roomId),
  ]);
  const room = await findRoom(env.DB, { id: roomId });
  if (room === null) {
    return false;
  }
  await finishStart(env, room);
  return (accepted?.meta.changes ?? 0) > 0 || room.accepted.includes(account);
}
