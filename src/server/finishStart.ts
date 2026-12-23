import { refreshPlayersOnline } from "./refreshPlayersOnline";
import type { RoomPlace } from "./RoomPlace";
import type { RoomSeat } from "./RoomSeat";
import type { StoredRoom } from "./StoredRoom";

const SEAT_PLAYERS = `UPDATE rooms SET players = ?1, accepted = '[]'
WHERE id = ?2 AND state = 'running' AND accepted <> '[]'`;

function inSeatOrder(
  players: ReadonlyArray<RoomPlace>,
  seats: ReadonlyArray<RoomSeat>,
): ReadonlyArray<RoomPlace> {
  return seats.flatMap(({ account }) => players.filter((player) => player.account === account));
}

export async function finishStart(env: Env, room: StoredRoom): Promise<void> {
  if (room.state !== "running" || room.accepted.length === 0) {
    return;
  }
  const accounts = room.players.map(({ account }) => account);
  const seats = await env.ROOMS.getByName(room.id).startMatch(accounts);
  await env.DB.prepare(SEAT_PLAYERS)
    .bind(JSON.stringify(inSeatOrder(room.players, seats)), room.id)
    .run();
  await refreshPlayersOnline(env, accounts);
}
