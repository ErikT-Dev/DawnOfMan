import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { EventHints } from "../shared/EventHints";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";
import { selectOnMap } from "./testing/selectOnMap";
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

const FREE_MOVE = "Move (free): Meadows with grains";
const MOVE = "Move: Meadows with grains";

function withHints(hints: Partial<EventHints>, view = viewWithMoves(["1,0"])): PlayerView {
  return { ...view, own: { ...view.own, eventHints: { ...view.own.eventHints, ...hints } } };
}

function openWithUnitSelected(view: PlayerView): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
  selectOnMap("0,0");
  return rooms;
}

function explanationOf(name: string): string | null {
  fireEvent.mouseEnter(screen.getByRole("button", { name }));
  return screen.getByRole("tooltip").textContent;
}

describe("a move that Easy going makes free", () => {
  it("says so on its label and why, and moves with one click", () => {
    const rooms = openWithUnitSelected(withHints({ freeMoves: [{ from: "0,0", to: "1,0" }] }));
    expect(explanationOf(FREE_MOVE)).toBe(
      "Easy going This move is free: it costs no Action (usually 1) and does not use up the unit's move. Only your first Human move like this in a turn.",
    );
    pressButton(FREE_MOVE);
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "move", from: "0,0", to: "1,0" }),
    ]);
  });

  it("leaves the label as it is for the moves that are not free", () => {
    openWithUnitSelected(withHints({ freeMoves: [{ from: "2,0", to: "1,0" }] }));
    fireEvent.mouseEnter(screen.getByRole("button", { name: MOVE }));
    expect(screen.queryByRole("tooltip")).toBeNull();
  });
});

describe("what Plenty adds to foraging and hunting", () => {
  it("stands on the buttons, which say what the extra is", () => {
    openWithUnitSelected(withHints({ plentyExtras: [{ at: "0,0", forage: 1, hunt: 1 }] }));
    expect(explanationOf("Hunt +1: Human in Forest")).toBe(
      "Plenty Hunting here gives 1 Food more.",
    );
    fireEvent.mouseLeave(screen.getByRole("button", { name: "Hunt +1: Human in Forest" }));
    expect(explanationOf("Forage +1: Human in Forest")).toBe(
      "Plenty Foraging here gives 1 Food more.",
    );
  });

  it("names the choices where the player chooses the extra", () => {
    const view = viewWithMoves([]);
    const hexes = view.hexes.map((hex) =>
      hex.kind === "face_up" && hex.at === "0,0" ? { ...hex, needsPlentyChoice: true } : hex,
    );
    const plentyExtras = [{ at: "0,0", forage: 1, hunt: 0 }] as const;
    openWithUnitSelected(withHints({ plentyExtras }, { ...view, hexes }));
    expect(explanationOf("Forage +1: Human in Forest")).toBe(
      "Plenty Foraging here also gives 1 Food, Health, Opportunity or Culture, as you choose.",
    );
    expect(screen.getByRole("button", { name: "Hunt: Human in Forest" })).toBeDefined();
  });
});
