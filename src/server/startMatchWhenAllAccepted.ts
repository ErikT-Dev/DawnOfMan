import { findRoom } from "./findRoom";
import { isAskingToStart } from "./isAskingToStart";
import { refreshPlayersOnline } from "./refreshPlayersOnline";
import type { RoomPlace } from "./RoomPlace";
import type { RoomSeat } from "./RoomSeat";

const MARK_RUNNING = `UPDATE rooms SET state = 'running', players = ?1, accepted = '[]'
WHERE id = ?2 AND state = 'waiting'`;

function inSeatOrder(
  players: ReadonlyArray<RoomPlace>,
  seats: ReadonlyArray<RoomSeat>,
): ReadonlyArray<RoomPlace> {
  return seats.flatMap(({ account }) => players.filter((player) => player.account === account));
}

export async function startMatchWhenAllAccepted(env: Env, roomId: string): Promise<void> {
  const room = await findRoom(env.DB, { id: roomId });
  if (room === null || !isAskingToStart(room)) {
    return;
  }
  const accounts = room.players.map(({ account }) => account);
  if (!accounts.every((account) => room.accepted.includes(account))) {
    return;
  }
  const seats = await env.ROOMS.getByName(room.id).startMatch(accounts);
  await env.DB.prepare(MARK_RUNNING)
    .bind(JSON.stringify(inSeatOrder(room.players, seats)), room.id)
    .run();
  await refreshPlayersOnline(env, accounts);
}
