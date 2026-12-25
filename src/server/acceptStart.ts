import type { AccountId } from "../shared/AccountId";
import { claimMatchStart } from "./claimMatchStart";
import { findRoom } from "./findRoom";
import { finishStart } from "./finishStart";
import { IS_MATCH_START_NOTED } from "./IS_MATCH_START_NOTED";
import { START_QUESTION_LASTS_MS } from "./START_QUESTION_LASTS_MS";

const CAN_ACCEPT = `rooms.id = ?1 AND rooms.state = 'waiting'
AND rooms.asked_at + ${String(START_QUESTION_LASTS_MS)} > ?2
AND EXISTS (SELECT 1 FROM json_each(rooms.players) AS place WHERE place.value ->> 'account' = ?4)
AND NOT EXISTS (SELECT 1 FROM json_each(rooms.accepted) AS acceptance WHERE acceptance.value = ?4)`;

const IS_LAST_TO_ACCEPT = "json_array_length(accepted) + 1 = json_array_length(players)";

const ACCEPT_START = `UPDATE rooms SET
accepted = CASE WHEN ${IS_LAST_TO_ACCEPT} AND NOT ${IS_MATCH_START_NOTED} THEN '[]'
  ELSE json_insert(accepted, '$[#]', ?4) END,
state = CASE WHEN ${IS_LAST_TO_ACCEPT} AND ${IS_MATCH_START_NOTED} THEN 'running' ELSE state END,
asked_at = CASE WHEN ${IS_LAST_TO_ACCEPT} THEN NULL ELSE asked_at END,
held_back = ${IS_LAST_TO_ACCEPT} AND NOT ${IS_MATCH_START_NOTED}
WHERE ${CAN_ACCEPT}`;

export async function acceptStart(
  env: Env,
  account: AccountId,
  roomId: string,
  now: number,
): Promise<boolean> {
  const isAccepted = await claimMatchStart(env, {
    roomId,
    now,
    claimedBy: account,
    isStarting: `${CAN_ACCEPT} AND ${IS_LAST_TO_ACCEPT}`,
    claim: ACCEPT_START,
  });
  const room = await findRoom(env.DB, { id: roomId });
  if (room === null) {
    return false;
  }
  await finishStart(env, room);
  return isAccepted || room.accepted.includes(account);
}
