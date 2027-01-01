import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { HexKey } from "../shared/HexKey";
import { NO_ACTION_CHECKS } from "../shared/NO_ACTION_CHECKS";
import type { PlayerView } from "../shared/PlayerView";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { selectOnMap } from "./testing/selectOnMap";
import { usableButtonNames } from "./testing/usableButtonNames";
import { viewWithMoves } from "./testing/viewWithMoves";
import { whyNotOf } from "./testing/whyNotOf";
import { withActionsRefused } from "./testing/withActionsRefused";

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
    const empty = screen.getByRole("region", { name: "Meadows with grains" });
    expect(within(empty).queryByRole("list", { name: "Unit actions" })).toBeNull();
    clickMapHex("2,0");
    const other = screen.getByRole("region", { name: "Human in Taiga" });
    expect(within(other).getByLabelText("Hex board").textContent).toContain(
      "EventPlenty: Foraging one of these tiles gives 1 more of what it gives.",
    );
    expect(within(other).getByText("Bob's Human, untapped")).toBeDefined();
    expect(within(other).queryByRole("list", { name: "Unit actions" })).toBeNull();
    clickMapHex("2,0");
    expect(screen.queryByRole("region", { name: "Human in Taiga" })).toBeNull();
    expect(rooms.room.sentMessages()).toEqual([]);
  });

  it("does nothing on an undiscovered tile, whether a unit is selected or not", () => {
    const rooms = openWithView(viewWithMoves(["1,0"]));
    clickMapHex("0,1");
    expect(isMapHexSelected("0,1")).toBe(false);
    selectOnMap("0,0");
    clickMapHex("0,1");
    expect(isMapHexSelected("0,0")).toBe(true);
    expect(rooms.room.sentMessages()).toEqual([]);
  });

  it("opens the panel of a tile the selected unit cannot move to", () => {
    const rooms = openWithView(viewWithMoves([]));
    selectOnMap("0,0");
    clickMapHex("1,0");
    expect(screen.getByRole("region", { name: "Meadows with grains" })).toBeDefined();
    expect(rooms.room.sentMessages()).toEqual([]);
  });

  it("opens a tile's panel after the match too, without unit actions", () => {
    const view = viewWithMoves([]);
    openWithView({
      ...view,
      winners: [2],
      own: { ...view.own, actionChecks: NO_ACTION_CHECKS },
    });
    clickMapHex("0,0");
    const hex = screen.getByRole("region", { name: "Human in Forest" });
    expect(within(hex).queryByRole("list", { name: "Unit actions" })).toBeNull();
  });

  it("opens a tile's panel while the player has a choice to make, with its actions greyed out", () => {
    openWithView({
      ...withActionsRefused(viewWithMoves([]), "choice_waiting"),
      waitingChoice: { kind: "make_room", by: 1, resource: "Idea" },
    });
    clickMapHex("0,0");
    expect(usableButtonNames("Unit actions")).toEqual([]);
    expect(usableButtonNames("Trade")).toEqual([]);
    expect(whyNotOf("Train the unit")).toBe("A scouting or a choice must be finished first.");
  });
});
