import type { PublicRoomPlayerView } from "../shared/PublicRoomPlayerView";
import type { RoomView } from "../shared/RoomView";

function isSamePlayer(one: PublicRoomPlayerView, other: PublicRoomPlayerView): boolean {
  return (
    one.username === other.username &&
    one.icon.picture === other.icon.picture &&
    one.icon.color === other.icon.color &&
    one.icon.background === other.icon.background
  );
}

export function playersWhoLeft({
  players,
  matchPlayers,
}: Pick<RoomView, "players" | "matchPlayers">): ReadonlyArray<PublicRoomPlayerView> {
  return matchPlayers.filter((player, index) => {
    const placesBefore = matchPlayers
      .slice(0, index)
      .filter((other) => isSamePlayer(player, other));
    const placesInRoom = players.filter((other) => isSamePlayer(player, other));
    return placesBefore.length >= placesInRoom.length;
  });
}
