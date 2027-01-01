import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";
import { selectOnMap } from "./testing/selectOnMap";
import { viewWithMoves } from "./testing/viewWithMoves";
import { withTileChoices } from "./testing/withTileChoices";

const MAP_ACTIONS = "Unit actions on the map";
const FORAGE = "Forage: Human in Forest";
const HUNT = "Hunt: Human in Forest";
const SCOUT_SOUTH_EAST = "Scout, south-east of Human in Forest";

function openWithUnitSelected(view: PlayerView): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
  selectOnMap("0,0");
  return rooms;
}

function mapActionNames(): ReadonlyArray<string | null> {
  const list = screen.queryByRole("list", { name: MAP_ACTIONS });
  return list === null
    ? []
    : within(list)
        .getAllByRole("button")
        .map((button) => button.getAttribute("aria-label"));
}

function withOverflowAt(view: PlayerView, at: HexKey): PlayerView {
  return { ...view, own: { ...view.own, overflowingForages: [at] } };
}

function withFog(scout: ReadonlyArray<HexKey>, move: ReadonlyArray<HexKey> = []): PlayerView {
  return withTileChoices(viewWithMoves([]), { units: { "0,0": { move, scout } } });
}

function withForagingRefused(view: PlayerView): PlayerView {
  const { actionChecks } = view.own;
  const units = actionChecks.units.map((unit) => ({
    ...unit,
    actions: unit.actions.map((checked) =>
      checked.action === "forage"
        ? { ...checked, check: { kind: "refused", reason: "cannot_forage" } as const }
        : checked,
    ),
  }));
  return { ...view, own: { ...view.own, actionChecks: { ...actionChecks, units } } };
}

function withPlentyChoice(view: PlayerView): PlayerView {
  return {
    ...view,
    hexes: view.hexes.map((hex) =>
      hex.kind === "face_up" && hex.at === "0,0" ? { ...hex, needsPlentyChoice: true } : hex,
    ),
  };
}

function forageWindow(): HTMLElement {
  return screen.getByRole("dialog", { name: "Forage" });
}

describe("the selected unit's buttons on the map", () => {
  it("forages and hunts with one click each", () => {
    const rooms = openWithUnitSelected(viewWithMoves(["1,0"]));
    expect(mapActionNames()).toEqual([FORAGE, HUNT]);
    pressButton(FORAGE);
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "forage", at: "0,0" }),
    ]);
    expect(mapActionNames()).toEqual([]);
  });

  it("hunts on the unit's tile", () => {
    const rooms = openWithUnitSelected(viewWithMoves([]));
    pressButton(HUNT);
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "hunt", at: "0,0" }),
    ]);
  });

  it("shows only the actions the unit can take now", () => {
    openWithUnitSelected(withForagingRefused(viewWithMoves(["1,0"])));
    expect(mapActionNames()).toEqual([HUNT]);
  });

  it("says what foraging costs in Food and Health when Food is missing", () => {
    const view = viewWithMoves([]);
    openWithUnitSelected({
      ...view,
      own: {
        ...view.own,
        foodPrices: [{ action: { type: "forage", at: "0,0" }, food: 3, health: 2, missingFood: 1 }],
      },
    });
    expect(mapActionNames()).toEqual(["Forage, -3 Food -2 Health: Human in Forest", HUNT]);
  });

  it("ignores the second click of a double click and a key still held down", () => {
    const rooms = openWithUnitSelected(viewWithMoves([]));
    const forage = screen.getByRole("button", { name: FORAGE });
    fireEvent.click(forage, { detail: 2 });
    expect(fireEvent.keyDown(forage, { key: "Enter", repeat: true })).toBe(false);
    expect(rooms.room.sentMessages()).toEqual([]);
  });

  it("hides the buttons while a tile is chosen for something else", () => {
    openWithUnitSelected(
      withTileChoices(viewWithMoves([]), { units: { "0,0": { move: ["1,0"], scout: ["0,1"] } } }),
    );
    expect(mapActionNames()).toEqual([FORAGE, HUNT, SCOUT_SOUTH_EAST]);
    pressButton("Scout");
    expect(mapActionNames()).toEqual([]);
    pressButton("Cancel");
    expect(mapActionNames()).toEqual([FORAGE, HUNT, SCOUT_SOUTH_EAST]);
  });

  it("scouts with one click, which uncovers the tile the button is on", () => {
    const rooms = openWithUnitSelected(withFog(["0,1", "-1,0"], ["1,0"]));
    expect(mapActionNames()).toEqual([
      FORAGE,
      HUNT,
      "Scout, west of Human in Forest",
      SCOUT_SOUTH_EAST,
    ]);
    pressButton(SCOUT_SOUTH_EAST);
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "start_scouting", unit: "0,0", at: "0,1" }),
    ]);
    expect(mapActionNames()).toEqual([]);
    expect(screen.queryByRole("list", { name: "Tiles to choose" })).toBeNull();
  });

  it("does not scout with a click elsewhere on the tile or the second click of a double click", () => {
    const rooms = openWithUnitSelected(withFog(["0,1"]));
    fireEvent.click(screen.getByRole("button", { name: SCOUT_SOUTH_EAST }), { detail: 2 });
    pressButton("Map hex 0,1");
    expect(rooms.room.sentMessages()).toEqual([]);
  });

  it("says on each Scout button what scouting costs in Health when Food is missing", () => {
    const view = withFog(["0,1"]);
    const foodPrices = [{ action: { type: "scout" }, food: 0, health: 1, missingFood: 1 }] as const;
    openWithUnitSelected({ ...view, own: { ...view.own, foodPrices } });
    expect(mapActionNames()).toEqual([
      FORAGE,
      HUNT,
      "Scout, -1 Health, south-east of Human in Forest",
    ]);
  });

  it("asks what to choose on a Plenty tile before it forages", () => {
    const rooms = openWithUnitSelected(withPlentyChoice(viewWithMoves([])));
    pressButton(FORAGE);
    expect(rooms.room.sentMessages()).toEqual([]);
    const asked = within(forageWindow());
    expect(asked.queryByRole("group", { name: /^Give up/u })).toBeNull();
    fireEvent.click(asked.getByRole("button", { name: "Culture" }));
    fireEvent.click(asked.getByRole("button", { name: "Forage" }));
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "forage", at: "0,0", choice: "Culture" }),
    ]);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("asks what to give up when the resources do not all fit, and Cancel does nothing", () => {
    const rooms = openWithUnitSelected(withOverflowAt(viewWithMoves([]), "0,0"));
    pressButton(FORAGE);
    fireEvent.click(within(forageWindow()).getByRole("button", { name: "Cancel" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(rooms.room.sentMessages()).toEqual([]);
    pressButton(FORAGE);
    fireEvent.click(within(forageWindow()).getByRole("button", { name: "Culture" }));
    fireEvent.click(within(forageWindow()).getByRole("button", { name: "Forage" }));
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "forage", at: "0,0", makeRoom: "Culture" }),
    ]);
  });

  it("closes the window when the unit can no longer forage", () => {
    const view = withOverflowAt(viewWithMoves([]), "0,0");
    const rooms = openWithUnitSelected(view);
    pressButton(FORAGE);
    deliverView(rooms, { ...withForagingRefused(view), stateVersion: 2 });
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
