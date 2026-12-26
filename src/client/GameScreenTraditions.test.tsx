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
import { pressButton } from "./testing/pressButton";
import { tribeCardText } from "./testing/tribeCardText";
import { withEveryBoardAction } from "./testing/withEveryBoardAction";
import { withTileChoices } from "./testing/withTileChoices";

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
  return screen.getByRole("dialog", { name: "Traditions" });
}

function buttonStates(window: HTMLElement, listName: string): Readonly<Record<string, string>> {
  return Object.fromEntries(
    within(within(window).getByRole("list", { name: listName }))
      .getAllByRole("button")
      .map((button) => [
        button.getAttribute("aria-label") ?? button.textContent,
        button.matches(":disabled") ? "greyed out" : "offered",
      ]),
  );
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
    expect(
      within(window).getByRole("heading", {
        name: "Traditions · -1 Action, -1 Influence, upkeep level +1",
      }),
    ).toBeDefined();
    const traditions = itemTexts(window, "Traditions");
    expect(traditions).toHaveLength(7);
    expect(traditions[1]).toBe("Better storageFood limit +32 of 3Adopt");
    expect(traditions[5]).toContain("; -6 Opportunity more to adopt");
    expect(window.textContent).not.toContain("Home terrain:");
  });

  it("adopts a tradition, and chooses the home terrain on the map with the window closed", () => {
    const view = viewWith({
      traditions: { ...sampleTribe(1, []).traditions, "Healthier life": 1 },
    });
    const rooms = openWithView(withTileChoices(view, { homeTerrain: ["0,0", "1,0"] }));
    const window = openTraditions();
    expect(buttonStates(window, "Traditions")).toEqual({
      "Adopt Choose home terrain": "offered",
      "Adopt Better storage": "offered",
      "Adopt More resources": "offered",
      "Adopt Healthier life": "greyed out",
      "Adopt Trade range": "offered",
      "Adopt Free exhaustion": "offered",
      "Adopt Free recovery": "offered",
    });
    pressButton("Adopt Better storage");
    pressButton("Adopt Choose home terrain");
    expect(screen.queryByRole("dialog", { name: "Traditions" })).toBeNull();
    pressButton("Home here: Human in Meadows");
    pressButton("Adopt: Human in Meadows");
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

  it("greys out the home terrain while no tile can be chosen for it", () => {
    openWithView(viewWith({}));
    expect(buttonStates(openTraditions(), "Traditions")).toMatchObject({
      "Adopt Choose home terrain": "greyed out",
      "Adopt Better storage": "offered",
    });
  });

  it("shows the spirit guidances' prices and receives one not yet received", () => {
    const rooms = openWithView(viewWith({ spiritGuidance: [4], homeTerrain: "Forest" }));
    const window = openTraditions();
    expect(within(window).getByText("Home terrain: Forest")).toBeDefined();
    const guidances = itemTexts(window, "Spirit guidances");
    expect(guidances).toHaveLength(11);
    expect(guidances[0]).toBe("1-4 Health");
    expect(buttonStates(window, "Spirit guidances")).toMatchObject({
      "Receive spirit guidance 3, -8 Health": "offered",
      "Receive spirit guidance 4, -9 Food": "greyed out",
    });
    expect(window.textContent).toContain("Each also costs -1 Action, -1 Influence. Received: 4.");
    fireEvent.click(
      within(window).getByRole("button", { name: "Receive spirit guidance 11, -1 Production" }),
    );
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "receive_spirit_guidance", number: 11 }),
    ]);
  });

  it("greys out every tradition and spirit guidance outside the player's turn", () => {
    openWithView({ ...viewWith({}), turn: 2 });
    const window = openTraditions();
    for (const listName of ["Traditions", "Spirit guidances"]) {
      expect(new Set(Object.values(buttonStates(window, listName)))).toEqual(
        new Set(["greyed out"]),
      );
    }
  });

  it("shows every tribe's victory points and end points as they stand", () => {
    openWithView(viewWith({ victoryPoints: 7, endPoints: 3 }, { victoryPoints: 4, endPoints: 1 }));
    const tribes = within(screen.getByRole("list", { name: "Tribes" }))
      .getAllByRole("listitem")
      .map(tribeCardText);
    expect(tribes[0]).toContain("Victory points 7, Age 0 · 2 units · 0 settlements · 3 end points");
    expect(tribes[1]).toContain("Victory points 4, Age 0 · 0 units · 0 settlements · 1 end point");
    const tracks = within(screen.getByRole("region", { name: "Your board" })).getByLabelText(
      "Points",
    );
    expect(tracks.textContent).toContain("End points3");
  });

  it("names the winner at the end of the match and removes the game controls", () => {
    openWithView({ ...withEveryBoardAction(viewWith({})), winners: [2] });
    const notice = screen.getByRole("region", { name: "The match is over" });
    expect(notice.textContent).toContain("The winner is Bob.");
    expect(screen.queryByRole("button", { name: "End turn" })).toBeNull();
    expect(screen.queryByRole("list", { name: "Your units" })).toBeNull();
    openDiscoveries();
    expect(screen.getByRole("list", { name: "Card row" })).toBeDefined();
    for (const take of screen.getAllByRole("button", { name: /^Take /u })) {
      expect(take.matches(":disabled")).toBe(true);
    }
    expect(screen.queryByRole("button", { name: "1 Influence: +1 craft" })).toBeNull();
    const window = openTraditions();
    expect(Object.values(buttonStates(window, "Traditions"))).not.toContain("offered");
  });

  it("names every tied player as sharing the win", () => {
    openWithView({ ...viewWith({}), winners: [1, 2] });
    expect(screen.getByRole("region", { name: "The match is over" }).textContent).toContain(
      "The winners are Ann (you) and Bob, who share the win.",
    );
  });
});
