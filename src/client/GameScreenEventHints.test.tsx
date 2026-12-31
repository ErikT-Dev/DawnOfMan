import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { viewWithMoves } from "./testing/viewWithMoves";

const MARKS = "Your units on Inhospitable tiles";
const EXPLANATION =
  "Inhospitable If this unit is still here when you end your turn, you lose 2 Health. It cannot forage or hunt here.";

function openWithUnitsOnInhospitable(
  onInhospitable: ReadonlyArray<HexKey>,
  change: Partial<PlayerView> = {},
): FakeGameRooms {
  const view = viewWithMoves([]);
  const eventHints = { ...view.own.eventHints, onInhospitable };
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, { ...view, ...change, own: { ...view.own, eventHints } });
  return rooms;
}

function redMark(): HTMLElement {
  return within(screen.getByRole("list", { name: MARKS })).getByRole("button", {
    name: "Inhospitable: Human in Forest",
  });
}

describe("the red mark on an Inhospitable tile", () => {
  it("stands on the tile of the unit in another player's turn too, with nothing selected", () => {
    openWithUnitsOnInhospitable(["0,0"], { turn: 2 });
    expect(redMark()).toBeDefined();
  });

  it("says what happens there when it is pointed at or reached with the keyboard", () => {
    const rooms = openWithUnitsOnInhospitable(["0,0"]);
    const mark = redMark();
    expect(screen.queryByRole("tooltip")).toBeNull();
    for (const [reach, leave] of [
      [fireEvent.mouseEnter, fireEvent.mouseLeave],
      [fireEvent.focus, fireEvent.blur],
    ] as const) {
      reach(mark);
      expect(screen.getByRole("tooltip").textContent).toBe(EXPLANATION);
      leave(mark);
      expect(screen.queryByRole("tooltip")).toBeNull();
    }
    fireEvent.click(mark);
    expect(rooms.room.sentMessages()).toEqual([]);
  });

  it("is gone when no unit of the player stands on such a tile", () => {
    openWithUnitsOnInhospitable([]);
    expect(screen.queryByRole("list", { name: MARKS })).toBeNull();
  });
});
