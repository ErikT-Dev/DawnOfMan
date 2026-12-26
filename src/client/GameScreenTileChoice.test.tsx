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
import { viewWithMoves } from "./testing/viewWithMoves";

const FIRST_ACTION = v.parse(ACTION_ID_SCHEMA, "action-1");
const TO_MEADOWS = "Move here: Meadows with grains";
const TO_TAIGA = "Move here: Human in Taiga";
const MOVE_TO_MEADOWS = "Move: Meadows with grains";

function openWithView(view: PlayerView): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
  return rooms;
}

function openWithUnitSelected(move: ReadonlyArray<HexKey>): FakeGameRooms {
  const rooms = openWithView(viewWithMoves(move));
  pressButton("Map hex 0,0");
  return rooms;
}

function tileButtons(): ReadonlyArray<string | null> {
  const list = screen.queryByRole("list", { name: "Tiles to choose" });
  return list === null
    ? []
    : within(list)
        .getAllByRole("button")
        .map((button) => button.getAttribute("aria-label"));
}

function sentence(): string {
  return screen.getByRole("status", { name: "Choosing a tile" }).textContent;
}

describe("choosing a tile on the map", () => {
  it("moves a unit in three steps: the unit, a glowing tile, the button on it", () => {
    const rooms = openWithUnitSelected(["1,0", "2,0"]);
    expect(sentence()).toBe("Click a glowing tile to move your Human there.");
    expect(tileButtons()).toEqual([TO_MEADOWS, TO_TAIGA]);
    pressButton("Map hex 1,0");
    expect(tileButtons()).toEqual([MOVE_TO_MEADOWS, TO_TAIGA]);
    expect(sentence()).toBe("Click “Move” on the tile, or choose another glowing tile.");
    expect(rooms.room.sentMessages()).toEqual([]);
    pressButton(MOVE_TO_MEADOWS);
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "move", from: "0,0", to: "1,0" }),
    ]);
    expect(tileButtons()).toEqual([]);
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

  it("puts the button on another glowing tile when that one is clicked", () => {
    const rooms = openWithUnitSelected(["1,0", "2,0"]);
    pressButton(TO_MEADOWS);
    pressButton(TO_TAIGA);
    expect(tileButtons()).toEqual([TO_MEADOWS, "Move: Human in Taiga"]);
    expect(rooms.room.sentMessages()).toEqual([]);
  });

  it("takes the button away on Escape, on the unit's own tile, in the fog and on a panel", () => {
    const rooms = openWithUnitSelected(["1,0"]);
    const ways = [
      () => fireEvent.keyDown(document.body, { key: "Escape" }),
      () => {
        pressButton("Map hex 0,0");
      },
      () => {
        pressButton("Map hex 0,1");
      },
      () => fireEvent.click(screen.getByRole("region", { name: "Tribes" })),
    ];
    for (const letGo of ways) {
      pressButton(TO_MEADOWS);
      expect(tileButtons()).toEqual([MOVE_TO_MEADOWS]);
      letGo();
      expect(tileButtons()).toEqual([TO_MEADOWS]);
    }
    expect(rooms.room.sentMessages()).toEqual([]);
  });

  it("opens the panel of a tile that does not glow, and the tiles stop glowing", () => {
    openWithUnitSelected(["1,0"]);
    pressButton(TO_MEADOWS);
    pressButton("Map hex 2,0");
    expect(screen.getByRole("region", { name: "Hex 30, Taiga" })).toBeDefined();
    expect(tileButtons()).toEqual([]);
    pressButton("Map hex 0,0");
    expect(tileButtons()).toEqual([TO_MEADOWS]);
  });

  it("moves onto the player's own settlement, which its list still selects", () => {
    const view = viewWithMoves(["1,0"]);
    const settlements = [{ at: "1,0", level: "village" }] as const;
    const rooms = openWithView({
      ...view,
      tribes: [sampleTribe(1, ["0,0"], { settlements }), sampleTribe(2, [])],
    });
    pressButton("Map hex 0,0");
    pressButton("village on Hex 12, Meadows");
    expect(screen.getByRole("region", { name: "Hex 12, Meadows" })).toBeDefined();
    expect(tileButtons()).toEqual([]);
    pressButton("Map hex 0,0");
    pressButton("Map hex 1,0");
    pressButton("Move: Village in Meadows");
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "move", from: "0,0", to: "1,0" }),
    ]);
  });

  it("shows no tiles and no sentence for a unit that can move nowhere", () => {
    openWithUnitSelected([]);
    expect(tileButtons()).toEqual([]);
    expect(screen.queryByRole("status", { name: "Choosing a tile" })).toBeNull();
  });

  it("goes to the first glowing tile when a unit is selected by keyboard", () => {
    openWithView(viewWithMoves(["1,0", "2,0"]));
    const unit = screen.getByRole("button", { name: "Human on Hex 2, Forest" });
    unit.focus();
    fireEvent.click(unit);
    const first = screen.getByRole("button", { name: TO_MEADOWS });
    expect(first.matches(":focus")).toBe(true);
    fireEvent.click(first);
    const move = screen.getByRole("button", { name: MOVE_TO_MEADOWS });
    expect(move.matches(":focus")).toBe(true);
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
    expect(screen.getByRole("region", { name: "Hex 12, Meadows" })).toBeDefined();
    fireEvent.keyDown(meadows, { key: "Escape" });
    expect(screen.queryByRole("list", { name: "Discovered tiles" })).toBeNull();
    expect(stepper.matches(":focus")).toBe(true);
  });
});
