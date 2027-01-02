import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import type { PlayerView } from "../shared/PlayerView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import type { TribeView } from "../shared/TribeView";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";

const SETTLED_AND_UPGRADED: Partial<TribeView> = {
  settlements: [{ at: "1,0", level: "village" }],
  upgrades: { Influence: 1, Strength: 0, Action: 0 },
};

function viewOfSettledTribes(): PlayerView {
  const view = sampleView(1);
  return {
    ...view,
    tribes: [
      sampleTribe(1, ["0,0"], SETTLED_AND_UPGRADED),
      sampleTribe(2, ["1,0"], SETTLED_AND_UPGRADED),
    ],
    own: {
      ...view.own,
      learnings: { bonuses: [{ text: "Scouting +1 Food", from: ["Migration"] }], lasting: [] },
      tileBonuses: [
        {
          hexes: "Forest",
          connectedTo: null,
          gain: { Food: 1 },
          at: ["0,0"],
          from: ["Migration"],
        },
      ],
    },
  };
}

function boardOf(name: string): HTMLElement {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, viewOfSettledTribes());
  if (name !== "Your board") {
    pressButton(name);
  }
  return screen.getByRole("region", { name });
}

function inDocumentOrder(parts: ReadonlyArray<HTMLElement>): ReadonlyArray<HTMLElement> {
  return [...parts].sort((one, other) =>
    one.compareDocumentPosition(other) === Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
  );
}

describe("the order of the parts of a board", () => {
  it("puts the two stat buttons before the hex upgrades and the tile bonuses on the player's own board", () => {
    const board = within(boardOf("Your board"));
    const parts = [
      board.getByLabelText("Points"),
      board.getByLabelText("Food and Health"),
      board.getByRole("button", { name: /^Upkeep/u }),
      board.getByRole("list", { name: "Resources" }),
      board.getByLabelText("Tracks"),
      board.getByRole("button", { name: /^Strength/u }),
      board.getByRole("button", { name: /^Experience/u }),
      board.getByLabelText("Hex upgrades"),
      board.getByRole("region", { name: "Your tile bonuses" }),
      board.getByRole("region", { name: "Learnings" }),
      board.getByRole("region", { name: "Board actions" }),
      board.getByLabelText("Supplies and gains"),
    ];
    expect(inDocumentOrder(parts)).toEqual(parts);
  });

  it("puts a plain Experience box, the hex upgrades, the units and the settlements before the lines on another tribe's board", () => {
    const board = within(boardOf("Bob's board"));
    expect(board.queryByRole("button", { name: /^Experience/u })).toBeNull();
    expect(board.getByLabelText("Experience").textContent).toBe("Experience1");
    const parts = [
      board.getByLabelText("Points"),
      board.getByLabelText("Food and Health"),
      board.getByRole("button", { name: /^Upkeep/u }),
      board.getByRole("list", { name: "Resources" }),
      board.getByLabelText("Tracks"),
      board.getByRole("button", { name: /^Strength/u }),
      board.getByLabelText("Experience"),
      board.getByLabelText("Hex upgrades"),
      board.getByRole("list", { name: "Units" }),
      board.getByRole("list", { name: "Settlements" }),
      board.getByLabelText("Supplies and gains"),
    ];
    expect(inDocumentOrder(parts)).toEqual(parts);
  });
});
