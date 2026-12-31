import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import type { TribeView } from "../shared/TribeView";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";

type Changes = Partial<TribeView>;

const LATER: Changes = {
  upkeepLevel: 15,
  upkeepCost: { Food: 4, Culture: 1, Opportunity: 1 },
  domesticated: [{ kind: "animals", at: "0,0" }],
  upkeep: {
    parts: [
      { part: "units beyond the first 2", has: 6, adds: 12 },
      { part: "city", has: 1, adds: 5 },
      { part: "Strength", has: 5, adds: 1 },
      { part: "domestications", has: 1, adds: -3 },
    ],
    partsAddUpTo: 15,
    foodForUnits: 16,
    total: { Food: 20, Culture: 1, Opportunity: 1 },
  },
};

function levelOnly(level: number, partsAddUpTo = level): Changes {
  return {
    upkeepLevel: level,
    upkeep: {
      parts: [],
      partsAddUpTo,
      foodForUnits: 2,
      total: { Food: 2, Culture: 0, Opportunity: 0 },
    },
  };
}

function openWindowFor(changes: Changes, board: "own" | "Bob" = "own"): HTMLElement {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  const own = sampleTribe(1, ["0,0"], board === "own" ? changes : {});
  const other = sampleTribe(2, ["1,0"], board === "Bob" ? changes : {});
  deliverView(rooms, { ...sampleView(1), tribes: [own, other] });
  if (board === "Bob") {
    fireEvent.click(screen.getByRole("button", { name: "Bob's board" }));
  }
  fireEvent.click(screen.getByRole("button", { name: /^Upkeep \(level /u }));
  return screen.getByRole("dialog", { name: "Upkeep" });
}

function trailPoints(window: HTMLElement): ReadonlyArray<string> {
  const trail = within(window).getByRole("list", { name: "Upkeep trail" });
  return within(trail)
    .getAllByRole("listitem")
    .map((point) => point.firstElementChild?.textContent ?? "");
}

function rowsOf(window: HTMLElement, title: string): ReadonlyArray<string> {
  return within(within(window).getByRole("table", { name: title }))
    .getAllByRole("row")
    .map((row) => [...row.children].map((cell) => cell.textContent).join(" | "));
}

describe("the Upkeep window", () => {
  it("adds up what the units eat and what the level costs", () => {
    expect(openWindowFor(LATER).textContent).toContain(
      "You pay now: 1 unit 16 Food + upkeep level 15: 4 Food, 1 Culture, 1 Opportunity = 20 Food, 1 Culture, 1 Opportunity",
    );
  });

  it("says that a level without a cost costs nothing", () => {
    expect(openWindowFor(levelOnly(1)).textContent).toContain(
      "1 unit 2 Food + upkeep level 1: nothing = 2 Food",
    );
  });

  it("shows the whole trail, what each point adds and how far the tribe has come", () => {
    expect(trailPoints(openWindowFor(LATER))).toEqual([
      "0, reached",
      "1, reached",
      "2: +1 Food, reached",
      "3, reached",
      "4, reached",
      "5: +1 Food, reached",
      "6, reached",
      "7: +1 Food, reached",
      "8, reached",
      "9, reached",
      "10: +1 Culture, reached",
      "11, reached",
      "12: +1 Food, reached",
      "13, reached",
      "14: +1 Opportunity, reached",
      "15, reached, Your tribe",
      "16: +1 Food",
    ]);
  });

  it("marks a level below 0 at 0 with its number", () => {
    const points = trailPoints(openWindowFor(levelOnly(-2)));
    expect(points.slice(0, 3)).toEqual(["0, Your tribe (-2)", "1", "2: +1 Food"]);
  });

  it("lists everything that raises or lowers the level, with how much each counts", () => {
    const window = openWindowFor(LATER);
    expect(rowsOf(window, "Raises the level")).toEqual([
      "Raises the level | Each | You",
      "Each unit after the first 2 | +2 | +12",
      "Each Warrior | +1 | 0",
      "A Leader | +3 | 0",
      "The first settlement | +3 | 0",
      "Each further settlement | +1 | 0",
      "Each village | +3 | 0",
      "Each city | +5 | +5",
      "Every 4 Strength | +1 | +1",
      "Each tradition | +1 | 0",
      "The tradition Trade range, on top | +1 | 0",
    ]);
    expect(rowsOf(window, "Lowers the level")).toEqual([
      "Lowers the level | Each | You",
      "Domesticated animals | −3 | −3",
      "Domesticated grains | −3 | 0",
      "Each age moved forward | −1 | 0",
      "Each spirit guidance | −1 | 0",
      "Each time 10 experience is spent | −1 | 0",
      "Each discovery that lowers upkeep | −1 | 0",
    ]);
  });

  it.each([
    { level: 16, partsAddUpTo: 19 },
    { level: -5, partsAddUpTo: -7 },
  ])("explains a level of $level when the parts add up to $partsAddUpTo", (levels) => {
    expect(openWindowFor(levelOnly(levels.level, levels.partsAddUpTo)).textContent).toContain(
      `Everything below adds up to ${String(levels.partsAddUpTo)}, but the level stays between -5 and 16.`,
    );
  });

  it("says nothing about the limits while the parts add up to the level", () => {
    expect(openWindowFor(LATER).textContent).not.toContain("Everything below");
  });

  it("speaks of the other tribe on its board", () => {
    const window = openWindowFor(LATER, "Bob");
    expect(window.textContent).toContain("It pays now: 1 unit 16 Food");
    expect(window.textContent).toContain("Every large point the tribe has reached");
    expect(trailPoints(window)[15]).toBe("15, reached, Bob's tribe");
    expect(rowsOf(window, "Raises the level")[0]).toBe("Raises the level | Each | Tribe");
  });
});
