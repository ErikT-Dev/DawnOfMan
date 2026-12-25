import { readDayActions } from "./readDayActions";
import { refreshPlayersOnline } from "./refreshPlayersOnline";
import type { RoomPlace } from "./RoomPlace";
import type { RoomSeat } from "./RoomSeat";
import type { StartMatch } from "./StartMatch";
import type { StoredRoom } from "./StoredRoom";

const SEAT_PLAYERS = `UPDATE rooms SET players = ?1, accepted = '[]', closed_at = NULL,
match_players = coalesce(match_players, ?1)
WHERE id = ?2 AND state = 'running' AND accepted <> '[]'`;

function inSeatOrder(
  players: ReadonlyArray<RoomPlace>,
  seats: ReadonlyArray<RoomSeat>,
): ReadonlyArray<RoomPlace> {
  return seats.flatMap(({ account }) => players.filter((player) => player.account === account));
}

export async function finishStart(
  env: Env,
  room: StoredRoom,
  startMatch: StartMatch = async (accounts, dayActions) =>
    env.ROOMS.getByName(room.id).startMatch(accounts, dayActions),
): Promise<void> {
  if (room.state !== "running" || room.accepted.length === 0) {
    return;
  }
  const accounts = room.players.map(({ account }) => account);
  const seats = await startMatch(accounts, await readDayActions(env.DB, accounts, Date.now()));
  await env.DB.prepare(SEAT_PLAYERS)
    .bind(JSON.stringify(inSeatOrder(room.players, seats)), room.id)
    .run();
  await refreshPlayersOnline(env, accounts);
}
