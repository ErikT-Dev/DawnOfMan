import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import type { TribeView } from "../shared/TribeView";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";

type Strengths = Pick<TribeView, "strength" | "strengthInEffect">;

const GAINED_THIS_TURN: Strengths = { strength: 3, strengthInEffect: 2 };
const SETTLED: Strengths = { strength: 3, strengthInEffect: 3 };

function showTribes(own: Strengths, bob: Strengths): void {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, {
    ...sampleView(1),
    tribes: [sampleTribe(1, ["0,0"], own), sampleTribe(2, ["1,0"], bob)],
  });
}

function openedWindow(buttonName: string): HTMLElement {
  pressButton(buttonName);
  return screen.getByRole("dialog", { name: "Strength" });
}

function rowsOf(window: HTMLElement, title: string): ReadonlyArray<string> {
  return within(within(window).getByRole("region", { name: title }))
    .getAllByRole("term")
    .map((term) => `${term.textContent}: ${term.nextElementSibling?.textContent ?? ""}`);
}

describe("the Strength button and window", () => {
  it("shows the Strength that counts now in brackets only when it differs", () => {
    showTribes(GAINED_THIS_TURN, SETTLED);
    expect(screen.getByRole("button", { name: "Strength 3 (2)" })).toBeDefined();
    pressButton("Bob's board");
    expect(screen.getByRole("button", { name: "Strength 3" })).toBeDefined();
  });

  it("explains the number in brackets", () => {
    showTribes(GAINED_THIS_TURN, SETTLED);
    expect(openedWindow("Strength 3 (2)").textContent).toContain(
      "Your Strength: 3 (2) You have 3. The 2 in brackets is what counts in combat now: Strength you gain during a turn counts from your next morning.",
    );
  });

  it("says what brackets would mean while all of it counts", () => {
    showTribes(SETTLED, SETTLED);
    expect(openedWindow("Strength 3").textContent).toContain(
      "Your Strength: 3 All of it counts in combat now. Strength you gain during a turn counts from your next morning; until then, what counts now stands in brackets.",
    );
  });

  it("says how to gain Strength, what it does and when a unit is stronger", () => {
    showTribes(SETTLED, SETTLED);
    const window = openedWindow("Strength 3");
    expect(rowsOf(window, "How to gain it")).toEqual([
      "Forage a Strength hex, paid in Opportunity: 6 for the first, 3 more for each one after it: +1",
      "Spend 5 experience: +1",
      "Learn or master a discovery that gives Strength: +1",
    ]);
    expect(rowsOf(window, "What it does")).toEqual([
      "Warrior and Leader fight with: all of it",
      "Human fights with: half, rounded down",
      "You are stronger than every other tribe: +1 Influence count",
      "At the end of the match, for every 4 Strength: +1 victory point",
      "Every 4 Strength raises your upkeep level: +1",
    ]);
    expect(rowsOf(window, "A unit is stronger for that fight when it is")).toEqual([
      "connected to its Leader, or is the Leader: +1",
      "attacked on its tribe's home terrain: +1",
      "connected to its tribe's village or city: +1",
      "on its tribe's settlement, for every 2 in the Influence count: +1",
    ]);
  });

  it("speaks of the other tribe on its board, and closes with Escape", () => {
    showTribes(SETTLED, GAINED_THIS_TURN);
    pressButton("Bob's board");
    const window = openedWindow("Strength 3 (2)");
    expect(window.textContent).toContain("how strong Bob's tribe is");
    expect(window.textContent).toContain(
      "Bob's Strength: 3 (2) The tribe has 3. The 2 in brackets is what counts in combat now: Strength it gains during a turn counts from its next morning.",
    );
    expect(rowsOf(window, "What it does")).toContain(
      "It is stronger than every other tribe: +1 Influence count",
    );
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
