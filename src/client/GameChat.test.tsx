import { act, fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import type { ChatMessageView } from "../shared/ChatMessageView";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { chatMessageOf } from "./testing/chatMessageOf";
import { chatPlayersNamed } from "./testing/chatPlayersNamed";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";

const HELLO = chatMessageOf(1, "Bob", "hello");

function openMatchWithChat(messages: ReadonlyArray<ChatMessageView>): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms, undefined, chatPlayersNamed(["Ann", "Bob"]));
  deliverView(rooms, sampleView(3));
  act(() => {
    rooms.room.deliver({
      type: "chat_history",
      protocolVersion: PROTOCOL_VERSION,
      messages,
      muted: [],
    });
  });
  return rooms;
}

function say(rooms: FakeGameRooms, message: ChatMessageView): void {
  act(() => {
    rooms.room.deliver({ type: "chat", protocolVersion: PROTOCOL_VERSION, message });
  });
}

describe("the chat on the game screen", () => {
  it("counts the messages of others while it is closed and none once it was opened", () => {
    const rooms = openMatchWithChat([]);
    expect(screen.getByRole("button", { name: "Chat" })).toBeDefined();
    expect(screen.queryByRole("region", { name: "Chat" })).toBeNull();
    say(rooms, HELLO);
    say(rooms, chatMessageOf(2, "Bob", "ready?"));
    pressButton("Chat 2 unread");
    expect(screen.getByRole("region", { name: "Chat" })).toBeDefined();
    say(rooms, chatMessageOf(3, "Bob", "well?"));
    pressButton("Close chat");
    expect(screen.getByRole("button", { name: "Chat" })).toBeDefined();
    say(rooms, chatMessageOf(4, "Bob", "!"));
    expect(screen.getByRole("button", { name: "Chat 1 unread" })).toBeDefined();
  });

  it("counts after opening the page only what came after the player's own last message", () => {
    openMatchWithChat([HELLO, chatMessageOf(2, "Ann", "hi"), chatMessageOf(3, "Bob", "ready?")]);
    expect(screen.getByRole("button", { name: "Chat 1 unread" })).toBeDefined();
  });

  it("puts the keyboard in the message field, closes with Escape and goes back to its button", () => {
    openMatchWithChat([]);
    pressButton("Chat");
    const field = screen.getByRole("textbox", { name: "Message" });
    expect(field.matches(":focus")).toBe(true);
    fireEvent.keyDown(field, { key: "Escape" });
    expect(screen.getByRole("button", { name: "Chat" }).matches(":focus")).toBe(true);
  });

  it("stays open with its draft when a rematch starts", () => {
    const rooms = openMatchWithChat([]);
    pressButton("Chat");
    fireEvent.change(screen.getByRole("textbox", { name: "Message" }), {
      target: { value: "good ga" },
    });
    deliverView(rooms, { ...sampleView(4), winners: [1] });
    deliverView(rooms, sampleView(1));
    expect(screen.getByRole("textbox", { name: "Message" })).toHaveProperty("value", "good ga");
  });
});
