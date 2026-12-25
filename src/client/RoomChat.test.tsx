import { act, createEvent, fireEvent, screen, within } from "@testing-library/react";
import * as v from "valibot";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import type { ChatMessageView } from "../shared/ChatMessageView";
import type { ChatRefusal } from "../shared/ChatRefusal";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { ServerMessage } from "../shared/ServerMessage";
import { REASON_TEXTS } from "./REASON_TEXTS";
import { chatMessageOf } from "./testing/chatMessageOf";
import { openRoomChat } from "./testing/openRoomChat";
import { pressButton } from "./testing/pressButton";

const protocolVersion = PROTOCOL_VERSION;

function history(
  messages: ReadonlyArray<ChatMessageView>,
  muted: ReadonlyArray<number> = [],
): ServerMessage {
  return { type: "chat_history", protocolVersion, messages, muted };
}

function actionId(count: number): ReturnType<typeof v.parse<typeof ACTION_ID_SCHEMA>> {
  return v.parse(ACTION_ID_SCHEMA, `action-${String(count)}`);
}

function refused(
  count: number,
  reason: ChatRefusal,
  canSendAgainAfterMs: number | null = null,
): ServerMessage {
  return {
    type: "chat_refused",
    protocolVersion,
    actionId: actionId(count),
    reason,
    canSendAgainAfterMs,
  };
}

function field(): HTMLElement {
  return screen.getByRole("textbox", { name: "Message" });
}

function write(text: string): void {
  fireEvent.change(field(), { target: { value: text } });
}

function shownMessages(): ReadonlyArray<string | null> {
  return within(screen.getByRole("complementary", { name: "Chat messages" }))
    .queryAllByRole("listitem")
    .map((item) => item.lastElementChild?.textContent ?? null);
}

function chatRequestsIn(sent: ReadonlyArray<unknown>): ReadonlyArray<unknown> {
  return sent.map((message) => v.parse(v.looseObject({ type: v.string() }), message));
}

