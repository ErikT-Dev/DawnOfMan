import { expect } from "vitest";
import { PROTOCOL_VERSION } from "../../shared/PROTOCOL_VERSION";
import { sampleChatMessage } from "../../shared/testing/sampleChatMessage";
import type { GameHostBench } from "./GameHostBench";
import type { GameHostContractCase } from "./GameHostContractCase";
import { HeardEvents } from "./HeardEvents";
import { sampleRoom } from "./sampleRoom";
import { sampleView } from "./sampleView";

const CHAT_MESSAGE = sampleChatMessage("hello");
const MOVE = { type: "move", from: "0,0", to: "1,0" } as const;

function sendsIntentsWithIdsAndStateVersion({
  host,
  connect,
  deliver,
  sentMessages,
}: GameHostBench): void {
  connect();
  deliver({ type: "view", protocolVersion: PROTOCOL_VERSION, serverTime: 0, view: sampleView(3) });
  const first = host.sendIntent(MOVE);
  const second = host.sendIntent({ type: "end_turn" });
  expect(first).not.toBe(second);
  expect(sentMessages()).toEqual([
    expect.objectContaining({
      ...MOVE,
      protocolVersion: PROTOCOL_VERSION,
      actionId: first,
      stateVersion: 3,
    }),
    expect.objectContaining({ type: "end_turn", actionId: second, stateVersion: 3 }),
  ]);
}

function tellsSubscribersUntilTheyUnsubscribe({ host, connect, deliver }: GameHostBench): void {
  const heard = new HeardEvents(host);
  const stopped = new HeardEvents(host);
  stopped.unsubscribe();
  connect();
  const actionId = host.sendIntent(MOVE);
  deliver({ type: "accepted", protocolVersion: PROTOCOL_VERSION, actionId });
  deliver({
    type: "view",
    protocolVersion: PROTOCOL_VERSION,
    serverTime: 5_000,
    view: sampleView(2),
  });
  expect(heard.events).toEqual([
    { type: "connection", status: "connecting" },
    { type: "connection", status: "connected" },
    { type: "accepted", actionId },
    { type: "view", view: sampleView(2), serverTime: 5_000 },
  ]);
  expect(stopped.events).toEqual([{ type: "connection", status: "connecting" }]);
}

function tellsANewSubscriberTheCurrentState({ host, connect, deliver }: GameHostBench): void {
  connect();
  deliver({
    type: "view",
    protocolVersion: PROTOCOL_VERSION,
    serverTime: 7_000,
    view: sampleView(4),
  });
  expect(new HeardEvents(host).events).toEqual([
    { type: "connection", status: "connected" },
    { type: "view", view: sampleView(4), serverTime: 7_000 },
  ]);
}

function tellsEveryChangeOfTheRoom({ host, connect, deliver }: GameHostBench): void {
  connect();
  const heard = new HeardEvents(host);
  const waiting = sampleRoom("waiting");
  const running = sampleRoom("running");
  deliver({ type: "room_view", protocolVersion: PROTOCOL_VERSION, room: waiting });
  deliver({ type: "room_view", protocolVersion: PROTOCOL_VERSION, room: running });
  expect(heard.events).toEqual([
    { type: "connection", status: "connected" },
    { type: "room", room: waiting },
    { type: "room", room: running },
  ]);
  expect(new HeardEvents(host).events).toEqual([
    { type: "connection", status: "connected" },
    { type: "room", room: running },
  ]);
}

function namesTheRejectedAction({ host, connect, deliver }: GameHostBench): void {
  connect();
  const heard = new HeardEvents(host);
  const actionId = host.sendIntent(MOVE);
  deliver({
    type: "rejected",
    protocolVersion: PROTOCOL_VERSION,
    actionId,
    reason: "hex_occupied",
  });
  expect(heard.events.at(-1)).toEqual({ type: "rejected", actionId, reason: "hex_occupied" });
}

