import type { PublicRoomPlayerView } from "../shared/PublicRoomPlayerView";
import { isBot } from "./isBot";
import type { RoomPlace } from "./RoomPlace";

export function publicPlayerOf({ account, username, icon }: RoomPlace): PublicRoomPlayerView {
  return { account: isBot(account) ? null : account, username, icon };
}
