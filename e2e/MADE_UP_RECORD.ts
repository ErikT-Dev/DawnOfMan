import type { HistoryPlayerView } from "../src/shared/HistoryPlayerView";
import type { MatchRecordView } from "../src/shared/MatchRecordView";
import type { RecordedPlayerView } from "../src/shared/RecordedPlayerView";
import { accountIdFor } from "../src/shared/testing/accountIdFor";

const ICONS = [
  { picture: "owl", color: "#ffffff", background: "#7a2f1d" },
  { picture: "bison", color: "#f0dcb0", background: "#2b5d8c" },
  { picture: "wolf-head", color: "#1c1712", background: "#8fbf5a" },
] as const;

const PLAYERS: ReadonlyArray<HistoryPlayerView> = [
  "WWWWWWWWWWWWWWWWWWWW",
  "Swift River Hunter 1",
  "Bo",
].map((username, place) => ({
  account: accountIdFor(username.replaceAll(" ", "-")),
  username,
  icon: ICONS[place] ?? ICONS[0],
}));

const WINNER: Omit<RecordedPlayerView, "player" | "seat"> = {
  result: "won",
  leftInRound: null,
  place: 1,
  totalPoints: 147,
  victoryPoints: 118,
  endPoints: {
    leader: 1,
    settlements: 6,
    villages: 6,
    cities: 6,
    domestications: 1,
    upgrades: 1,
    influence: 3,
    strength: 5,
  },
  age: 6,
  settlements: { settlement: 1, village: 3, city: 2 },
  completeCards: 11,
};

export const MADE_UP_RECORD: MatchRecordView = {
  recordId: "made-up-0",
  startedAt: new Date(2026, 10, 2, 19, 5).getTime(),
  endedAt: new Date(2026, 11, 24, 22, 45).getTime(),
  playedMs: 45_780_000,
  rounds: 24,
  players: [
    { ...WINNER, seat: 1, player: PLAYERS[0] ?? null },
    { ...WINNER, seat: 3, player: PLAYERS[1] ?? null },
    { ...WINNER, seat: 2, player: PLAYERS[2] ?? null, result: "lost", place: 3, totalPoints: 62 },
    { ...WINNER, seat: 4, player: null, result: "left", leftInRound: 17, place: 4 },
  ],
};
