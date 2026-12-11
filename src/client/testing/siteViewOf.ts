import type { RoomView } from "../../shared/RoomView";
import type { SiteView } from "../../shared/SiteView";

const WAITING_ROOM: RoomView = {
  code: "ABCDEF",
  size: 2,
  isPublic: false,
  state: "waiting",
  players: ["Ann"],
  isAskingToStart: false,
  accepted: [],
};

export function siteViewOf(username: string, room: Partial<RoomView> | null): SiteView {
  return {
    username,
    isRegistered: false,
    room: room === null ? null : { ...WAITING_ROOM, ...room },
  };
}
