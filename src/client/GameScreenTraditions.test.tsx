import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openDiscoveries } from "./testing/openDiscoveries";
import { openGameScreen } from "./testing/openGameScreen";
import { tribeCardText } from "./testing/tribeCardText";

function openWithView(view: PlayerView): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
  return rooms;
}

function viewWith(own: Partial<TribeView>, other: Partial<TribeView> = {}): PlayerView {
  return {
    ...sampleView(1),
    tribes: [sampleTribe(1, ["0,0", "1,0"], own), sampleTribe(2, [], other)],
  };
}

function openTraditions(): HTMLElement {
  fireEvent.click(screen.getByRole("button", { name: "Traditions" }));
  return screen.getByRole("region", { name: "Traditions and spirit guidance" });
}

function buttonNames(window: HTMLElement, listName: string): ReadonlyArray<string> {
  return within(within(window).getByRole("list", { name: listName }))
    .getAllByRole("button")
    .map((button) => button.textContent);
}

function itemTexts(window: HTMLElement, listName: string): ReadonlyArray<string> {
  return within(within(window).getByRole("list", { name: listName }))
    .getAllByRole("listitem")
    .map((item) => item.textContent);
}

describe("GameScreen traditions, spirit guidance, points and the end", () => {
  it("opens the Traditions window with each tradition's times adopted and cost", () => {
    openWithView(
      viewWith({ traditions: { ...sampleTribe(1, []).traditions, "Better storage": 2 } }),
    );
    expect(screen.getByRole("button", { name: "Traditions" }).getAttribute("aria-expanded")).toBe(
      "false",
    );
    const window = openTraditions();
    const traditions = itemTexts(window, "Traditions");
    expect(traditions).toHaveLength(7);
    expect(traditions[1]).toBe(
      "Better storageFood limit +3Adopted 2 of 3 timesCost: -1 Action, -1 Influence",
    );
    expect(traditions[5]).toContain("Cost: -1 Action, -1 Influence, -6 Opportunity");
    expect(within(window).getByText("Home terrain: Not chosen")).toBeDefined();
  });

  it("adopts a tradition, and chooses the home terrain on a hex of the player's Human", () => {
    const rooms = openWithView(
      viewWith({
        traditions: { ...sampleTribe(1, []).traditions, "Healthier life": 1 },
      }),
    );
    const window = openTraditions();
    expect(buttonNames(window, "Adopt a tradition")).toEqual([
      "Adopt Choose home terrain on Hex 2, Forest",
      "Adopt Choose home terrain on Hex 12, Meadows",
      "Adopt Better storage",
      "Adopt More resources",
      "Adopt Trade range",
      "Adopt Free exhaustion",
      "Adopt Free recovery",
    ]);
    fireEvent.click(within(window).getByRole("button", { name: "Adopt Better storage" }));
    fireEvent.click(
      within(window).getByRole("button", { name: "Adopt Choose home terrain on Hex 12, Meadows" }),
    );
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "adopt_tradition", tradition: "Better storage" }),
      expect.objectContaining({
        type: "adopt_tradition",
        tradition: "Choose home terrain",
        at: "1,0",
      }),
    ]);
    expect(rooms.room.sentMessages()[0]).not.toHaveProperty("at");
  });

  it("shows the spirit guidances' prices and receives one not yet received", () => {
    const rooms = openWithView(viewWith({ spiritGuidance: [4], homeTerrain: "Forest" }));
    const window = openTraditions();
    expect(within(window).getByText("Home terrain: Forest")).toBeDefined();
    const guidances = itemTexts(window, "Spirit guidances");
    expect(guidances).toHaveLength(11);
    expect(guidances[0]).toBe("Spirit guidance 1: -4 HealthNot received");
    expect(guidances[3]).toBe("Spirit guidance 4: -9 FoodReceived");
    expect(buttonNames(window, "Receive a spirit guidance")).not.toContain(
      "Receive spirit guidance 4",
    );
    fireEvent.click(within(window).getByRole("button", { name: "Receive spirit guidance 11" }));
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "receive_spirit_guidance", number: 11 }),
    ]);
  });

  it("offers no tradition or spirit guidance buttons outside the player's turn", () => {
    openWithView({ ...viewWith({}), turn: 2 });
    const window = openTraditions();
    expect(within(window).queryByRole("list", { name: "Adopt a tradition" })).toBeNull();
    expect(within(window).queryByRole("list", { name: "Receive a spirit guidance" })).toBeNull();
  });

  it("shows every tribe's victory points and end points as they stand", () => {
    openWithView(viewWith({ victoryPoints: 7, endPoints: 3 }, { victoryPoints: 4, endPoints: 1 }));
    const tribes = within(screen.getByRole("list", { name: "Tribes" }))
      .getAllByRole("listitem")
      .map(tribeCardText);
    expect(tribes[0]).toContain("VP 7, Age 0 · 2 units · 0 settlements · 3 end points");
    expect(tribes[1]).toContain("VP 4, Age 0 · 0 units · 0 settlements · 1 end point");
    const tracks = within(screen.getByRole("region", { name: "Your board" })).getByLabelText(
      "Tracks",
    );
    expect(tracks.textContent).toContain("End points3");
  });

  it("names the winner at the end of the match and removes the game controls", () => {
    openWithView({ ...viewWith({}), winners: [2] });
    const notice = screen.getByRole("region", { name: "The match is over" });
    expect(notice.textContent).toContain("The winner is Bob.");
    expect(screen.queryByRole("button", { name: "End turn" })).toBeNull();
    expect(screen.queryByRole("list", { name: "Your units" })).toBeNull();
    openDiscoveries();
    expect(screen.getByRole("list", { name: "Card row" })).toBeDefined();
    expect(screen.queryByRole("button", { name: /^Take card/u })).toBeNull();
    expect(screen.queryByRole("button", { name: "Turn 1 Influence into craft" })).toBeNull();
    const window = openTraditions();
    expect(within(window).queryByRole("list", { name: "Adopt a tradition" })).toBeNull();
  });

  it("names every tied player as sharing the win", () => {
    openWithView({ ...viewWith({}), winners: [1, 2] });
    expect(screen.getByRole("region", { name: "The match is over" }).textContent).toContain(
      "The winners are Ann (you) and Bob, who share the win.",
    );
  });
});
