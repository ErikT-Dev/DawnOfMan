import type { RoomState } from "../../shared/RoomState";
import type { RoomView } from "../../shared/RoomView";
import { accountIdFor } from "../../shared/testing/accountIdFor";

export function sampleRoom(state: RoomState): RoomView {
  return {
    code: "ABC234",
    size: 2,
    isPublic: false,
    state,
    players: [
      {
        chatId: 1,
        account: accountIdFor("Ann"),
        username: "Ann",
        icon: { picture: "owl", color: "#ffffff", background: "#1a1a1a" },
        isYou: true,
        isOwner: state === "waiting",
        hasAccepted: false,
      },
    ],
    matchPlayers: [],
    startQuestionEndsAt: null,
    rematchQuestionEndsAt: null,
    closeVote: null,
    calledCloseVoteInRound: null,
    recordId: null,
    isHeldBack: false,
    serverTime: 0,
  };
}
