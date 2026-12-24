import type { RoomPlayerView } from "../shared/RoomPlayerView";

export function ownChatIdIn(players: ReadonlyArray<RoomPlayerView>): number | null {
  return players.find(({ isYou }) => isYou)?.chatId ?? null;
}
