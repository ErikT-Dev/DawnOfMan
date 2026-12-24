import type { RoomPlayerView } from "../../shared/RoomPlayerView";
import { siteViewOf } from "./siteViewOf";

export function chatPlayersNamed(names: ReadonlyArray<string>): ReadonlyArray<RoomPlayerView> {
  return siteViewOf("Ann", { players: names, hasChatIds: true }).room?.players ?? [];
}
