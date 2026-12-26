import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import type { FaceUpHexView } from "../shared/FaceUpHexView";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";

const TAIGA_WITH_PLENTY: FaceUpHexView = {
  kind: "face_up",
  at: "2,0",
  hex: 30,
  land: "Taiga",
  forage: "Food",
  extra: "Herds",
  effect: { Food: 2 },
  exhaustedBy: null,
  isRecovered: false,
  eventSpots: ["Plenty"],
  needsPlentyChoice: false,
};

function viewWithMoves(move: ReadonlyArray<HexKey>): PlayerView {
  const view = sampleView(1);
  const unit = {
    unit: "0,0",
    move,
    attack: [],
    create: [],
    buildHelpers: [],
    upgradeHelpers: [],
    rebuild: [],
    domesticate: [],
  } as const;
  return {
    ...view,
    hexes: [...view.hexes, TAIGA_WITH_PLENTY, { kind: "face_down", at: "0,1" }],
    tribes: [sampleTribe(1, ["0,0"]), sampleTribe(2, ["2,0"])],
    own: { ...view.own, tileChoices: { ...view.own.tileChoices, units: [unit] } },
  };
}

function openWithView(view: PlayerView): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
  return rooms;
}

function clickMapHex(at: HexKey): void {
  fireEvent.click(screen.getByRole("button", { name: `Map hex ${at}` }));
}

function isMapHexSelected(at: HexKey): boolean {
  const hex = screen.getByRole("button", { name: `Map hex ${at}` });
  return hex.getAttribute("aria-pressed") === "true";
}

describe("clicking tiles on the map", () => {
  it("opens the panel of an empty tile and of another player's tile, with what its event does", () => {
    const rooms = openWithView(viewWithMoves([]));
    clickMapHex("1,0");
    const empty = screen.getByRole("region", { name: "Hex 12, Meadows" });
    expect(within(empty).queryByRole("list", { name: "Unit actions" })).toBeNull();
    clickMapHex("2,0");
    const other = screen.getByRole("region", { name: "Hex 30, Taiga" });
    expect(within(other).getByLabelText("Hex board").textContent).toContain(
      "EventPlenty: foraging gives 1 more of its forage type",
    );
    expect(within(other).getByText("Bob's Human, untapped")).toBeDefined();
    expect(within(other).queryByRole("list", { name: "Unit actions" })).toBeNull();
    clickMapHex("2,0");
    expect(screen.queryByRole("region", { name: "Hex 30, Taiga" })).toBeNull();
    expect(rooms.room.sentMessages()).toEqual([]);
  });

  it("does nothing on an undiscovered tile, whether a unit is selected or not", () => {
    const rooms = openWithView(viewWithMoves(["1,0"]));
    clickMapHex("0,1");
    expect(isMapHexSelected("0,1")).toBe(false);
    clickMapHex("0,0");
    clickMapHex("0,1");
    expect(isMapHexSelected("0,0")).toBe(true);
    expect(rooms.room.sentMessages()).toEqual([]);
  });

  it("moves the selected unit to a tile it can move to", () => {
    const rooms = openWithView(viewWithMoves(["1,0"]));
    clickMapHex("0,0");
    clickMapHex("1,0");
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "move", from: "0,0", to: "1,0" }),
    ]);
    expect(isMapHexSelected("0,0")).toBe(false);
  });

  it("opens the panel of a tile the selected unit cannot move to", () => {
    const rooms = openWithView(viewWithMoves([]));
    clickMapHex("0,0");
    clickMapHex("1,0");
    expect(screen.getByRole("region", { name: "Hex 12, Meadows" })).toBeDefined();
    expect(rooms.room.sentMessages()).toEqual([]);
  });

  it("opens a tile's panel after the match too, without unit actions", () => {
    openWithView({ ...viewWithMoves([]), winners: [2] });
    clickMapHex("0,0");
    const hex = screen.getByRole("region", { name: "Hex 2, Forest" });
    expect(within(hex).queryByRole("list", { name: "Unit actions" })).toBeNull();
  });

  it("opens a tile's panel while the player has a choice to make, without unit actions", () => {
    openWithView({ ...viewWithMoves([]), waitingChoice: { kind: "lose_unit", by: 1 } });
    clickMapHex("0,0");
    const hex = screen.getByRole("region", { name: "Hex 2, Forest" });
    expect(within(hex).queryByRole("list", { name: "Unit actions" })).toBeNull();
  });
});
