import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import type { TribeView } from "../shared/TribeView";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";

type Changes = Partial<TribeView>;

const LONGEST_TOTAL: Changes = {
  upkeepLevel: 15,
  upkeep: {
    parts: [],
    partsAddUpTo: 15,
    foodForUnits: 8,
    total: { Food: 12, Culture: 1, Opportunity: 1 },
  },
};

function openWith(own: Changes, other: Changes = {}): void {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, {
    ...sampleView(1),
    tribes: [
      { ...sampleTribe(1, ["0,0"]), ...own },
      { ...sampleTribe(2, ["1,0"]), ...other },
    ],
  });
}

function boardOf(name: string): HTMLElement {
  return screen.getByRole("region", { name });
}

function barTexts(name: string): string | null {
  return within(boardOf(name)).getByLabelText("Food and Health").textContent;
}

describe("the upkeep button and the stripes in the bars", () => {
  it("names the upkeep level and everything the tribe pays, in place of the two boxes", () => {
    openWith(LONGEST_TOTAL);
    const board = boardOf("Your board");
    expect(
      within(board).getByRole("button", {
        name: "Upkeep (level 15) 12 Food, 1 Culture, 1 Opportunity",
      }),
    ).toBeDefined();
    expect(within(board).getByLabelText("Tracks").textContent).not.toContain("Upkeep");
  });

  it("keeps a total of 0 Food", () => {
    openWith({
      upkeepLevel: -2,
      upkeep: {
        parts: [],
        partsAddUpTo: -2,
        foodForUnits: 0,
        total: { Food: 0, Culture: 0, Opportunity: 0 },
      },
    });
    expect(screen.getByRole("button", { name: "Upkeep (level -2) 0 Food" })).toBeDefined();
  });

  it("opens the Upkeep window, which Escape closes", () => {
    openWith({});
    fireEvent.click(screen.getByRole("button", { name: /^Upkeep \(level 0\)/u }));
    const window = screen.getByRole("dialog", { name: "Upkeep" });
    expect(window.textContent).toContain("your units eat 2 Food each");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("opens the window about the tribe whose board is shown", () => {
    openWith({}, LONGEST_TOTAL);
    fireEvent.click(screen.getByRole("button", { name: "Bob's board" }));
    fireEvent.click(screen.getByRole("button", { name: /^Upkeep \(level 15\)/u }));
    expect(screen.getByRole("dialog", { name: "Upkeep" }).textContent).toContain(
      "Bob's units eat 2 Food each",
    );
  });

  it("says beside each amount what the tribe would lose, also for screen readers", () => {
    openWith({ endOfTurnLoss: { food: 3, health: 2, willLoseUnit: false } });
    expect(barTexts("Your board")).toBe(
      "Food4 of 6, 3 would be lost if the turn ended now−3" +
        "Health7 of 8, 2 would be lost if the turn ended now−2",
    );
  });

  it("warns that a unit will be lost, on the player's own board and on another", () => {
    const loss: Changes = { endOfTurnLoss: { food: 4, health: 7, willLoseUnit: true } };
    openWith(loss, loss);
    expect(barTexts("Your board")).toContain("−7You will lose a unit");
    fireEvent.click(screen.getByRole("button", { name: "Bob's board" }));
    expect(barTexts("Bob's board")).toContain("−7Will lose a unit");
  });

  it.each([{ food: 0, health: 0, willLoseUnit: false }, null])(
    "shows only the amounts when the forecast is %j",
    (endOfTurnLoss) => {
      openWith({ endOfTurnLoss });
      expect(barTexts("Your board")).toBe("Food4 of 6Health7 of 8");
    },
  );
});
