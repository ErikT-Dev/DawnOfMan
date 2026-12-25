import type { HistoryPlayerView } from "../../shared/HistoryPlayerView";
import type { MatchRecordView } from "../../shared/MatchRecordView";
import type { RecordedPlayerView } from "../../shared/RecordedPlayerView";
import { accountIdFor } from "../../shared/testing/accountIdFor";

export function historyPlayer(username: string): HistoryPlayerView {
  return {
    account: accountIdFor(username),
    username,
    icon: { picture: "owl", color: "#ffffff", background: "#1a1a1a" },
  };
}

const WINNER: RecordedPlayerView = {
  seat: 2,
  player: historyPlayer("Bob"),
  result: "won",
  leftInRound: null,
  place: 1,
  totalPoints: 47,
  victoryPoints: 30,
  endPoints: {
    leader: 1,
    settlements: 5,
    villages: 4,
    cities: 3,
    domestications: 0,
    upgrades: 0,
    influence: 2,
    strength: 2,
  },
  age: 6,
  settlements: { settlement: 2, village: 2, city: 1 },
  completeCards: 8,
};

export function sampleRecord(recordId: string): MatchRecordView {
  return {
    recordId,
    startedAt: new Date(2026, 11, 20, 19, 5).getTime(),
    endedAt: new Date(2026, 11, 24, 22, 45).getTime(),
    playedMs: 11_580_000,
    rounds: 24,
    players: [
      WINNER,
      { ...WINNER, seat: 1, player: null, result: "left", leftInRound: 9, place: 2 },
    ],
  };
}
