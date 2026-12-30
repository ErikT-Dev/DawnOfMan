import type { RoomView } from "../shared/RoomView";
import type { AccountId } from "../shared/AccountId";
import { closeVoteViewOf } from "./closeVoteViewOf";
import { isContinuing } from "./isContinuing";
import type { OpenRoom } from "./OpenRoom";
import { publicPlayerOf } from "./publicPlayerOf";
import type { RoomOwnKnowledge } from "./RoomOwnKnowledge";
import type { RoomPlace } from "./RoomPlace";
import { startQuestionEndsAt } from "./startQuestionEndsAt";

const NOTHING_KNOWN: RoomOwnKnowledge = {
  rematch: null,
  closeVote: null,
  calledCloseVoteInRound: null,
  chatPlayers: [],
};

function matchPlayersOf({ state, players, matchPlayers }: OpenRoom): ReadonlyArray<RoomPlace> {
  return matchPlayers ?? (state === "running" ? players : []);
}

export function roomViewOf(
  room: OpenRoom,
  viewer: AccountId,
  now: number,
  { rematch, closeVote, calledCloseVoteInRound, chatPlayers }: RoomOwnKnowledge = NOTHING_KNOWN,
): RoomView {
  const accepted = rematch?.accepted ?? room.accepted;
  return {
    code: room.code,
    size: room.size,
    isPublic: room.isPublic && !isContinuing(room),
    state: room.state,
    players: room.players.map((player, place) => ({
      ...publicPlayerOf(player),
      chatId: chatPlayers.find(({ account }) => account === player.account)?.id ?? null,
      isYou: player.account === viewer,
      isOwner: room.state === "waiting" && !isContinuing(room) && place === 0,
      hasAccepted: accepted.includes(player.account),
    })),
    matchPlayers: matchPlayersOf(room).map(publicPlayerOf),
    startQuestionEndsAt: startQuestionEndsAt(room, now),
    rematchQuestionEndsAt: rematch?.endsAt ?? null,
    closeVote: closeVoteViewOf(closeVote, room, viewer),
    calledCloseVoteInRound,
    recordId: room.recordId,
    isHeldBack: room.isHeldBack,
    serverTime: now,
  };
}
