import type { AccountId } from "../shared/AccountId";
import { isContinuing } from "./isContinuing";
import type { RoomPlace } from "./RoomPlace";
import type { StoredRoom } from "./StoredRoom";

export function chatPlacesOf(
  room: StoredRoom,
  leavers: ReadonlyArray<AccountId>,
): ReadonlyArray<RoomPlace> {
  const { players, matchPlayers } = room;
  return isContinuing(room) && matchPlayers !== null
    ? matchPlayers
        .filter(({ account }) => !leavers.includes(account))
        .map((place) => players.find(({ account }) => account === place.account) ?? place)
    : players;
}
