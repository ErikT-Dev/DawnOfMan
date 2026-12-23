import * as v from "valibot";
import { refreshRoom } from "./refreshRoom";

const ROOMS_PER_RUN = 200;

const FIND_WAITING_ROOMS =
  "SELECT id FROM rooms WHERE state = 'waiting' ORDER BY created_at LIMIT ?1";

const WAITING_ROOMS_SCHEMA = v.array(v.object({ id: v.string() }));

export async function refreshWaitingRooms(env: Env): Promise<void> {
  const { results } = await env.DB.prepare(FIND_WAITING_ROOMS).bind(ROOMS_PER_RUN).all();
  for (const { id } of v.parse(WAITING_ROOMS_SCHEMA, results)) {
    await refreshRoom(env, id);
  }
}
