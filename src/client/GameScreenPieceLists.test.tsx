import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { PlayerView } from "../shared/PlayerView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";
import { pressInList } from "./testing/pressInList";
import { selectInTribe } from "./testing/selectInTribe";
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

function pieceIn(listName: string, name: string): HTMLElement {
  return within(screen.getByRole("list", { name: listName })).getByRole("button", { name });
}

function litUp(): string {
  return screen.getByRole("note", { name: "Lit up" }).textContent;
}

function broughtIntoView(): string {
  return screen.getByRole("note", { name: "Brought into view" }).textContent;
}

describe("units and settlements in lists", () => {
  it("lists the units and settlements on another tribe's board, and not on the player's own", () => {
    openWithView({
      ...SETTLED_VIEW,
      tribes: SETTLED_VIEW.tribes.map((tribe) => ({
        ...tribe,
        settlements: [{ at: "1,0", level: "village" }],
      })),
    });
    for (const name of ["Units", "Settlements"]) {
      expect(screen.queryByRole("list", { name })).toBeNull();
    }
    pressButton("Bob's board");
    expect(pieceIn("Units", "Human in Taiga")).toBeDefined();
    const village = pieceIn("Settlements", "Village in Meadows");
    fireEvent.mouseEnter(village);
    expect(litUp()).toBe("1,0");
  });

  it("lights up the tile of the piece pointed at, by mouse and by keyboard", () => {
    openWithView(SETTLED_VIEW);
    const places = [
      ["Your tribe", "1, Human in Forest", "0,0"],
      ["Your tribe", "2, Village in Meadows", "1,0"],
    ] as const;
    for (const [listName, name, at] of places) {
      const piece = pieceIn(listName, name);
      fireEvent.mouseEnter(piece);
      expect(litUp()).toBe(at);
      fireEvent.mouseLeave(piece);
      expect(litUp()).toBe("");
      fireEvent.focus(piece);
      expect(litUp()).toBe(at);
      fireEvent.blur(piece);
      expect(litUp()).toBe("");
    }
  });

  it("goes dark when the piece pointed at has left its tile", () => {
    const rooms = openWithView(SETTLED_VIEW);
    fireEvent.mouseEnter(pieceIn("Your tribe", "1, Human in Forest"));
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
    selectInTribe("Human in Forest");
    expect(broughtIntoView()).toBe("0,0");
    selectInTribe("Village in Meadows");
    expect(broughtIntoView()).toBe("1,0");
    expect(screen.getByRole("region", { name: "Village in Meadows" })).toBeDefined();
  });
});
