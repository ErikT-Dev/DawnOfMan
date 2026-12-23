import type { PlayerIcon } from "../../shared/PlayerIcon";
import type { RoomView } from "../../shared/RoomView";
import type { SiteView } from "../../shared/SiteView";

const ICON: PlayerIcon = { picture: "owl", color: "#ffffff", background: "#1a1a1a" };

type RoomOfNames = Partial<Omit<RoomView, "players">> & {
  readonly players?: ReadonlyArray<string>;
  readonly accepted?: ReadonlyArray<string>;
};

export function siteViewOf(username: string, room: RoomOfNames | null): SiteView {
  const { players = ["Ann"], accepted = [], ...rest } = room ?? {};
  return {
    username,
    icon: ICON,
    isRegistered: false,
    email: null,
    room:
      room === null
        ? null
        : {
            code: "ABCDEF",
            size: 2,
            isPublic: false,
            state: "waiting",
            isAskingToStart: false,
            ...rest,
            players: players.map((name) => ({
              username: name,
              icon: ICON,
              isYou: name === username,
              hasAccepted: accepted.includes(name),
            })),
          },
  };
}
