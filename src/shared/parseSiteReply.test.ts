import { describe, expect, it } from "vitest";
import { parseSiteReply } from "./parseSiteReply";
import { PROTOCOL_VERSION } from "./PROTOCOL_VERSION";

const ICON = { picture: "owl", color: "#ffffff", background: "#1a1a1a" };

const ANN = { account: "account-of-ann", username: "Ann", icon: ICON };

const RESULT_OF_ANN = {
  seat: 1,
  result: "won",
  leftInRound: null,
  place: 1,
  victoryPoints: 3,
  endPoints: {
    leader: 1,
    settlements: 1,
    villages: 0,
    cities: 0,
    domestications: 0,
    upgrades: 0,
    influence: 0,
    strength: 0,
  },
  age: 2,
  settlements: { settlement: 1, village: 0, city: 0 },
  completeCards: 4,
};

const HISTORY = {
  player: ANN,
  entries: [
    {
      recordId: "record",
      endedAt: 9,
      result: "won",
      place: 1,
      totalPoints: 5,
      winners: [
        { player: ANN, totalPoints: 5 },
        { player: null, totalPoints: 5 },
      ],
      playerCount: 2,
      rounds: 7,
    },
  ],
  moreAfter: { endedAt: 9, recordId: "record" },
};

const RECORD = {
  recordId: "record",
  startedAt: 1,
  endedAt: 9,
  playedMs: 5,
  rounds: 7,
  players: [
    { ...RESULT_OF_ANN, player: ANN, totalPoints: 5 },
    { ...RESULT_OF_ANN, seat: 2, player: null, totalPoints: 5 },
  ],
};

const WAITING_VIEW = {
  account: ANN.account,
  username: "Ann",
  icon: ICON,
  isRegistered: false,
  email: null,
  room: {
    code: "ABCDEF",
    size: 2,
    isPublic: false,
    state: "waiting",
    players: [
      { chatId: null, ...ANN, isYou: true, isOwner: true, hasAccepted: false },
      {
        chatId: null,
        account: null,
        username: "Bob",
        icon: ICON,
        isYou: false,
        isOwner: false,
        hasAccepted: true,
      },
    ],
    matchPlayers: [],
    startQuestionEndsAt: 20_000,
    rematchQuestionEndsAt: null,
    closeVote: { calledBy: "Ann", askedCount: 2, yesCount: 1, endsAt: 60_000, mustAnswer: false },
    calledCloseVoteInRound: 4,
    recordId: null,
    isHeldBack: false,
    serverTime: 0,
  },
  savedGames: [
    {
      code: "GHJKMN",
      round: 7,
      victoryPoints: 12,
      closedAt: 1_000,
      players: [
        { ...ANN, hasLeft: false, isWaiting: true },
        { account: null, username: "Bob", icon: ICON, hasLeft: true, isWaiting: false },
      ],
    },
  ],
};

function parse(message: unknown): ReturnType<typeof parseSiteReply> {
  return parseSiteReply(JSON.stringify(message));
}

describe("parseSiteReply", () => {
  it("reads a new guest, a login, a site view, a visitor view, a logout, a confirmed address, a requested reset, a match history, a match record and a rejection", () => {
    const replies = [
      {
        type: "guest_made",
        protocolVersion: PROTOCOL_VERSION,
        token: "token-of-ann",
        view: { ...WAITING_VIEW, room: null },
      },
      {
        type: "logged_in",
        protocolVersion: PROTOCOL_VERSION,
        token: "token-of-ann",
        view: {
          ...WAITING_VIEW,
          isRegistered: true,
          email: { address: "ann@example.com", isConfirmed: true, pending: null },
        },
      },
      { type: "site_view", protocolVersion: PROTOCOL_VERSION, view: WAITING_VIEW },
      {
        type: "visitor_view",
        protocolVersion: PROTOCOL_VERSION,
        suggestedUsername: "Swift River Hunter",
      },
      { type: "logged_out", protocolVersion: PROTOCOL_VERSION },
      { type: "email_confirmed", protocolVersion: PROTOCOL_VERSION },
      { type: "reset_requested", protocolVersion: PROTOCOL_VERSION },
      { type: "match_history", protocolVersion: PROTOCOL_VERSION, history: HISTORY },
      { type: "match_record", protocolVersion: PROTOCOL_VERSION, record: RECORD },
      { type: "rejected", protocolVersion: PROTOCOL_VERSION, actionId: null, reason: "room_full" },
    ];
    expect(replies.map(parse)).toEqual(replies.map((value) => ({ ok: true, value })));
  });

  it("reports a reply of another protocol version as wrong_protocol_version", () => {
    expect(
      parse({ type: "site_view", protocolVersion: PROTOCOL_VERSION + 1, view: WAITING_VIEW }),
    ).toEqual({ ok: false, error: "wrong_protocol_version" });
  });

  it("rejects a room in an unknown state as malformed", () => {
    const view = { ...WAITING_VIEW, room: { ...WAITING_VIEW.room, state: "closed" } };
    expect(parse({ type: "site_view", protocolVersion: PROTOCOL_VERSION, view })).toEqual({
      ok: false,
      error: "malformed_message",
    });
  });
});
