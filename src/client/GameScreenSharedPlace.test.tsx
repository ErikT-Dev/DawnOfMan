import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";
import { viewWithMoves } from "./testing/viewWithMoves";

const FIND = "Find on the map";
const PLACE_PANELS = [FIND, "Chat", "Meadows with grains", "Human in Taiga"];

function openWithView(view: PlayerView, rooms = new FakeGameRooms()): FakeGameRooms {
  openGameScreen(rooms);
  deliverView(rooms, view);
  return rooms;
}

function viewOffTurn(): PlayerView {
  return { ...viewWithMoves([]), turn: 2 };
}

function viewWithBonusAndHealth(): PlayerView {
  const view = viewOffTurn();
  const hexes = view.own.hexes.map((hex) =>
    hex.at === "1,0" ? { ...hex, effect: { Food: 1, Health: 2, Culture: -1 } } : hex,
  );
  const grains = { hexes: "Grains", connectedTo: null, gain: { Food: 1 }, at: ["1,0"] } as const;
  const tileBonuses = [{ ...grains, from: ["Grain Eating"] }] as const;
  return { ...view, own: { ...view.own, hexes, tileBonuses } };
}

function clickMapHex(at: HexKey): void {
  pressButton(`Map hex ${at}`);
}

function shownPanels(): ReadonlyArray<string> {
  return PLACE_PANELS.filter((name) => screen.queryByRole("region", { name }) !== null);
}

function foundTiles(): string {
  return screen.getByRole("note", { name: "Found" }).textContent;
}

function searchLine(): string {
  return screen.getByText(/: \d+ tiles?$/u).textContent;
}

describe("Find on the map", () => {
  it("counts the discovered tiles by what is on them and what they give, side benefits but no costs", () => {
    openWithView(viewWithBonusAndHealth());
    const find = within(screen.getByRole("region", { name: FIND }));
    expect(find.getByRole("button", { name: "Grains, 1 tile" })).toBeDefined();
    expect(find.getByRole("button", { name: "Herds, 1 tile" })).toBeDefined();
    expect(find.getByRole("button", { name: "Food, 3 tiles" })).toBeDefined();
    expect(find.getByRole("button", { name: "Health, 1 tile" })).toBeDefined();
    expect(find.getByRole("button", { name: "Culture, 0 tiles" })).toBeDefined();
    expect(find.getAllByRole("button", { name: /, \d+ tiles?$/u })).toHaveLength(23);
  });

  it("lights up the tiles that have any of the chosen icons, until it is cleared", () => {
    openWithView(viewWithBonusAndHealth());
    pressButton("Health, 1 tile");
    expect(foundTiles()).toBe("1,0");
    pressButton("Herds, 1 tile");
    expect(foundTiles()).toBe("1,0 2,0");
    expect(searchLine()).toBe("Health or Herds: 2 tiles");
    pressButton("Health, 1 tile");
    expect(foundTiles()).toBe("2,0");
    pressButton("Clear");
    expect(foundTiles()).toBe("");
    expect(screen.queryByRole("button", { name: "Clear" })).toBeNull();
  });

  it("goes on while its panel is closed, but is not drawn while the player scouts", () => {
    const view = viewWithBonusAndHealth();
    const rooms = openWithView(view);
    pressButton("Herds, 1 tile");
    pressButton("Close Find on the map");
    expect(foundTiles()).toBe("2,0");
    const opened = { opened: [], canUncover: ["0,1"], canEnter: [], cannotEnter: [] } as const;
    const scouting = { unit: "0,0", ...opened } as const;
    deliverView(rooms, { ...view, stateVersion: 2, own: { ...view.own, scouting } });
    expect(foundTiles()).toBe("");
    deliverView(rooms, { ...view, stateVersion: 3 });
    expect(foundTiles()).toBe("2,0");
    expect(screen.getByRole("button", { name: "Find (1)" })).toBeDefined();
  });

  it("replaces a chosen line of the tile bonuses, and such a line replaces the search", () => {
    openWithView(viewWithBonusAndHealth());
    const line = "Grains +1 Food 1 tile";
    pressButton(line);
    expect(foundTiles()).toBe("1,0");
    pressButton("Herds, 1 tile");
    expect(foundTiles()).toBe("2,0");
    expect(screen.getByRole("button", { name: line }).getAttribute("aria-pressed")).toBe("false");
    pressButton(line);
    expect(foundTiles()).toBe("1,0");
    expect(screen.queryByRole("button", { name: "Clear" })).toBeNull();
  });
});

describe("the place under the tribes", () => {
  it("shows Find, the chat or the selected tile, and brings back what the chat hid", () => {
    openWithView(viewOffTurn());
    expect(shownPanels()).toEqual([FIND]);
    pressButton("Chat");
    expect(shownPanels()).toEqual(["Chat"]);
    pressButton("Close chat");
    expect(shownPanels()).toEqual([FIND]);
    clickMapHex("1,0");
    expect(shownPanels()).toEqual(["Meadows with grains"]);
    pressButton("Chat");
    expect(shownPanels()).toEqual(["Chat"]);
    pressButton("Close chat");
    expect(shownPanels()).toEqual(["Meadows with grains"]);
    clickMapHex("1,0");
    expect(shownPanels()).toEqual([FIND]);
  });

  it("shows the panel of a clicked tile over the chat and over Find, also of the tile selected before", () => {
    openWithView(viewOffTurn());
    clickMapHex("1,0");
    pressButton("Chat");
    clickMapHex("1,0");
    expect(shownPanels()).toEqual(["Meadows with grains"]);
    pressButton("Chat");
    clickMapHex("2,0");
    expect(shownPanels()).toEqual(["Human in Taiga"]);
    pressButton("Find");
    expect(shownPanels()).toEqual([FIND]);
    clickMapHex("2,0");
    expect(shownPanels()).toEqual(["Human in Taiga"]);
    pressButton("Find");
    pressButton("Close Find on the map");
    expect(shownPanels()).toEqual(["Human in Taiga"]);
  });

  it("keeps Find closed once the player closed it, also in a later match", () => {
    const rooms = new FakeGameRooms();
    const firstMatch = openGameScreen(rooms);
    deliverView(rooms, viewOffTurn());
    pressButton("Close Find on the map");
    expect(screen.getByRole("button", { name: "Find" }).matches(":focus")).toBe(true);
    clickMapHex("1,0");
    clickMapHex("1,0");
    expect(shownPanels()).toEqual([]);
    firstMatch.unmount();
    openWithView(viewOffTurn(), rooms);
    expect(shownPanels()).toEqual([]);
    pressButton("Find");
    expect(shownPanels()).toEqual([FIND]);
    expect(screen.getByRole("button", { name: `Close ${FIND}` }).matches(":focus")).toBe(true);
    expect(rooms.parts.findPanelMemory.isClosed()).toBe(false);
  });

  it("leaves the keyboard where it is when a click on a tile closes the chat, and keeps the draft", () => {
    openWithView(viewOffTurn());
    pressButton("Chat");
    fireEvent.change(screen.getByRole("textbox", { name: "Message" }), {
      target: { value: "wait" },
    });
    clickMapHex("1,0");
    expect(screen.getByRole("button", { name: "Chat" }).matches(":focus")).toBe(false);
    pressButton("Chat");
    expect(screen.getByRole("textbox", { name: "Message" })).toHaveProperty("value", "wait");
  });
});
