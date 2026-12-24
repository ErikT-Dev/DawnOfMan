import { isContinuing } from "./isContinuing";
import type { RoomPlace } from "./RoomPlace";
import type { StoredRoom } from "./StoredRoom";

export function chatPlacesOf(room: StoredRoom): ReadonlyArray<RoomPlace> {
  const { players, matchPlayers } = room;
  return isContinuing(room) && matchPlayers !== null
    ? matchPlayers.map((place) => players.find(({ account }) => account === place.account) ?? place)
    : players;
}
