import { describe, expect, it } from "vitest";
import { parseSiteReply } from "./parseSiteReply";
import { PROTOCOL_VERSION } from "./PROTOCOL_VERSION";

const ICON = { picture: "owl", color: "#ffffff", background: "#1a1a1a" };

const WAITING_VIEW = {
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
      { chatId: null, username: "Ann", icon: ICON, isYou: true, isOwner: true, hasAccepted: false },
      {
        chatId: null,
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
    serverTime: 0,
  },
  savedGames: [
    {
      code: "GHJKMN",
      round: 7,
      victoryPoints: 12,
      closedAt: 1_000,
      players: [
        { username: "Ann", icon: ICON, hasLeft: false, isWaiting: true },
        { username: "Bob", icon: ICON, hasLeft: true, isWaiting: false },
      ],
    },
  ],
};

function parse(message: unknown): ReturnType<typeof parseSiteReply> {
  return parseSiteReply(JSON.stringify(message));
}

describe("parseSiteReply", () => {
  it("reads a new guest, a login, a site view, a visitor view, a logout, a confirmed address, a requested reset and a rejection", () => {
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
