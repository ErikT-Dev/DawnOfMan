import { accountsIn } from "./accountsIn";
import { claimMatchStart } from "./claimMatchStart";
import { IS_MATCH_START_NOTED } from "./IS_MATCH_START_NOTED";
import type { StoredRoom } from "./StoredRoom";

const CAN_REMATCH = `rooms.id = ?1 AND rooms.state = 'ended' AND ?4 = (
  SELECT json_group_array(place.value ->> 'account' ORDER BY place.key)
  FROM json_each(rooms.players) AS place
)`;

const CLAIM_REMATCH = `UPDATE rooms SET state = 'running', accepted = ?4,
size = json_array_length(players), ended_at = NULL, match_players = NULL, record_id = NULL
WHERE ${CAN_REMATCH} AND ${IS_MATCH_START_NOTED}`;

export async function claimRematch(env: Env, room: StoredRoom, now: number): Promise<boolean> {
  return claimMatchStart(env, {
    roomId: room.id,
    now,
    claimedBy: JSON.stringify(accountsIn(room)),
    isStarting: CAN_REMATCH,
    claim: CLAIM_REMATCH,
  });
}
