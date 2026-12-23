import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "./ACCOUNT_ID_SCHEMA";
import { refreshPlayersOnline } from "./refreshPlayersOnline";

const FREE_PLAYERS = `UPDATE accounts SET room_id = NULL
WHERE room_id = ?1
AND id IN (SELECT place.value ->> 'account' FROM rooms, json_each(rooms.players) AS place
WHERE rooms.id = ?1)
RETURNING id`;

const FORGET_UNFINISHED = `DELETE FROM unfinished_matches WHERE room_id = ?1
AND account_id IN (SELECT place.value ->> 'account' FROM rooms, json_each(rooms.players) AS place
WHERE rooms.id = ?1)`;

const DELETE_ROOM = "DELETE FROM rooms WHERE id = ?1";

const FREED_PLAYERS_SCHEMA = v.array(v.object({ id: ACCOUNT_ID_SCHEMA }));

export async function freeClosedRoom(env: Env, roomId: string): Promise<void> {
  const [freed] = await env.DB.batch([
    env.DB.prepare(FREE_PLAYERS).bind(roomId),
    env.DB.prepare(FORGET_UNFINISHED).bind(roomId),
    env.DB.prepare(DELETE_ROOM).bind(roomId),
  ]);
  const players = v.parse(FREED_PLAYERS_SCHEMA, freed?.results ?? []);
  await refreshPlayersOnline(
    env,
    players.map(({ id }) => id),
  );
}
