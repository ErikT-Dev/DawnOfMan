import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { PlayerView } from "../shared/PlayerView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";
import { pressInList } from "./testing/pressInList";
import { viewWithMoves } from "./testing/viewWithMoves";

const SETTLED_VIEW: PlayerView = {
  ...viewWithMoves(["1,0"]),
  tribes: [
    sampleTribe(1, ["0,0"], { settlements: [{ at: "1,0", level: "village" }] }),
    sampleTribe(2, ["2,0"]),
  ],
};

function openWithView(view: PlayerView): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
  return rooms;
}

function pieceIn(listName: string): HTMLElement {
  return within(screen.getByRole("list", { name: listName })).getByRole("button");
}

function litUp(): string {
  return screen.getByRole("note", { name: "Lit up" }).textContent;
}

function broughtIntoView(): string {
  return screen.getByRole("note", { name: "Brought into view" }).textContent;
}

describe("units and settlements in lists", () => {
  it("lights up the tile of the piece pointed at, by mouse and by keyboard", () => {
    openWithView(SETTLED_VIEW);
    const places = { "Your units": "0,0", "Your settlements": "1,0", Settlements: "1,0" };
    for (const [listName, at] of Object.entries(places)) {
      fireEvent.mouseEnter(pieceIn(listName));
      expect(litUp()).toBe(at);
      fireEvent.mouseLeave(pieceIn(listName));
      expect(litUp()).toBe("");
      fireEvent.focus(pieceIn(listName));
      expect(litUp()).toBe(at);
      fireEvent.blur(pieceIn(listName));
      expect(litUp()).toBe("");
    }
  });

  it("goes dark when the piece pointed at has left its tile", () => {
    const rooms = openWithView(SETTLED_VIEW);
    fireEvent.mouseEnter(pieceIn("Your units"));
    deliverView(rooms, {
      ...SETTLED_VIEW,
      tribes: [sampleTribe(1, ["1,0"]), sampleTribe(2, ["2,0"])],
    });
    expect(litUp()).toBe("");
  });

  it("selects another tribe's unit from its board and brings it into view", () => {
    openWithView(SETTLED_VIEW);
    pressButton("Bob's board");
    pressInList("Units", "Human in Taiga");
    expect(broughtIntoView()).toBe("2,0");
    expect(screen.getByRole("region", { name: "Human in Taiga" })).toBeDefined();
  });

  it("selects the player's own pieces and brings each into view", () => {
    openWithView(SETTLED_VIEW);
    pressInList("Your units", "Human in Forest");
    expect(broughtIntoView()).toBe("0,0");
    pressInList("Your settlements", "Village in Meadows");
    expect(broughtIntoView()).toBe("1,0");
    expect(screen.getByRole("region", { name: "Village in Meadows" })).toBeDefined();
  });
});
