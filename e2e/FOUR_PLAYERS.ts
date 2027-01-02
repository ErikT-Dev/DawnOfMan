import type { RoomPlayerView } from "../src/shared/RoomPlayerView";
import { accountIdFor } from "../src/shared/testing/accountIdFor";

const ICON = { picture: "owl", color: "#ffffff", background: "#1a1a1a" } as const;
const PLAYERS: ReadonlyArray<RoomPlayerView> = [
  "Wwwwwwwwwwwwwwwwwwww",
  "Mmmmmmmmmmmmmmmmmmmm",
  "Cat",
  "Dan",
].map((username, place) => ({
  chatId: null,
  account: accountIdFor(username),
  username,
  icon: ICON,
  isYou: place === 0,
  isOwner: false,
  hasAccepted: false,
}));

export const FOUR_PLAYERS = { players: PLAYERS, matchPlayers: PLAYERS };
