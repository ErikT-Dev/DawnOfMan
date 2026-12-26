import { act, fireEvent, screen, within } from "@testing-library/react";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { ScoutingView } from "../shared/ScoutingView";
import { REASON_TEXTS } from "./REASON_TEXTS";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";

const FIRST_ACTION = v.parse(ACTION_ID_SCHEMA, "action-1");

function scoutingView(faceDown: ReadonlyArray<HexKey>): PlayerView {
  const view = sampleView(1);
  return {
    ...view,
    hexes: [...view.hexes, ...faceDown.map((at) => ({ kind: "face_down" as const, at }))],
  };
}

function underWay(scouting: Partial<ScoutingView>): PlayerView {
  const view = scoutingView(["0,-1"]);
  const started = { unit: "0,0", opened: [], canUncover: [], canEnter: [] } as const;
  return { ...view, own: { ...view.own, scouting: { ...started, ...scouting } } };
}

function buttonNames(listName: string): ReadonlyArray<string> {
  return within(screen.getByRole("list", { name: listName }))
    .getAllByRole("button")
    .map((button) => button.textContent);
}

function lastSent(rooms: FakeGameRooms): unknown {
  return rooms.room.sentMessages().at(-1);
}

describe("scouting on the game screen", () => {
  it("scouts by keyboard: the unit, a first and another face-down hex, then a move onto one", () => {
    const rooms = new FakeGameRooms();
    openGameScreen(rooms);
    deliverView(rooms, scoutingView(["0,-1", "-1,0", "-2,0"]));
    fireEvent.click(screen.getByRole("button", { name: "Human on Hex 2, Forest" }));
    fireEvent.click(screen.getByRole("button", { name: "Scout" }));
    expect(buttonNames("Turn up first")).toEqual(["Face-down hex 0,-1", "Face-down hex -1,0"]);
    fireEvent.click(screen.getByRole("button", { name: "Face-down hex -1,0" }));
    expect(screen.getByRole("status").textContent).toBe("Scouting.");
    expect(lastSent(rooms)).toMatchObject({ type: "start_scouting", unit: "0,0", at: "-1,0" });
    deliverView(rooms, underWay({ opened: ["1,0"], canUncover: ["0,-1"] }));
    expect(buttonNames("Turn up another")).toEqual(["Face-down hex 0,-1"]);
    fireEvent.click(screen.getByRole("button", { name: "Face-down hex 0,-1" }));
    expect(lastSent(rooms)).toMatchObject({ type: "uncover", at: "0,-1" });
    deliverView(rooms, underWay({ opened: ["1,0", "0,-1"], canEnter: ["1,0"] }));
    fireEvent.click(
      within(screen.getByRole("list", { name: "Move onto" })).getByRole("button", {
        name: "Hex 12, Meadows",
      }),
    );
    expect(lastSent(rooms)).toMatchObject({ type: "finish_scouting", moveTo: "1,0" });
  });

  it("scouts on the map and lets the unit stay when no other hex can be turned up", () => {
    const rooms = new FakeGameRooms();
    openGameScreen(rooms);
    deliverView(rooms, scoutingView(["-1,0"]));
    fireEvent.click(screen.getByRole("button", { name: "Map hex 0,0" }));
    fireEvent.click(screen.getByRole("button", { name: "Scout" }));
    fireEvent.click(screen.getByRole("button", { name: "Map hex 1,0" }));
    expect(buttonNames("Turn up first")).toEqual(["Face-down hex -1,0"]);
    fireEvent.click(screen.getByRole("button", { name: "Map hex -1,0" }));
    expect(lastSent(rooms)).toMatchObject({ type: "start_scouting", unit: "0,0", at: "-1,0" });
    deliverView(rooms, underWay({ opened: ["1,0"] }));
    expect(buttonNames("Move onto")).toEqual(["Stay where it is"]);
    fireEvent.click(screen.getByRole("button", { name: "Stay where it is" }));
    expect(lastSent(rooms)).toMatchObject({ type: "finish_scouting" });
    expect(lastSent(rooms)).not.toHaveProperty("moveTo");
  });

  it("offers neither End turn nor a way to cancel while a scouting is under way", () => {
    const rooms = new FakeGameRooms();
    openGameScreen(rooms);
    deliverView(rooms, underWay({ opened: ["1,0"] }));
    expect(screen.getByRole("heading", { name: "Move onto" })).toBeDefined();
    expect(screen.queryByRole("button", { name: "End turn" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Cancel scouting" })).toBeNull();
  });

  it("offers Scout only next to a face-down hex, cancels it, and shows a refused scout in words", () => {
    const rooms = new FakeGameRooms();
    openGameScreen(rooms);
    deliverView(rooms, sampleView(1));
    fireEvent.click(screen.getByRole("button", { name: "Human on Hex 2, Forest" }));
    expect(screen.queryByRole("button", { name: "Scout" })).toBeNull();
    deliverView(rooms, scoutingView(["-1,0"]));
    fireEvent.click(screen.getByRole("button", { name: "Scout" }));
    fireEvent.click(screen.getByRole("button", { name: "Cancel scouting" }));
    expect(screen.queryByRole("list", { name: "Turn up first" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Scout" }));
    fireEvent.click(screen.getByRole("button", { name: "Face-down hex -1,0" }));
    act(() => {
      rooms.room.deliver({
        type: "rejected",
        protocolVersion: PROTOCOL_VERSION,
        actionId: FIRST_ACTION,
        reason: "cannot_pay",
      });
    });
    expect(screen.getByRole("alert").textContent).toBe(REASON_TEXTS.cannot_pay);
  });
});
