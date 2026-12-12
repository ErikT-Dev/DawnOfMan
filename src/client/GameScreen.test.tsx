import { act, fireEvent, render, screen, within } from "@testing-library/react";
import * as v from "valibot";
import { describe, expect, it, vi } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { GameScreen } from "./GameScreen";
import { ANN_TOKEN } from "./testing/FakeSite";
import { FakeGameRooms } from "./testing/FakeGameRooms";

const PLAYERS = ["Ann", "Bob"];
const FIRST_ACTION = v.parse(ACTION_ID_SCHEMA, "action-1");

function openGame(rooms = new FakeGameRooms(), reload = vi.fn()): ReturnType<typeof render> {
  return render(
    <GameScreen
      roomCode="ABCDEF"
      token={ANN_TOKEN}
      players={PLAYERS}
      parts={rooms.parts}
      onReload={reload}
    />,
  );
}

function showView(rooms: FakeGameRooms, view: PlayerView): void {
  act(() => {
    rooms.room.open();
    rooms.room.deliver({ type: "view", protocolVersion: PROTOCOL_VERSION, view });
  });
}

function scoutingView(faceDown: ReadonlyArray<HexKey>): PlayerView {
  const view = sampleView(1);
  return {
    ...view,
    hexes: [...view.hexes, ...faceDown.map((at) => ({ kind: "face_down" as const, at }))],
  };
}

function buttonNames(listName: string): ReadonlyArray<string> {
  return within(screen.getByRole("list", { name: listName }))
    .getAllByRole("button")
    .map((button) => button.textContent);
}

