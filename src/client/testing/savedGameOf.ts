import type { SavedGameView } from "../../shared/SavedGameView";
import { accountIdFor } from "../../shared/testing/accountIdFor";
import { siteViewOf } from "./siteViewOf";

type GameOfNames = Partial<Omit<SavedGameView, "players">> & {
  readonly players?: ReadonlyArray<string>;
  readonly left?: ReadonlyArray<string>;
  readonly waiting?: ReadonlyArray<string>;
};

export function savedGameOf({
  players = ["Ann", "Bob"],
  left = [],
  waiting = [],
  ...game
}: GameOfNames = {}): SavedGameView {
  return {
    code: "ABCDEF",
    round: 7,
    victoryPoints: 12,
    closedAt: new Date(2026, 11, 22, 21, 40).getTime(),
    ...game,
    players: players.map((username) => ({
      account: accountIdFor(username),
      username,
      icon: siteViewOf(username, null).icon,
      hasLeft: left.includes(username),
      isWaiting: waiting.includes(username),
    })),
  };
}
