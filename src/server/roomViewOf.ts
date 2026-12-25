import type { RoomView } from "../shared/RoomView";
import type { AccountId } from "../shared/AccountId";
import { closeVoteViewOf } from "./closeVoteViewOf";
import { isContinuing } from "./isContinuing";
import type { OpenRoom } from "./OpenRoom";
import type { RoomOwnKnowledge } from "./RoomOwnKnowledge";
import type { RoomPlace } from "./RoomPlace";
import { startQuestionEndsAt } from "./startQuestionEndsAt";

const NOTHING_KNOWN: RoomOwnKnowledge = { rematch: null, closeVote: null, chatPlayers: [] };

function matchPlayersOf({ state, players, matchPlayers }: OpenRoom): ReadonlyArray<RoomPlace> {
  return matchPlayers ?? (state === "running" ? players : []);
}

export function roomViewOf(
  room: OpenRoom,
  viewer: AccountId,
  now: number,
  { rematch, closeVote, chatPlayers }: RoomOwnKnowledge = NOTHING_KNOWN,
): RoomView {
  const accepted = rematch?.accepted ?? room.accepted;
  return {
    code: room.code,
    size: room.size,
    isPublic: room.isPublic && !isContinuing(room),
    state: room.state,
    players: room.players.map(({ account, username, icon }, place) => ({
      chatId: chatPlayers.find((player) => player.account === account)?.id ?? null,
      username,
      icon,
      isYou: account === viewer,
      isOwner: room.state === "waiting" && !isContinuing(room) && place === 0,
      hasAccepted: accepted.includes(account),
    })),
    matchPlayers: matchPlayersOf(room).map(({ username, icon }) => ({ username, icon })),
    startQuestionEndsAt: startQuestionEndsAt(room, now),
    rematchQuestionEndsAt: rematch?.endsAt ?? null,
    closeVote: closeVoteViewOf(closeVote, room, viewer),
    serverTime: now,
  };
}
