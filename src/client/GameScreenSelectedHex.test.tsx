import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import type { PlayerView } from "../shared/PlayerView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";

function openWithView(view: PlayerView): void {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
}

function selectUnitOnForest(): void {
  fireEvent.click(
    within(screen.getByRole("list", { name: "Your units" })).getByRole("button", {
      name: "Human on Hex 2, Forest",
    }),
  );
}

function bottomBar(): HTMLElement {
  return screen.getByRole("region", { name: "Selected unit and turn" });
}

describe("GameScreen selected hex panel and bottom bar", () => {
  it("shows the selected hex's picture, its large board, the pieces on it and its actions", () => {
    const view = sampleView(1);
    openWithView({
      ...view,
      tribes: [
        sampleTribe(1, ["0,0"], { settlements: [{ at: "0,0", level: "village" }] }),
        sampleTribe(2, []),
      ],
    });
    selectUnitOnForest();
    const hex = screen.getByRole("region", { name: "Hex 2, Forest" });
    expect(within(hex).getByRole("img").getAttribute("alt")).toBe(
      "Hex 2, Forest: Mushrooms, forage Food; foraging gives +3 Food; blue Settlement; blue Human",
    );
    expect(
      within(within(hex).getByRole("list", { name: "On this hex" }))
        .getAllByRole("listitem")
        .map((piece) => piece.textContent),
    ).toEqual(["Your village", "Your Human, untapped"]);
    expect(
      within(hex).getByRole("list", { name: "Unit actions" }).textContent.startsWith("Forage"),
    ).toBe(true);
  });

  it("shows the player's own improved amounts on the large board", () => {
    const view = sampleView(1);
    openWithView({
      ...view,
      own: {
        ...view.own,
        hexes: [{ at: "0,0", effect: { Food: 5 }, hasFoodTypeTech: true }],
      },
    });
    selectUnitOnForest();
    const board = within(screen.getByRole("region", { name: "Hex 2, Forest" })).getByRole("img");
    expect(board.getAttribute("alt")).toContain(
      "foraging gives +5 Food (improved); you have a tech for its food type",
    );
  });

  it("shows the selected unit, its moves and End turn in the bottom bar", () => {
    openWithView(sampleView(1));
    expect(bottomBar().textContent).toContain("SelectedNo unit");
    selectUnitOnForest();
    expect(within(bottomBar()).getByRole("list", { name: "Move to" })).toBeDefined();
    expect(bottomBar().textContent).toContain("SelectedHuman on Hex 2, Forest");
    expect(within(bottomBar()).getByRole("button", { name: "End turn" })).toBeDefined();
  });

  it("opens one of the Discoveries and Traditions windows at a time from the bottom bar", () => {
    openWithView({
      ...sampleView(1),
      tribes: [
        sampleTribe(1, ["0,0"], {
          cards: [{ card: 25, discovered: [], mastered: [], chosen: {} }],
        }),
        sampleTribe(2, []),
      ],
    });
    const discoveries = within(bottomBar()).getByRole("button", { name: "Discoveries 1/3" });
    const traditions = within(bottomBar()).getByRole("button", { name: "Traditions" });
    fireEvent.click(discoveries);
    expect(discoveries.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("list", { name: "Card row" })).toBeDefined();
    fireEvent.click(traditions);
    expect(discoveries.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByRole("list", { name: "Card row" })).toBeNull();
    expect(screen.getByRole("region", { name: "Traditions and spirit guidance" })).toBeDefined();
    fireEvent.click(traditions);
    expect(screen.queryByRole("region", { name: "Traditions and spirit guidance" })).toBeNull();
  });
});
