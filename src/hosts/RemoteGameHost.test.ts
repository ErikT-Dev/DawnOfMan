import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import type { GameHostEvent } from "../shared/GameHostEvent";
import { DAILY_LIMIT_CODE } from "../shared/DAILY_LIMIT_CODE";
import { LEFT_ROOM_CODE } from "../shared/LEFT_ROOM_CODE";
import { LOGGED_OUT_CODE } from "../shared/LOGGED_OUT_CODE";
import { MATCH_CLOSED_CODE } from "../shared/MATCH_CLOSED_CODE";
import { MATCH_START_LIMIT_CODE } from "../shared/MATCH_START_LIMIT_CODE";
import { OPENED_ELSEWHERE_CODE } from "../shared/OPENED_ELSEWHERE_CODE";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { SESSION_TOKEN_ENTRY } from "../shared/SESSION_TOKEN_ENTRY";
import { START_NOT_ACCEPTED_CODE } from "../shared/START_NOT_ACCEPTED_CODE";
import { TOO_MANY_REJECTIONS_CODE } from "../shared/TOO_MANY_REJECTIONS_CODE";
import { RemoteGameHost } from "./RemoteGameHost";
import { FakeRoomConnections } from "./testing/FakeRoomConnections";
import { GAME_HOST_CONTRACT } from "./testing/GAME_HOST_CONTRACT";
import type { GameHostBench } from "./testing/GameHostBench";
import { sampleView } from "./testing/sampleView";

const ROOM_URL = "wss://dawn.example/api/rooms/ABC234/connect";
const TOKEN = v.parse(SESSION_TOKEN_ENTRY, "token-of-player-one");
const MOVE = { type: "move", from: "0,0", to: "1,0" } as const;

function openHost(): { readonly host: RemoteGameHost; readonly room: FakeRoomConnections } {
  const room = new FakeRoomConnections();
  let count = 0;
  const host = new RemoteGameHost({
    roomUrl: ROOM_URL,
    token: TOKEN,
    openSocket: room.openSocket,
    scheduleRetry: room.scheduleRetry,
    newActionId: () => {
      count += 1;
      return v.parse(ACTION_ID_SCHEMA, `action-${count}`);
    },
  });
  return { host, room };
}

function statusesHeardBy(host: RemoteGameHost): ReadonlyArray<string> {
  const statuses: Array<string> = [];
  host.subscribe((event: GameHostEvent) => {
    if (event.type === "connection") {
      statuses.push(event.status);
    }
  });
  return statuses;
}

function openBench(): GameHostBench {
  const { host, room } = openHost();
  return {
    host,
    connect: () => {
      room.open();
    },
    deliver: (message) => {
      room.deliver(message);
    },
    sentMessages: () => room.sentMessages(),
  };
}

describe("RemoteGameHost keeps the GameHost contract", () => {
  it.each(GAME_HOST_CONTRACT)("$name", ({ check }) => {
    expect.hasAssertions();
    check(openBench());
  });
});

