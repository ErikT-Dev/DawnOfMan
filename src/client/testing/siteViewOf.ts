import type { PlayerIcon } from "../../shared/PlayerIcon";
import type { RoomView } from "../../shared/RoomView";
import type { SiteView } from "../../shared/SiteView";
import { accountIdFor } from "../../shared/testing/accountIdFor";

const ICON: PlayerIcon = { picture: "owl", color: "#ffffff", background: "#1a1a1a" };

type RoomOfNames = Partial<Omit<RoomView, "players">> & {
  readonly players?: ReadonlyArray<string>;
  readonly accepted?: ReadonlyArray<string>;
  readonly hasChatIds?: boolean;
};

function isInMatch({ state = "waiting" }: RoomOfNames): boolean {
  return state !== "waiting";
}

export function siteViewOf(username: string, room: RoomOfNames | null): SiteView {
  const { players = ["Ann"], accepted = [], hasChatIds = false, ...rest } = room ?? {};
  return {
    account: accountIdFor(username),
    username,
    icon: ICON,
    isRegistered: false,
    email: null,
    savedGames: [],
    room:
      room === null
        ? null
        : {
            code: "ABCDEF",
            size: 2,
            isPublic: false,
            state: "waiting",
            startQuestionEndsAt: null,
            rematchQuestionEndsAt: null,
            closeVote: null,
            calledCloseVoteInRound: null,
            recordId: null,
            isHeldBack: false,
            serverTime: 0,
            matchPlayers: isInMatch(rest)
              ? players.map((name) => ({ account: accountIdFor(name), username: name, icon: ICON }))
              : [],
            ...rest,
            players: players.map((name, place) => ({
              chatId: hasChatIds ? place + 1 : null,
              account: accountIdFor(name),
              username: name,
              icon: ICON,
              isYou: name === username,
              isOwner: place === 0,
              hasAccepted: accepted.includes(name),
            })),
          },
  };
}
