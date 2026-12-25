import * as v from "valibot";
import { IS_WAITING_OR_RUNNING } from "./IS_WAITING_OR_RUNNING";

const ROOMS_PER_STEP = 20;

const FIND_OPEN_ROOMS = `SELECT id FROM rooms WHERE ${IS_WAITING_OR_RUNNING} ORDER BY random() LIMIT ?1`;

const OPEN_ROOMS_SCHEMA = v.array(v.object({ id: v.string() }));

export async function closeOpenRooms(env: Env): Promise<void> {
  const { results } = await env.DB.prepare(FIND_OPEN_ROOMS).bind(ROOMS_PER_STEP).all();
  for (const { id } of v.parse(OPEN_ROOMS_SCHEMA, results)) {
    try {
      await env.ROOMS.getByName(id).closeForMaintenance(id);
    } catch (error) {
      console.error("A room did not close for maintenance.", error);
    }
  }
}
