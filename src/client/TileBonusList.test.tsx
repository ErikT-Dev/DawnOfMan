import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { PlayerView } from "../shared/PlayerView";
import type { TileBonus } from "../shared/TileBonus";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";
import { viewWithMoves } from "./testing/viewWithMoves";

const GRAINS: TileBonus = {
  hexes: "Grains",
  connectedTo: null,
  gain: { Food: 2 },
  at: ["1,0"],
  from: ["Grain Eating", "Grain Eating"],
};
const FOOD_NEAR_WATER: TileBonus = {
  hexes: "Food",
  connectedTo: "Waterbody",
  gain: { Health: 1 },
  at: ["0,0", "2,0"],
  from: ["Fishing"],
};
const NUTS: TileBonus = { ...GRAINS, hexes: "Nuts", at: [], from: ["Nut Eating"] };
const HOME: TileBonus = { ...GRAINS, hexes: "Your home terrain", gain: { Morale: 1 } };

const GRAINS_LINE = "Grains +2 Food 1 tile";
const FOOD_LINE = "Food on or next to Waterbody +1 Health 2 tiles";

function viewWithBonuses(tileBonuses: ReadonlyArray<TileBonus>): PlayerView {
  const view = viewWithMoves([]);
  return { ...view, own: { ...view.own, tileBonuses } };
}

function openWithView(view: PlayerView): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
  return rooms;
}

function foundTiles(): string {
  return screen.getByRole("note", { name: "Found" }).textContent;
}

describe("your tile bonuses", () => {
  it("names the tiles, the condition, what they give extra, how many there are and the techs", () => {
    openWithView(viewWithBonuses([GRAINS, FOOD_NEAR_WATER, NUTS, HOME]));
    const lines = within(screen.getByRole("region", { name: "Your tile bonuses" })).getAllByRole(
      "button",
    );
    expect(lines.map((line) => line.textContent)).toEqual([
      GRAINS_LINE,
      FOOD_LINE,
      "Nuts +2 Food 0 tiles",
      "Your home terrain +1 Morale 1 tile",
    ]);
    expect(lines.map((line) => line.getAttribute("title"))).toEqual([
      "From Grain Eating (twice)",
      "From Fishing",
      "From Nut Eating",
      "From Grain Eating (twice)",
    ]);
    expect(lines.map((line) => line.matches(":disabled"))).toEqual([false, false, true, false]);
  });

  it("lights up the tiles of one line at a time, until it is clicked again", () => {
    openWithView(viewWithBonuses([GRAINS, FOOD_NEAR_WATER]));
    expect(foundTiles()).toBe("");
    pressButton(GRAINS_LINE);
    expect(foundTiles()).toBe("1,0");
    pressButton(FOOD_LINE);
    expect(foundTiles()).toBe("0,0 2,0");
    expect(screen.getByRole("button", { name: GRAINS_LINE }).getAttribute("aria-pressed")).toBe(
      "false",
    );
    pressButton(FOOD_LINE);
    expect(foundTiles()).toBe("");
  });

  it("follows the view, and is not drawn while the player scouts", () => {
    const rooms = openWithView(viewWithBonuses([GRAINS]));
    pressButton(GRAINS_LINE);
    const wider = viewWithBonuses([{ ...GRAINS, at: ["1,0", "2,0"] }]);
    deliverView(rooms, { ...wider, stateVersion: 2 });
    expect(foundTiles()).toBe("1,0 2,0");
    const scouting = {
      unit: "0,0",
      opened: [],
      canUncover: ["0,1"],
      canEnter: [],
      cannotEnter: [],
    } as const;
    deliverView(rooms, { ...wider, stateVersion: 3, own: { ...wider.own, scouting } });
    expect(foundTiles()).toBe("");
    deliverView(rooms, { ...wider, stateVersion: 4 });
    expect(foundTiles()).toBe("1,0 2,0");
  });

  it("shows only on the player's own board, and only once there is a bonus", () => {
    const rooms = openWithView(viewWithBonuses([]));
    expect(screen.queryByRole("region", { name: "Your tile bonuses" })).toBeNull();
    deliverView(rooms, { ...viewWithBonuses([GRAINS]), stateVersion: 2 });
    pressButton("Bob's board");
    expect(screen.queryByRole("region", { name: "Your tile bonuses" })).toBeNull();
  });
});
