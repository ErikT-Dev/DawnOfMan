import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import type { AccountSet } from "./AccountSet";

const MATCHES_PER_RUN = 100;

const MATCHES_TO_LEAVE_SCHEMA = v.array(
  v.object({
    roomId: v.string(),
    leavers: v.pipe(v.string(), v.parseJson(), v.array(ACCOUNT_ID_SCHEMA)),
  }),
);

export async function leaveEveryMatch(env: Env, { query, value }: AccountSet): Promise<void> {
  const findMatches = `SELECT room_id AS roomId, json_group_array(account_id) AS leavers
FROM unfinished_matches WHERE account_id IN (${query})
GROUP BY room_id LIMIT ${String(MATCHES_PER_RUN)}`;
  const { results } = await env.DB.prepare(findMatches).bind(value).all();
  for (const { roomId, leavers } of v.parse(MATCHES_TO_LEAVE_SCHEMA, results)) {
    try {
      await env.ROOMS.getByName(roomId).leaveMatch(leavers);
    } catch (error) {
      console.error("A match was not left.", error);
    }
  }
}
