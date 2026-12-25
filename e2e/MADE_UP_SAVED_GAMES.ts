import type { SavedGameView } from "../src/shared/SavedGameView";
import { accountIdFor } from "../src/shared/testing/accountIdFor";

const WIDEST_NAMES = ["A", "B", "C", "D"].map((last) => `${"W".repeat(19)}${last}`);
const LONG_NAMES = ["Swift River Hunter 1", "Nimble Moss Runner 2", "Kind Meadow Elder 34"];
const ICONS = [
  { picture: "owl", color: "#ffffff", background: "#7a2f1d" },
  { picture: "bison", color: "#f0dcb0", background: "#2b5d8c" },
  { picture: "wolf-head", color: "#1c1712", background: "#8fbf5a" },
  { picture: "owl", color: "#1c1712", background: "#e2c34a" },
] as const;

function savedGame(
  names: ReadonlyArray<string>,
  game: Pick<SavedGameView, "code" | "round" | "victoryPoints">,
  { left = 0, waiting = 0 }: { readonly left?: number; readonly waiting?: number } = {},
): SavedGameView {
  return {
    ...game,
    closedAt: new Date(2026, 10, 28, 22, 45).getTime(),
    players: ICONS.slice(0, names.length).map((icon, place) => ({
      account: accountIdFor(names[place] ?? ""),
      username: names[place] ?? "",
      icon,
      hasLeft: place > names.length - 1 - left,
      isWaiting: place > 0 && place <= waiting,
    })),
  };
}

export const MADE_UP_SAVED_GAMES: ReadonlyArray<SavedGameView> = [
  savedGame(WIDEST_NAMES, { code: "WWWWWW", round: 24, victoryPoints: 138 }, { waiting: 3 }),
  savedGame(LONG_NAMES, { code: "GHJKMN", round: 12, victoryPoints: 41 }, { left: 1 }),
  savedGame(LONG_NAMES.slice(0, 2), { code: "PQRSTV", round: 1, victoryPoints: 0 }),
];