function fetchesTheViewAfterStaleState({
  host,
  connect,
  deliver,
  sentMessages,
}: GameHostBench): void {
  connect();
  const actionId = host.sendIntent(MOVE);
  deliver({ type: "rejected", protocolVersion: PROTOCOL_VERSION, actionId, reason: "stale_state" });
  expect(sentMessages().at(-1)).toEqual(
    expect.objectContaining({ type: "resync", protocolVersion: PROTOCOL_VERSION }),
  );
}

function asksForTheViewOnRequest({ host, connect, sentMessages }: GameHostBench): void {
  connect();
  host.requestResync();
  expect(sentMessages()).toEqual([expect.objectContaining({ type: "resync" })]);
}

function reportsAnOutdatedPage({ host, connect, deliver }: GameHostBench): void {
  connect();
  const heard = new HeardEvents(host);
  deliver({
    type: "rejected",
    protocolVersion: PROTOCOL_VERSION,
    actionId: null,
    reason: "wrong_protocol_version",
  });
  expect(heard.events.at(-1)).toEqual({ type: "connection", status: "outdated" });
}

function sendsEarlyIntentsOnceConnected({ host, connect, sentMessages }: GameHostBench): void {
  const actionId = host.sendIntent(MOVE);
  expect(sentMessages()).toEqual([]);
  connect();
  expect(sentMessages()).toEqual([expect.objectContaining({ actionId })]);
}

function sendsRematchIntentsOnce({ host, connect, sentMessages }: GameHostBench): void {
  host.sendRematchIntent({ type: "ask_rematch" });
  connect();
  const actionId = host.sendRematchIntent({ type: "answer_rematch", answer: "yes" });
  expect(sentMessages()).toEqual([
    expect.objectContaining({
      type: "answer_rematch",
      answer: "yes",
      actionId,
      protocolVersion: PROTOCOL_VERSION,
    }),
  ]);
}

function sendsChatUntilAnswered({ host, connect, deliver, sentMessages }: GameHostBench): void {
  const actionId = host.sendChatIntent({ type: "send_chat", text: "hello" });
  connect();
  const heard = new HeardEvents(host);
  const chat = { type: "chat", protocolVersion: PROTOCOL_VERSION, message: CHAT_MESSAGE } as const;
  const sent = { ...chat, type: "chat_sent", actionId } as const;
  deliver(chat);
  deliver(sent);
  connect();
  expect(sentMessages()).toEqual([
    expect.objectContaining({ type: "send_chat", text: "hello", actionId }),
  ]);
  expect(heard.events).toEqual(expect.arrayContaining([chat, sent]));
}

export const GAME_HOST_CONTRACT: ReadonlyArray<GameHostContractCase> = [
  {
    name: "sends each intent with a new action id and the state version of the latest view",
    check: sendsIntentsWithIdsAndStateVersion,
  },
  {
    name: "tells every subscriber of views, answers and the connection until it unsubscribes",
    check: tellsSubscribersUntilTheyUnsubscribe,
  },
  {
    name: "tells a new subscriber the connection status and the latest view at once",
    check: tellsANewSubscriberTheCurrentState,
  },
  {
    name: "tells every change of the room, and a new subscriber the latest room at once",
    check: tellsEveryChangeOfTheRoom,
  },
  { name: "names the rejected action and its reason", check: namesTheRejectedAction },
  {
    name: "fetches the current view when an action was based on an older one",
    check: fetchesTheViewAfterStaleState,
  },
  { name: "asks for the current view on request", check: asksForTheViewOnRequest },
  {
    name: "reports the page as outdated when the room answers wrong_protocol_version",
    check: reportsAnOutdatedPage,
  },
  {
    name: "sends an intent made before the connection opened once it opens",
    check: sendsEarlyIntentsOnceConnected,
  },
  {
    name: "sends what the player says about a rematch at once, and never later",
    check: sendsRematchIntentsOnce,
  },
  {
    name: "sends a chat message once connected, not again once answered, and tells the chat",
    check: sendsChatUntilAnswered,
  },
];