describe("RemoteGameHost", () => {
  it("opens the room connection with the session token as its second protocol", () => {
    const { room } = openHost();
    expect(room.latest().url).toBe(ROOM_URL);
    expect(room.latest().protocols).toEqual(["dawn-of-man", TOKEN]);
  });

  it("sends nothing while the player does nothing", () => {
    const { room } = openHost();
    room.open();
    room.deliver({
      type: "view",
      protocolVersion: PROTOCOL_VERSION,
      serverTime: 0,
      view: sampleView(1),
    });
    expect(room.sentMessages()).toEqual([]);
    expect(room.retries).toEqual([]);
  });

  it("reconnects after a lost connection with growing waits up to 30 seconds", () => {
    const { host, room } = openHost();
    const statuses = statusesHeardBy(host);
    room.open();
    const delays: Array<number> = [];
    for (let attempt = 0; attempt < 7; attempt += 1) {
      room.dropConnection();
      delays.push(room.retries[0]?.delayMs ?? 0);
      room.runRetries();
    }
    expect(delays).toEqual([1_000, 2_000, 4_000, 8_000, 16_000, 30_000, 30_000]);
    expect(room.opened).toHaveLength(8);
    room.open();
    room.dropConnection();
    expect(room.retries[0]?.delayMs).toBe(1_000);
    expect(statuses).toEqual([
      "connecting",
      "connected",
      "reconnecting",
      "connected",
      "reconnecting",
    ]);
  });

  it("resends the actions the room has not answered when it reconnects", () => {
    const { host, room } = openHost();
    room.open();
    const answered = host.sendIntent(MOVE);
    const unanswered = host.sendIntent({ type: "end_turn" });
    room.deliver({ type: "accepted", protocolVersion: PROTOCOL_VERSION, actionId: answered });
    room.dropConnection();
    room.runRetries();
    room.open();
    expect(room.latest().sent.map((text): unknown => JSON.parse(text))).toEqual([
      expect.objectContaining({ type: "end_turn", actionId: unanswered }),
    ]);
  });

  it("sends no unanswered action of an ended match again once a rematch has started", () => {
    const { host, room } = openHost();
    const envelope = { type: "view", protocolVersion: PROTOCOL_VERSION, serverTime: 0 } as const;
    room.open();
    host.sendIntent(MOVE);
    room.deliver({ ...envelope, view: { ...sampleView(9), winners: [1] } });
    room.deliver({ ...envelope, view: sampleView(1) });
    room.dropConnection();
    room.runRetries();
    room.open();
    expect(room.latest().sent).toEqual([]);
  });

  it("stops for good when the page is outdated or closed", () => {
    const outdated = openHost();
    outdated.room.open();
    outdated.room.deliver({
      type: "view",
      protocolVersion: PROTOCOL_VERSION + 1,
      serverTime: 0,
      view: sampleView(1),
    });
    const closed = openHost();
    closed.room.open();
    closed.host.close();
    for (const { host, room } of [outdated, closed]) {
      expect(room.latest().isClosedByClient).toBe(true);
      host.sendIntent(MOVE);
      host.requestResync();
      expect(room.sentMessages()).toEqual([]);
      expect(room.retries).toEqual([]);
    }
  });

  it.each([
    { said: "the login has ended", code: LOGGED_OUT_CODE, status: "logged_out" },
    { said: "the player left it", code: LEFT_ROOM_CODE, status: "left_room" },
    { said: "its match was closed", code: MATCH_CLOSED_CODE, status: "match_closed" },
    {
      said: "the start was not accepted",
      code: START_NOT_ACCEPTED_CODE,
      status: "start_not_accepted",
    },
    {
      said: "the player has taken too many actions",
      code: DAILY_LIMIT_CODE,
      status: "daily_limit_reached",
    },
    {
      said: "the player has started too many matches",
      code: MATCH_START_LIMIT_CODE,
      status: "match_start_limit",
    },
    {
      said: "it was opened in another tab",
      code: OPENED_ELSEWHERE_CODE,
      status: "opened_elsewhere",
    },
    {
      said: "it refused too many messages",
      code: TOO_MANY_REJECTIONS_CODE,
      status: "too_many_rejections",
    },
  ])("stops for good when the room says that $said", ({ code, status }) => {
    const { host, room } = openHost();
    const statuses = statusesHeardBy(host);
    room.open();
    room.dropConnection(code);
    expect(statuses).toEqual(["connecting", "connected", status]);
    expect(room.retries).toEqual([]);
  });

  it("doubts the login from the third failed try on and keeps trying", () => {
    const { host, room } = openHost();
    let doubts = 0;
    host.subscribe(({ type }) => {
      doubts += type === "login_in_doubt" ? 1 : 0;
    });
    room.open();
    const doubtsAfterEachLoss: Array<number> = [];
    for (let loss = 0; loss < 6; loss += 1) {
      room.dropConnection();
      doubtsAfterEachLoss.push(doubts);
      room.runRetries();
    }
    expect(doubtsAfterEachLoss).toEqual([0, 0, 0, 1, 2, 3]);
    expect(room.opened).toHaveLength(7);
    room.open();
    room.dropConnection();
    expect(doubts).toBe(3);
  });

  it("ignores unreadable messages and messages on a connection it replaced", () => {
    const { host, room } = openHost();
    const views: Array<GameHostEvent> = [];
    host.subscribe((event) => {
      if (event.type === "view") {
        views.push(event);
      }
    });
    room.open();
    const replaced = room.latest();
    room.dropConnection();
    room.runRetries();
    replaced.handlers.onMessage(
      JSON.stringify({
        type: "view",
        protocolVersion: PROTOCOL_VERSION,
        serverTime: 0,
        view: sampleView(9),
      }),
    );
    replaced.handlers.onClose(1006);
    room.deliverText("not json");
    expect(views).toEqual([]);
    expect(room.retries).toEqual([]);
  });
});
