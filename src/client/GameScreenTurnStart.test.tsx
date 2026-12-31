import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { idleUnits } from "./testing/idleUnits";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";
import { READY_UNITS } from "./testing/READY_UNITS";
import { selectedTiles } from "./testing/selectedTiles";
import { selectOnMap } from "./testing/selectOnMap";
import { viewOfUnits } from "./testing/viewOfUnits";

const [A, B, C, SETTLED] = ["0,0", "1,0", "2,0", "4,0"] as const;
const MOVE = "Move here: Forest with mushrooms";
const MORNING_CHOICE = { kind: "make_room", by: 1, resource: "Idea" } as const;

function openWithView(view: PlayerView): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
  return rooms;
}

function openOffTurn(): FakeGameRooms {
  return openWithView(viewOfUnits(idleUnits(1, 2, 3), { turn: 2 }));
}

function withTapped(view: PlayerView, ...tapped: ReadonlyArray<HexKey>): PlayerView {
  const tribes = view.tribes.map((tribe) => ({
    ...tribe,
    units: tribe.units.map((unit) => ({ ...unit, isTapped: tapped.includes(unit.at) })),
  }));
  return { ...view, tribes };
}

function broughtIntoView(): string {
  return screen.getByRole("note", { name: "Brought into view" }).textContent;
}

function hasFocus(element: HTMLElement): boolean {
  return element.matches(":focus");
}

describe("the start of a turn", () => {
  it.each([
    { view: viewOfUnits(READY_UNITS), first: [A], when: "all units can act" },
    { view: withTapped(viewOfUnits(idleUnits(1)), A), first: [B], when: "the first is tapped" },
    { view: viewOfUnits(idleUnits(1, 2)), first: [C], when: "only the last can act" },
    {
      view: withTapped(viewOfUnits(idleUnits(1, 2, 3)), A),
      first: [B],
      when: "none can act and the first is tapped",
    },
    {
      view: withTapped(viewOfUnits(idleUnits(1, 2, 3)), A, B, C),
      first: [],
      when: "all are tapped",
    },
  ])("selects $first when $when", ({ view, first }) => {
    const rooms = openOffTurn();
    expect(selectedTiles()).toEqual([]);
    deliverView(rooms, view);
    expect(selectedTiles()).toEqual(first);
    expect(broughtIntoView()).toBe(first[0] ?? "");
  });

  it.each([
    { view: viewOfUnits(READY_UNITS), first: [A] },
    { view: withTapped(viewOfUnits(idleUnits(1)), A), first: [B] },
  ])("selects $first when the page is opened during the turn", ({ view, first }) => {
    openWithView(view);
    expect(selectedTiles()).toEqual(first);
    expect(broughtIntoView()).toBe(first[0]);
  });

  it("follows the player's own order of the tribe", () => {
    const rooms = openOffTurn();
    deliverView(rooms, viewOfUnits(READY_UNITS.toReversed()));
    expect(selectedTiles()).toEqual([C]);
  });

  it("takes the place of what the player looked at during another player's turn", () => {
    const rooms = openOffTurn();
    selectOnMap(SETTLED);
    deliverView(rooms, viewOfUnits(READY_UNITS));
    expect(selectedTiles()).toEqual([A]);
  });

  it("waits for a choice of the morning", () => {
    const rooms = openOffTurn();
    deliverView(rooms, viewOfUnits(idleUnits(1, 2, 3), { waitingChoice: MORNING_CHOICE }));
    expect(selectedTiles()).toEqual([]);
    deliverView(rooms, viewOfUnits(READY_UNITS));
    expect(selectedTiles()).toEqual([A]);
  });

  it("leaves alone what the player selected during the choice of the morning", () => {
    const rooms = openWithView(viewOfUnits(idleUnits(1, 2, 3), { waitingChoice: MORNING_CHOICE }));
    selectOnMap(SETTLED);
    deliverView(rooms, viewOfUnits(READY_UNITS));
    expect(selectedTiles()).toEqual([SETTLED]);
  });

  it("selects nothing again after the player took the selection away", () => {
    const rooms = openWithView(viewOfUnits(READY_UNITS));
    pressButton(`Map hex ${A}`);
    deliverView(rooms, viewOfUnits(READY_UNITS));
    expect(selectedTiles()).toEqual([]);
  });

  it("brings the next unit in line into view, but not a unit the player clicks on the map", () => {
    const rooms = openWithView(viewOfUnits(READY_UNITS));
    selectOnMap(C);
    expect(broughtIntoView()).toBe(A);
    selectOnMap(A);
    deliverView(rooms, viewOfUnits(idleUnits(1)));
    expect(broughtIntoView()).toBe(B);
  });
});

describe("what stays open and focused when the game selects a unit", () => {
  it("leaves an open chat and what the player types there", () => {
    const rooms = openOffTurn();
    pressButton("Chat");
    const message = screen.getByRole("textbox", { name: "Message" });
    message.focus();
    fireEvent.keyDown(message, { key: "h" });
    deliverView(rooms, viewOfUnits(READY_UNITS));
    expect(selectedTiles()).toEqual([A]);
    expect(hasFocus(message)).toBe(true);
    pressButton("Close chat");
    expect(screen.getByRole("region", { name: "Human in Forest" })).toBeDefined();
  });

  it("takes the place of Find, also of a Find opened over a tile", () => {
    const rooms = openWithView(viewOfUnits(READY_UNITS));
    pressButton("Find");
    expect(screen.getByRole("region", { name: "Find on the map" })).toBeDefined();
    deliverView(rooms, viewOfUnits(idleUnits(1)));
    expect(screen.queryByRole("region", { name: "Find on the map" })).toBeNull();
  });

  it("leaves the keyboard in an open window, also when nothing in it has the focus", () => {
    const rooms = openOffTurn();
    pressButton("Traditions");
    const close = screen.getByRole("button", { name: "Close" });
    expect(hasFocus(close)).toBe(true);
    fireEvent.keyDown(close, { key: "Tab" });
    deliverView(rooms, viewOfUnits(READY_UNITS));
    expect(hasFocus(close)).toBe(true);
    deliverView(rooms, viewOfUnits(idleUnits(1, 2, 3), { turn: 2 }));
    close.blur();
    deliverView(rooms, viewOfUnits(READY_UNITS));
    expect(hasFocus(screen.getByRole("button", { name: MOVE }))).toBe(false);
  });

  it("leaves the keyboard on the button it is on", () => {
    const rooms = openOffTurn();
    const discoveries = screen.getByRole("button", { name: "Discoveries 0/3" });
    discoveries.focus();
    fireEvent.keyDown(discoveries, { key: "Shift" });
    deliverView(rooms, viewOfUnits(READY_UNITS));
    expect(hasFocus(discoveries)).toBe(true);
  });

  it("puts the keyboard on the first glowing tile when the button it was on is gone", () => {
    const rooms = openOffTurn();
    fireEvent.keyDown(document.body, { key: "Tab" });
    deliverView(rooms, viewOfUnits(READY_UNITS));
    expect(hasFocus(screen.getByRole("button", { name: MOVE }))).toBe(true);
  });
});
