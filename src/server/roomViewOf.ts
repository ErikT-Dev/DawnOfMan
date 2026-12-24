import type { RoomView } from "../shared/RoomView";
import type { AccountId } from "./AccountId";
import type { RoomPlace } from "./RoomPlace";
import { startQuestionEndsAt } from "./startQuestionEndsAt";
import type { StoredRoom } from "./StoredRoom";

function matchPlayersOf({ state, players, matchPlayers }: StoredRoom): ReadonlyArray<RoomPlace> {
  return state === "running" ? players : (matchPlayers ?? []);
}

export function roomViewOf(room: StoredRoom, viewer: AccountId, now: number): RoomView {
  return {
    code: room.code,
    size: room.size,
    isPublic: room.isPublic,
    state: room.state,
    players: room.players.map(({ account, username, icon }, place) => ({
      username,
      icon,
      isYou: account === viewer,
      isOwner: room.state === "waiting" && place === 0,
      hasAccepted: room.accepted.includes(account),
    })),
    matchPlayers: matchPlayersOf(room).map(({ username, icon }) => ({ username, icon })),
    startQuestionEndsAt: startQuestionEndsAt(room, now),
    serverTime: now,
  };
}
