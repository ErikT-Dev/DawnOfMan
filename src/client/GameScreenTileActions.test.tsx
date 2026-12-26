import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { PlayerView } from "../shared/PlayerView";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";
import { tileButtonNames } from "./testing/tileButtonNames";
import { viewWithMoves } from "./testing/viewWithMoves";
import { withTileChoices } from "./testing/withTileChoices";

const MOVE_HERE = "Move here: Meadows with grains";
const EXHAUST_THIS = "Exhaust this: Meadows with grains";

function viewWithExhausting(): PlayerView {
  return withTileChoices(viewWithMoves([]), {
    units: { "0,0": { move: ["1,0"] } },
    exhaust: ["1,0"],
  });
}

function startExhausting(): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, viewWithExhausting());
  pressButton("Map hex 0,0");
  pressButton("Exhaust a tile");
  return rooms;
}

describe("choosing a tile for an action", () => {
  it("glows for the action instead of moving, with a sentence and no panel over the map", () => {
    startExhausting();
    expect(tileButtonNames()).toEqual([EXHAUST_THIS]);
    expect(screen.getByRole("status", { name: "Choosing a tile" }).textContent).toBe(
      "Click a glowing tile to put an exhaustion counter on it.",
    );
    expect(screen.queryByRole("region", { name: "Human in Forest" })).toBeNull();
  });

  it("goes back to the selected unit by Cancel, Escape and a click on the unit's tile", () => {
    const rooms = startExhausting();
    const ways = [
      () => {
        pressButton("Cancel");
      },
      () => fireEvent.keyDown(document.body, { key: "Escape" }),
      () => {
        pressButton("Map hex 0,0");
      },
    ];
    for (const leave of ways) {
      leave();
      expect(tileButtonNames()).toEqual([MOVE_HERE]);
      expect(screen.queryByRole("button", { name: "Cancel" })).toBeNull();
      expect(screen.getByRole("region", { name: "Human in Forest" })).toBeDefined();
      pressButton("Exhaust a tile");
    }
    expect(rooms.room.sentMessages()).toEqual([]);
  });

  it("takes the button away with the first Escape and ends the choice with the second", () => {
    startExhausting();
    pressButton(EXHAUST_THIS);
    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(tileButtonNames()).toEqual([EXHAUST_THIS]);
    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(tileButtonNames()).toEqual([MOVE_HERE]);
  });

  it("opens the panel of another discovered tile, which ends the choice", () => {
    startExhausting();
    pressButton("Map hex 2,0");
    expect(tileButtonNames()).toEqual([]);
    expect(screen.getByRole("region", { name: "Human in Taiga" })).toBeDefined();
  });

  it("ends the choice when the action is no longer possible", () => {
    const rooms = startExhausting();
    deliverView(rooms, { ...viewWithMoves([]), stateVersion: 2, turn: 2 });
    expect(tileButtonNames()).toEqual([]);
    deliverView(rooms, { ...viewWithExhausting(), stateVersion: 3 });
    expect(tileButtonNames()).toEqual([MOVE_HERE]);
  });
});
