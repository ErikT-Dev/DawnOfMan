import { fireEvent, screen, waitFor, within } from "@testing-library/react";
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
      name: "Human in Forest",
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
    const hex = screen.getByRole("region", { name: "Human and village in Forest" });
    expect(within(hex).getByRole("img").getAttribute("alt")).toBe(
      "Human and village in Forest: Mushrooms, forage Food; foraging gives +3 Food; blue Settlement; blue Human",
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
    const board = within(screen.getByRole("region", { name: "Human in Forest" })).getByRole("img");
    expect(board.getAttribute("alt")).toContain(
      "foraging gives +5 Food (improved); you have a discovery for its food type",
    );
    expect(screen.getByLabelText("Hex board").textContent).toContain("Foraging gives+5 Food");
  });

  it("leaves out what a hex without foraging has nothing to show for", () => {
    const view = sampleView(1);
    openWithView({
      ...view,
      hexes: view.hexes.map((hex) =>
        hex.kind === "face_up" && hex.at === "0,0" ? { ...hex, forage: "None", effect: {} } : hex,
      ),
      own: { ...view.own, hexes: [] },
    });
    selectUnitOnForest();
    expect(screen.getByLabelText("Hex board").textContent).toBe("Food or extra typeMushrooms");
  });

  it("selects the player's own settlement from the bottom bar and from the map", () => {
    const view = sampleView(1);
    openWithView({
      ...view,
      tribes: [
        sampleTribe(1, ["0,0"], { settlements: [{ at: "1,0", level: "village" }] }),
        sampleTribe(2, []),
      ],
    });
    const settlements = within(bottomBar()).getByRole("list", { name: "Your settlements" });
    fireEvent.click(within(settlements).getByRole("button", { name: "Village in Meadows" }));
    expect(bottomBar().textContent).toContain("SelectedVillage in Meadows");
    const hex = screen.getByRole("region", { name: "Village in Meadows" });
    expect(
      within(within(hex).getByRole("list", { name: "On this hex" }))
        .getAllByRole("listitem")
        .map((piece) => piece.textContent),
    ).toEqual(["Your village"]);
    expect(within(hex).queryByRole("list", { name: "Unit actions" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Map hex 0,0" }));
    expect(bottomBar().textContent).toContain("SelectedHuman in Forest");
    fireEvent.click(screen.getByRole("button", { name: "Map hex 1,0" }));
    expect(bottomBar().textContent).toContain("SelectedVillage in Meadows");
    expect(screen.getByRole("button", { name: "Map hex 1,0" }).getAttribute("aria-pressed")).toBe(
      "true",
    );
  });

  it("shows the selected unit and End turn in the bottom bar", () => {
    openWithView(sampleView(1));
    expect(bottomBar().textContent).not.toContain("Selected");
    selectUnitOnForest();
    expect(bottomBar().textContent).toContain("SelectedHuman in Forest");
    expect(within(bottomBar()).getByRole("button", { name: "End turn" })).toBeDefined();
  });

  it("opens the Discoveries and Traditions windows one at a time, closing by button and Escape", () => {
    openWithView(sampleView(1));
    const discoveries = within(bottomBar()).getByRole("button", { name: "Discoveries 0/3" });
    const traditions = within(bottomBar()).getByRole("button", { name: "Traditions" });
    discoveries.focus();
    fireEvent.click(discoveries);
    expect(discoveries.getAttribute("aria-expanded")).toBe("true");
    const window = screen.getByRole("dialog", { name: "Discoveries" });
    expect(within(window).getByRole("list", { name: "Card row" })).toBeDefined();
    const close = within(window).getByRole("button", { name: "Close" });
    expect(close.matches(":focus")).toBe(true);
    const lastButton = within(window).getByRole("button", { name: "Take · -1 Influence, card 9" });
    lastButton.focus();
    fireEvent.keyDown(lastButton, { key: "Tab" });
    expect(close.matches(":focus")).toBe(true);
    fireEvent.keyDown(close, { key: "Tab", shiftKey: true });
    expect(lastButton.matches(":focus")).toBe(true);
    fireEvent.keyDown(lastButton, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(discoveries.matches(":focus")).toBe(true);
    fireEvent.click(traditions);
    expect(screen.getByRole("dialog", { name: "Traditions" })).toBeDefined();
    fireEvent.click(discoveries);
    expect(traditions.getAttribute("aria-expanded")).toBe("false");
    expect(screen.getByRole("dialog", { name: "Discoveries" })).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("opens the game menu from the top bar, with the rules", () => {
    openWithView(sampleView(1));
    fireEvent.click(screen.getByRole("button", { name: "Menu" }));
    const menu = screen.getByRole("dialog", { name: "Game menu" });
    expect(within(menu).getByRole("link", { name: "Rules" }).getAttribute("href")).toBe("/rules/");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("offers a guest to sign up in the game menu, which closes the menu", async () => {
    openWithView(sampleView(1));
    fireEvent.click(screen.getByRole("button", { name: "Menu" }));
    const link = screen.getByRole("link", { name: "Sign up" });
    expect(link.getAttribute("href")).toBe("#sign-up");
    fireEvent.click(link);
    expect(screen.queryByRole("dialog")).toBeNull();
    await waitFor(() => {
      expect(window.location.hash).toBe("#sign-up");
    });
  });
});