describe("GameScreen", () => {
  it("opens the room's connection with the player's token and says it is connecting", () => {
    const rooms = new FakeGameRooms();
    openGame(rooms);
    expect(rooms.openedRoomCodes).toEqual(["ABCDEF"]);
    expect(rooms.room.latest().protocols).toEqual(["dawn-of-man", ANN_TOKEN]);
    expect(screen.getByText("Connecting to the match.")).toBeDefined();
  });

  it("shows the round, whose turn it is, every tribe with its colour and Action, and the units", () => {
    const rooms = new FakeGameRooms();
    openGame(rooms);
    showView(rooms, sampleView(1));
    expect(screen.getByRole("heading", { name: "Round 1" })).toBeDefined();
    expect(screen.getByText("Your turn")).toBeDefined();
    const tribes = screen.getByRole("list", { name: "Turn order" }).textContent;
    expect(tribes).toBe("Ann (you), blueAction 2Bob, redAction 2");
    expect(screen.getByRole("button", { name: "Human on Hex 2, Forest" })).toBeDefined();
    showView(rooms, { ...sampleView(2), turn: 2 });
    expect(screen.getByText("Bob's turn")).toBeDefined();
  });

  it("shows the player's Food, Action, Influence and craft, the card row and the event spots", () => {
    const rooms = new FakeGameRooms();
    openGame(rooms);
    showView(rooms, sampleView(1));
    expect(screen.getByLabelText("Your tribe's stats").textContent).toBe(
      "Food4 of 6Action2 of 2Influence1 of 1Craft2",
    );
    expect(screen.getByRole("list", { name: "Card row" }).textContent).toBe("Card 4Card 7Card 9");
    expect(screen.getByRole("list", { name: "Event spots" }).textContent).toBe("TaigaBerriesEmpty");
  });

  it("moves a unit by keyboard: select it, then a neighbouring hex", () => {
    const rooms = new FakeGameRooms();
    openGame(rooms);
    showView(rooms, sampleView(1));
    expect(screen.queryByRole("list", { name: "Move to" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Human on Hex 2, Forest" }));
    expect(
      screen.getByRole("button", { name: "Human on Hex 2, Forest" }).getAttribute("aria-pressed"),
    ).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Hex 12, Meadows" }));
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "move", from: "0,0", to: "1,0", stateVersion: 1 }),
    ]);
    expect(screen.getByRole("status").textContent).toBe("Moving the unit.");
    act(() => {
      rooms.room.deliver({
        type: "accepted",
        protocolVersion: PROTOCOL_VERSION,
        actionId: FIRST_ACTION,
      });
    });
    expect(screen.getByRole("status").textContent).toBe("");
  });

  it("moves a unit on the map: click it, then another hex", () => {
    const rooms = new FakeGameRooms();
    openGame(rooms);
    showView(rooms, sampleView(1));
    fireEvent.click(screen.getByRole("button", { name: "Map hex 1,0" }));
    expect(screen.getByRole("button", { name: "Map hex 0,0" }).getAttribute("aria-pressed")).toBe(
      "false",
    );
    fireEvent.click(screen.getByRole("button", { name: "Map hex 0,0" }));
    expect(screen.getByRole("button", { name: "Map hex 0,0" }).getAttribute("aria-pressed")).toBe(
      "true",
    );
    fireEvent.click(screen.getByRole("button", { name: "Map hex 1,0" }));
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "move", from: "0,0", to: "1,0" }),
    ]);
    expect(screen.getByRole("button", { name: "Map hex 0,0" }).getAttribute("aria-pressed")).toBe(
      "false",
    );
  });

  it("scouts by keyboard: the unit, a first and a second face-down hex, then a move onto one", () => {
    const rooms = new FakeGameRooms();
    openGame(rooms);
    showView(rooms, scoutingView(["0,-1", "-1,0", "-2,0"]));
    fireEvent.click(screen.getByRole("button", { name: "Human on Hex 2, Forest" }));
    fireEvent.click(screen.getByRole("button", { name: "Scout" }));
    expect(buttonNames("Turn up first")).toEqual(["Face-down hex 0,-1", "Face-down hex -1,0"]);
    fireEvent.click(screen.getByRole("button", { name: "Face-down hex -1,0" }));
    expect(buttonNames("Turn up second")).toEqual(["Face-down hex 0,-1", "Face-down hex -2,0"]);
    fireEvent.click(screen.getByRole("button", { name: "Face-down hex -2,0" }));
    expect(buttonNames("Move onto")).toEqual(["Face-down hex -1,0", "Stay where it is"]);
    fireEvent.click(screen.getByRole("button", { name: "Face-down hex -1,0" }));
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({
        type: "scout",
        unit: "0,0",
        reveal: ["-1,0", "-2,0"],
        moveTo: "-1,0",
      }),
    ]);
    expect(screen.getByRole("status").textContent).toBe("Scouting.");
    expect(screen.queryByRole("list", { name: "Move onto" })).toBeNull();
  });

  it("scouts on the map, turns up one hex when no other lies face down next to it, and stays", () => {
    const rooms = new FakeGameRooms();
    openGame(rooms);
    showView(rooms, scoutingView(["-1,0"]));
    fireEvent.click(screen.getByRole("button", { name: "Map hex 0,0" }));
    fireEvent.click(screen.getByRole("button", { name: "Scout" }));
    fireEvent.click(screen.getByRole("button", { name: "Map hex 1,0" }));
    expect(buttonNames("Turn up first")).toEqual(["Face-down hex -1,0"]);
    fireEvent.click(screen.getByRole("button", { name: "Map hex -1,0" }));
    expect(screen.getByText("Turning up Face-down hex -1,0.")).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: "Stay where it is" }));
    const [sent] = rooms.room.sentMessages();
    expect(sent).toEqual(expect.objectContaining({ type: "scout", unit: "0,0", reveal: ["-1,0"] }));
    expect(sent).not.toHaveProperty("moveTo");
  });

  it("offers Scout only next to a face-down hex, cancels it, and shows a refused scout in words", () => {
    const rooms = new FakeGameRooms();
    openGame(rooms);
    showView(rooms, sampleView(1));
    fireEvent.click(screen.getByRole("button", { name: "Human on Hex 2, Forest" }));
    expect(screen.queryByRole("button", { name: "Scout" })).toBeNull();
    showView(rooms, scoutingView(["-1,0"]));
    fireEvent.click(screen.getByRole("button", { name: "Scout" }));
    fireEvent.click(screen.getByRole("button", { name: "Cancel scouting" }));
    expect(screen.getByRole("list", { name: "Move to" })).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: "Scout" }));
    fireEvent.click(screen.getByRole("button", { name: "Face-down hex -1,0" }));
    fireEvent.click(screen.getByRole("button", { name: "Face-down hex -1,0" }));
    act(() => {
      rooms.room.deliver({
        type: "rejected",
        protocolVersion: PROTOCOL_VERSION,
        actionId: FIRST_ACTION,
        reason: "cannot_pay",
      });
    });
    expect(screen.getByRole("alert").textContent).toBe("Your tribe cannot pay the cost of that.");
  });

  it("sends End turn and shows a rejection in words until it is dismissed", () => {
    const rooms = new FakeGameRooms();
    openGame(rooms);
    showView(rooms, { ...sampleView(1), turn: 2 });
    fireEvent.click(screen.getByRole("button", { name: "End turn" }));
    expect(rooms.room.sentMessages()).toEqual([expect.objectContaining({ type: "end_turn" })]);
    expect(screen.getByRole("status").textContent).toBe("Ending the turn.");
    act(() => {
      rooms.room.deliver({
        type: "rejected",
        protocolVersion: PROTOCOL_VERSION,
        actionId: FIRST_ACTION,
        reason: "not_your_turn",
      });
    });
    expect(screen.getByRole("alert").textContent).toBe("It is not your turn.");
    expect(screen.getByRole("status").textContent).toBe("");
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("asks for a reload when the room speaks another protocol version", () => {
    const rooms = new FakeGameRooms();
    const reload = vi.fn();
    openGame(rooms, reload);
    showView(rooms, sampleView(1));
    act(() => {
      rooms.room.deliver({
        type: "rejected",
        protocolVersion: PROTOCOL_VERSION,
        actionId: null,
        reason: "wrong_protocol_version",
      });
    });
    fireEvent.click(screen.getByRole("button", { name: "Reload" }));
    expect(reload).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("button", { name: "End turn" })).toBeNull();
  });

  it("says when the connection is lost and closes it when the screen closes", () => {
    const rooms = new FakeGameRooms();
    const { unmount } = openGame(rooms);
    showView(rooms, sampleView(1));
    act(() => {
      rooms.room.dropConnection();
    });
    expect(screen.getByRole("status").textContent).toBe("The connection was lost. Reconnecting.");
    act(() => {
      rooms.room.runRetries();
      rooms.room.open();
    });
    expect(screen.getByRole("status").textContent).toBe("");
    unmount();
    expect(rooms.room.latest().isClosedByClient).toBe(true);
  });
});