describe("the room chat", () => {
  beforeEach(() => {
    vi.useFakeTimers({ now: 100_000 });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("says that there are no messages once the room has sent its chat", () => {
    const { deliver } = openRoomChat();
    expect(screen.getByText("Getting the messages.")).toBeDefined();
    deliver(history([]));
    expect(screen.getByText("No messages yet.")).toBeDefined();
  });

  it("shows the messages in order, each once, and calls the player's own You", () => {
    const { deliver } = openRoomChat();
    deliver(history([chatMessageOf(1, "Bob", "hello"), chatMessageOf(2, "Ann", "hi")]));
    deliver({ type: "chat", protocolVersion, message: chatMessageOf(3, "Bob", "ready?") });
    deliver({ type: "chat", protocolVersion, message: chatMessageOf(3, "Bob", "ready?") });
    expect(shownMessages()).toEqual(["hello", "hi", "ready?"]);
    expect(screen.getByText("You")).toBeDefined();
  });

  it("says a new message to a screen reader, but not the ones that were there", () => {
    const { deliver } = openRoomChat();
    deliver(history([chatMessageOf(1, "Bob", "hello")]));
    expect(screen.queryByText("Bob: hello")).toBeNull();
    deliver({ type: "chat", protocolVersion, message: chatMessageOf(2, "Bob", "ready?") });
    expect(screen.getByText("Bob: ready?")).toBeDefined();
  });

  it("sends with Enter, keeps the text until the room has saved it, then empties the field", () => {
    const { rooms, deliver } = openRoomChat();
    deliver(history([]));
    write("good luck");
    fireEvent.keyDown(field(), { key: "Enter" });
    fireEvent.keyDown(field(), { key: "Enter" });
    expect(chatRequestsIn(rooms.room.sentMessages())).toEqual([
      expect.objectContaining({ type: "send_chat", text: "good luck" }),
    ]);
    expect(field()).toHaveProperty("value", "good luck");
    expect(field()).toHaveProperty("readOnly", true);
    expect(shownMessages()).toEqual([]);
    deliver({
      type: "chat_sent",
      protocolVersion,
      actionId: actionId(1),
      message: chatMessageOf(1, "Ann", "good luck"),
    });
    expect(shownMessages()).toEqual(["good luck"]);
    expect(field()).toHaveProperty("value", "");
    expect(field()).toHaveProperty("readOnly", false);
  });

  it("does not send again while Enter is held down, nor on Shift and Enter", () => {
    const { rooms } = openRoomChat();
    write("hello");
    fireEvent.keyDown(field(), { key: "Enter", repeat: true });
    const newLine = createEvent.keyDown(field(), { key: "Enter", shiftKey: true });
    fireEvent(field(), newLine);
    expect(newLine.defaultPrevented).toBe(false);
    expect(rooms.room.sentMessages()).toEqual([]);
  });

  it("does not send an empty message and says so until something is written", () => {
    const { rooms } = openRoomChat();
    write("  \n ");
    pressButton("Send");
    expect(rooms.room.sentMessages()).toEqual([]);
    expect(screen.getByRole("alert").textContent).toBe(REASON_TEXTS.message_empty);
    write("hello");
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it.each(["message_empty", "message_too_long", "chat_limit_reached"] as const)(
    "keeps the text of a message refused with %s and says why",
    (reason) => {
      const { deliver } = openRoomChat();
      write("not this one");
      pressButton("Send");
      deliver(refused(1, reason));
      expect(screen.getByRole("alert").textContent).toBe(REASON_TEXTS[reason]);
      expect(screen.queryByRole("timer")).toBeNull();
      expect(field()).toHaveProperty("value", "not this one");
      expect(field()).toHaveProperty("readOnly", false);
    },
  );

  it("counts down to when a player who was too fast can send again, and sends nothing before", () => {
    const { rooms, deliver } = openRoomChat();
    write("again");
    pressButton("Send");
    deliver(refused(1, "chat_too_fast", 1_500));
    expect(screen.getByRole("alert").textContent).toBe(REASON_TEXTS.chat_too_fast);
    expect(screen.getByRole("timer").textContent).toBe("You can send again in 2 seconds.");
    write("again!");
    pressButton("Send");
    expect(rooms.room.sentMessages()).toHaveLength(1);
    act(() => {
      vi.advanceTimersByTime(1_000);
    });
    expect(screen.getByRole("timer").textContent).toBe("You can send again in 1 second.");
    act(() => {
      vi.advanceTimersByTime(1_000);
    });
    expect(screen.getByRole("timer").textContent).toBe("You can send it now.");
    pressButton("Send");
    expect(rooms.room.sentMessages()).toHaveLength(2);
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("says when the site has reached its chat messages of the day, and keeps the text", () => {
    const { deliver } = openRoomChat();
    write("anyone there?");
    pressButton("Send");
    deliver(refused(1, "site_daily_cap"));
    expect(screen.getByRole("alert").textContent).toBe(
      "Daily limit reached, try again after 00:00 UTC.",
    );
    expect(field()).toHaveProperty("value", "anyone there?");
  });

  it("mutes and unmutes by the player's chat id and shows what the room then sends", () => {
    const { rooms, deliver } = openRoomChat(["Ann", "Bob", "Cid"]);
    const messages = [chatMessageOf(1, "Bob", "hello"), chatMessageOf(2, "Cid", "hey")];
    deliver(history(messages));
    expect(screen.queryByRole("button", { name: "Mute Ann" })).toBeNull();
    pressButton("Mute Bob");
    deliver(history(messages.slice(1), [2]));
    expect(shownMessages()).toEqual(["hey"]);
    expect(screen.getByText("Muted")).toBeDefined();
    pressButton("Unmute Bob");
    deliver(history(messages));
    expect(shownMessages()).toEqual(["hello", "hey"]);
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "mute", player: 2 }),
      expect.objectContaining({ type: "unmute", player: 2 }),
    ]);
  });

  it("lets a player undo a mute of someone who has left the room", () => {
    const { rooms, deliver } = openRoomChat();
    deliver(history([], [3]));
    pressButton("Unmute a player who left");
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "unmute", player: 3 }),
    ]);
  });

  it("says why a mute was refused in the chat and not as a refused game action", () => {
    const { store, deliver } = openRoomChat();
    pressButton("Mute Bob");
    deliver({
      type: "rejected",
      protocolVersion,
      actionId: actionId(1),
      reason: "cannot_mute",
    });
    expect(screen.getByRole("alert").textContent).toBe(REASON_TEXTS.cannot_mute);
    expect(store.getState().rejection).toBeNull();
  });

  it("says that a message waits for the connection and sends it when that is back", () => {
    const { rooms, deliver } = openRoomChat();
    act(() => {
      rooms.room.dropConnection();
    });
    write("still here");
    pressButton("Send");
    expect(screen.getByText("This message is sent when the connection is back.")).toBeDefined();
    act(() => {
      rooms.room.runRetries();
      rooms.room.open();
    });
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "send_chat", text: "still here" }),
    ]);
    deliver(refused(1, "chat_limit_reached"));
    expect(screen.queryByText("This message is sent when the connection is back.")).toBeNull();
  });
});
