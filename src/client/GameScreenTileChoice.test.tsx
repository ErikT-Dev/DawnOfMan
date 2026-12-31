import { act, fireEvent, screen, within } from "@testing-library/react";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";
import { selectInTribe } from "./testing/selectInTribe";
import { selectOnMap } from "./testing/selectOnMap";
import { tileButtonNames } from "./testing/tileButtonNames";
import { viewWithMoves } from "./testing/viewWithMoves";

const FIRST_ACTION = v.parse(ACTION_ID_SCHEMA, "action-1");
const TO_MEADOWS = "Move here: Meadows with grains";
const TO_TAIGA = "Move here: Human in Taiga";

function openWithView(view: PlayerView): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
  return rooms;
}

function openWithUnitSelected(move: ReadonlyArray<HexKey>): FakeGameRooms {
  const rooms = openWithView(viewWithMoves(move));
  selectOnMap("0,0");
  return rooms;
}

function sentence(): string {
  return screen.getByRole("status", { name: "Choosing a tile" }).textContent;
}

describe("choosing a tile on the map", () => {
  it("moves a unit with one click on a glowing tile", () => {
    const rooms = openWithUnitSelected(["1,0", "2,0"]);
    expect(sentence()).toBe("Click a glowing tile to move your Human there.");
    expect(tileButtonNames()).toEqual([TO_MEADOWS, TO_TAIGA]);
    pressButton("Map hex 1,0");
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "move", from: "0,0", to: "1,0" }),
    ]);
    expect(tileButtonNames()).toEqual([]);
    const message = screen.getByRole("status");
    expect(message.textContent).toBe("Moving the unit.");
    act(() => {
      rooms.room.deliver({
        type: "accepted",
        protocolVersion: PROTOCOL_VERSION,
        actionId: FIRST_ACTION,
      });
    });
    expect(message.textContent).toBe("");
  });

  it("moves a unit with one click on the label of a glowing tile", () => {
    const rooms = openWithUnitSelected(["1,0", "2,0"]);
    pressButton(TO_TAIGA);
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "move", from: "0,0", to: "2,0" }),
    ]);
  });

  it("opens the panel of a tile that does not glow, and the tiles stop glowing", () => {
    const rooms = openWithUnitSelected(["1,0"]);
    pressButton("Map hex 2,0");
    expect(screen.getByRole("region", { name: "Human in Taiga" })).toBeDefined();
    expect(tileButtonNames()).toEqual([]);
    pressButton("Map hex 0,0");
    expect(tileButtonNames()).toEqual([TO_MEADOWS]);
    expect(rooms.room.sentMessages()).toEqual([]);
  });

  it("moves onto the player's own settlement, which its list still selects", () => {
    const view = viewWithMoves(["1,0"]);
    const settlements = [{ at: "1,0", level: "village" }] as const;
    const rooms = openWithView({
      ...view,
      tribes: [sampleTribe(1, ["0,0"], { settlements }), sampleTribe(2, [])],
    });
    selectOnMap("0,0");
    selectInTribe("Village in Meadows");
    expect(screen.getByRole("region", { name: "Village in Meadows" })).toBeDefined();
    expect(tileButtonNames()).toEqual([]);
    pressButton("Map hex 0,0");
    pressButton("Map hex 1,0");
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "move", from: "0,0", to: "1,0" }),
    ]);
  });

  it("shows no tiles and no sentence for a unit that can move nowhere", () => {
    openWithUnitSelected([]);
    expect(tileButtonNames()).toEqual([]);
    expect(screen.queryByRole("status", { name: "Choosing a tile" })).toBeNull();
  });

  it("goes to the first glowing tile when a unit is selected by keyboard", () => {
    openWithView(viewWithMoves(["1,0", "2,0"]));
    const unit = within(screen.getByRole("list", { name: "Your tribe" })).getByRole("button");
    unit.focus();
    fireEvent.click(unit);
    fireEvent.click(unit);
    const first = screen.getByRole("button", { name: TO_MEADOWS });
    expect(first.matches(":focus")).toBe(true);
  });

  it("steps through the other discovered tiles and opens their panels by keyboard", () => {
    openWithView(viewWithMoves([]));
    const stepper = screen.getByRole("button", { name: "Step through the discovered tiles" });
    fireEvent.click(stepper);
    const tiles = within(screen.getByRole("list", { name: "Discovered tiles" }));
    expect(tiles.getAllByRole("button").map((button) => button.getAttribute("aria-label"))).toEqual(
      ["Human in Forest", "Meadows with grains", "Human in Taiga"],
    );
    const meadows = tiles.getByRole("button", { name: "Meadows with grains" });
    fireEvent.click(meadows);
    expect(screen.getByRole("region", { name: "Meadows with grains" })).toBeDefined();
    fireEvent.keyDown(meadows, { key: "Escape" });
    expect(screen.queryByRole("list", { name: "Discovered tiles" })).toBeNull();
    expect(stepper.matches(":focus")).toBe(true);
  });
});
