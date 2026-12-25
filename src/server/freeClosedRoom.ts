import { FORGET_UNFINISHED_MATCH } from "./FORGET_UNFINISHED_MATCH";
import { FREE_PLAYERS_IN_ROOM } from "./FREE_PLAYERS_IN_ROOM";
import { refreshFreedPlayers } from "./refreshFreedPlayers";

const DELETE_ROOM = "DELETE FROM rooms WHERE id = ?1";

export async function freeClosedRoom(env: Env, roomId: string): Promise<void> {
  const [freed, forgotten] = await env.DB.batch([
    env.DB.prepare(FREE_PLAYERS_IN_ROOM).bind(roomId),
    env.DB.prepare(FORGET_UNFINISHED_MATCH).bind(roomId),
    env.DB.prepare(DELETE_ROOM).bind(roomId),
  ]);
  await refreshFreedPlayers(env, freed, forgotten);
}
